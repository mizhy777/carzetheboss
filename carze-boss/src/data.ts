import { Beat, LicenseOption } from './types';

export const BEATS: Beat[] = [
  {
    id: '1',
    title: 'Midnight Rain',
    genre: 'TRAP',
    bpm: 140,
    key: 'D# MINOR',
    price: 200,
    originalPrice: 300,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDz9I56nyB662KMgV8EKcEokKM5gS3EqktPh1vIvwUilO--n5U6_YW9KoM-ch7V4v-nabZxL0sBZfXKxFIgK79xMdHup_DQ9X4-jcn9TiXxijjhxUZlGd6D_5-Ob-Q_mjMQatt7MXaHbQtcfLQTs0NT-Mz4qMysyzT8PU3XBHfBFT2Hn5I4XMDhhlaTCrhP7dI1HUy5afPK7kw72Lr6eOI5cBa1tRNEINI_DagiCdGD6JdhVQsJQNDpDxErGBjSjDFlB-ulIlupazA',
    audioUrl: 'synth-trap',
  },
  {
    id: '2',
    title: 'Neon Nights',
    genre: 'REGGAETON',
    bpm: 98,
    key: 'G MAJOR',
    price: 200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVewSSQarL0YdwIwz8uDWdc8IhlMgWf_Nu9F9waNSoJ1702mpD3SWZmj_qxicMbwr3diEbBXbs_RcAefelRayqz2qJ_2q2N4Hlt08DBY4MCOicbqAyWPpi1k0qLS4nxjWS_EqU_jiiyuvryQLFdNoc3NbQ48kjwfYXCfJlo8u0OGf_g8alVKopR3HtraNXAoaUQujAHbrGWT9MtZTjdAytp7lMiH9UUv7sJOPVl9Y1_fyEjA3vErAG4QJwGaXVXLRRtLkOfCHoru4',
    audioUrl: 'synth-reggaeton',
  },
  {
    id: '3',
    title: 'Urban Ghost',
    genre: 'DRILL',
    bpm: 144,
    key: 'C MINOR',
    price: 200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK_EziOb6LriA_VJh4lKGQp5IQWUS2CJ4NbYUOF7xQAsXdcRdRivc03h9Q2yqoc0wAFnL8xfN5S8GqB-nWc-jr8fW13BGB9ED9kgA5BupYk-EgK4rLJ-vyJfOT4dARDvn6vuGLGpLWSMLXkVhmlTUX4fy9apzaTqicU-OkQaw8rLym7-HqhqMikx5trpOr83IS-EbACDXCNRdUA1eGmi_YclHpVAJyWv04qgYBoVmnnRse_kVeKwmInl7McRaxTT9MH408z3CxSd4',
    audioUrl: 'synth-drill',
  },
];

export const LICENSES: LicenseOption[] = [
  {
    id: 'basica',
    name: 'BÁSICA',
    price: 200,
    features: [
      'MP3 Alta Calidad',
      '10,000 Streams autorizados',
      'Uso para un único Videoclip',
    ],
    unavailableFeatures: [
      'Stems (Tracks separados)',
    ],
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: 350,
    features: [
      'MP3 + WAV',
      '100,000 Streams autorizados',
      'Stems incluidos (pistas separadas)',
      'Radio Broadcasting comercial',
    ],
    popular: true,
  },
  {
    id: 'ilimitada',
    name: 'ILIMITADA',
    price: 500,
    features: [
      'WAV + STEMS completos',
      'Streams y Reproducciones Ilimitados',
      'Presentaciones en Vivo infinitas',
      'Uso Comercial total ilimitado',
    ],
  },
  {
    id: 'exclusiva',
    name: 'EXCLUSIVA',
    price: 700,
    features: [
      'Propiedad Intelectual Completa',
      'Retirada automática y total de la Tienda',
      'Contrato de cesión firmado formalmente',
      'Derechos de Autor 100% para el artista',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: '¿Cuándo recibo mis archivos después de la compra?',
    answer: 'La entrega es instantánea. Tan pronto como se complete el pago en nuestra plataforma, recibirás un correo electrónico con los enlaces de descarga para tus archivos en alta definición y el contrato de licencia correspondiente firmado digitalmente.',
  },
  {
    question: '¿Qué sucede si compro una licencia y luego quiero la exclusiva?',
    answer: 'Puedes realizar un upgrade de tu licencia actual pagando únicamente la diferencia del costo, siempre y cuando la exclusividad del beat siga estando disponible en la tienda. Contáctanos directamente para gestionar este proceso de inmediato.',
  },
  {
    question: '¿Los beats vienen mezclados y masterizados?',
    answer: 'Sí, todos los archivos descargables han pasado por un proceso profesional y minucioso de mezcla y masterizado de la mano de Carze Boss. Si adquieres una licencia con STEMS, recibirás cada pista limpia y con espacio dinámico para que tu ingeniero realice una mezcla personalizada a tu voz.',
  },
];
