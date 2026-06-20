class SynthEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private intervalId: any = null;
  private currentStep = 0;
  private bpm = 120;
  private type = 'synth-trap';
  private masterGain: GainNode | null = null;
  private volumeValue = 0.7;

  public onStepCallback: ((step: number) => void) | null = null;

  start(type: string, bpm: number) {
    this.stop();
    this.type = type;
    this.bpm = bpm;
    this.isPlaying = true;
    this.currentStep = 0;

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.volumeValue;
    this.masterGain.connect(this.ctx.destination);

    const stepDuration = 60 / this.bpm / 4; // 16th notes
    let nextTickTime = this.ctx.currentTime;

    const scheduler = () => {
      while (this.ctx && nextTickTime < this.ctx.currentTime + 0.1) {
        this.scheduleStep(this.currentStep, nextTickTime);
        if (this.onStepCallback) {
          this.onStepCallback(this.currentStep);
        }
        nextTickTime += stepDuration;
        this.currentStep = (this.currentStep + 1) % 16;
      }
      if (this.isPlaying) {
        this.intervalId = setTimeout(scheduler, 25);
      }
    };

    scheduler();
  }

  setVolume(vol: number) {
    this.volumeValue = vol;
    if (this.masterGain) {
      this.masterGain.gain.value = vol;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
  }

  private playSubKick(time: number, freq = 60, duration = 0.4) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2, time);
    // Pitch sweep downwards
    osc.frequency.exponentialRampToValueAtTime(32, time + duration * 0.7);

    gain.gain.setValueAtTime(1.0, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + duration);
  }

  private playSnare(time: number, duration = 0.2) {
    if (!this.ctx || !this.masterGain) return;
    // Noise buffer for snap/crackle
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // Filter noise to sound like mid-range snare
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 1.5;

    // Direct oscillator tone for fundamental snare weight
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);

    noise.connect(filter);
    filter.connect(gain);
    osc.connect(gain);

    gain.connect(this.masterGain);

    noise.start(time);
    osc.start(time);

    noise.stop(time + duration);
    osc.stop(time + duration);
  }

  private playHihat(time: number, duration = 0.05, isOpened = false) {
    if (!this.ctx || !this.masterGain) return;
    const actualDuration = isOpened ? duration * 3 : duration;
    const bufferSize = this.ctx.sampleRate * actualDuration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + actualDuration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(time);
    noise.stop(time + actualDuration);
  }

  private playSynthChord(time: number, notes: number[], duration = 0.5, type: 'sine' | 'triangle' | 'sawtooth' = 'triangle') {
    if (!this.ctx || !this.masterGain) return;
    const synthGain = this.ctx.createGain();
    synthGain.gain.setValueAtTime(0.12, time);
    synthGain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    synthGain.connect(this.masterGain);

    notes.forEach(note => {
      const osc = this.ctx!.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(note, time);
      osc.connect(synthGain);
      osc.start(time);
      osc.stop(time + duration);
    });
  }

  private scheduleStep(step: number, time: number) {
    if (this.type === 'synth-trap') {
      // TRAP BEAT: 140 BPM
      // Kicks at 0, 8 (sub-heavy)
      if (step === 0) {
        this.playSubKick(time, 65, 0.45);
      } else if (step === 6) {
        this.playSubKick(time, 58, 0.3);
      } else if (step === 10) {
        this.playSubKick(time, 50, 0.3);
      }

      // Snare on 4, 12
      if (step === 4 || step === 12) {
        this.playSnare(time, 0.22);
      }

      // Fast Trap hats (every even, double-tap on 14/15)
      if (step % 2 === 0 || step === 15) {
        this.playHihat(time, 0.04);
      }

      // Beautiful dark Trap minor melody (D# minor chord tones)
      // Notes: D#3 (155), F#3 (185), A#3 (233), C#4 (277)
      if (step === 0) {
        this.playSynthChord(time, [155, 233, 277], 1.2, 'sawtooth');
      } else if (step === 4) {
        this.playSynthChord(time, [185, 233, 311], 0.8, 'sawtooth');
      } else if (step === 8) {
        this.playSynthChord(time, [155, 233, 277], 1.2, 'sawtooth');
      } else if (step === 12) {
        this.playSynthChord(time, [130, 196, 261], 1.0, 'sawtooth');
      }

    } else if (this.type === 'synth-reggaeton') {
      // REGGAETON BEAT: 98 BPM (Dembow beat)
      // Classic kick on every quarter beat (0, 4, 8, 12)
      if (step === 0 || step === 4 || step === 8 || step === 12) {
        this.playSubKick(time, 60, 0.25);
      }

      // Snares on 3, 6, 11, 14 (classic reggaeton offbeat syncopation)
      if (step === 3 || step === 6 || step === 11 || step === 14) {
        this.playSnare(time, 0.18);
      }

      // Shaker/hat ticks on every step to fill the space
      if (step % 2 === 1) {
        this.playHihat(time, 0.05, true);
      } else {
        this.playHihat(time, 0.02, false);
      }

      // Tropical major chords (G Major to C Major)
      // G Major: G3 (196), B3 (247), D4 (293)
      // C Major: C3 (130), E3 (164), G3 (196)
      if (step === 0) {
        this.playSynthChord(time, [196, 247, 293], 1.5, 'triangle');
      } else if (step === 8) {
        this.playSynthChord(time, [164, 207, 261], 1.5, 'triangle');
      }

    } else if (this.type === 'synth-drill') {
      // DRILL BEAT: 144 BPM
      // Drill sub line with sliding bass sweep
      if (step === 0) {
        this.playSubKick(time, 64, 0.5);
      } else if (step === 7) {
        this.playSubKick(time, 73, 0.4);
      } else if (step === 11) {
        this.playSubKick(time, 48, 0.4);
      }

      // Drill snare on 6 and 14 (delayed relative to reggaeton/hiphop)
      if (step === 6 || step === 14) {
        this.playSnare(time, 0.25);
      }

      // Shuffled and skipped hats
      if (step % 3 === 0 || step === 8 || step === 14) {
        this.playHihat(time, 0.03);
      }

      // Dark cinematic piano chords
      // C minor: C3 (130), D#3 (155), G3 (196)
      if (step === 0) {
        this.playSynthChord(time, [130, 155, 196, 311], 1.8, 'sine');
      } else if (step === 8) {
        this.playSynthChord(time, [116, 138, 174, 277], 1.8, 'sine');
      }
    }
  }
}

export const synthEngine = new SynthEngine();
export default synthEngine;
