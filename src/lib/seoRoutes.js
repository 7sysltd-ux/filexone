// Central SEO config: one entry per indexable page.
// Plain JS (no aliases, no JSX) so scripts/prerender.mjs can import it at build time.

export const SITE_URL = 'https://www.filexone.com';
export const SITE_NAME = 'FileXone';
export const OG_IMAGE = `${SITE_URL}/logo.png`;
export const LANGS = ['en', 'es'];

const tool = (id, toolKey, en, es) => ({ id, toolKey, type: 'tool', en, es });

// es: null → the page only exists in English (its content is not translated yet).
export const PAGES = [
  {
    id: 'home',
    type: 'home',
    en: {
      path: '/',
      title: 'FileXone — Free PDF Tools Online | Compress, Convert, Merge PDF',
      description: 'Free online PDF tools. Compress, convert PDF to Word, merge, split, sign and more. No installation needed. Start free with 3 uses per day.',
      h1: 'All your PDF tools in one place',
    },
    es: {
      path: '/es',
      title: 'FileXone — Herramientas PDF Gratis Online | Comprimir, Convertir y Unir PDF',
      description: 'Herramientas PDF online gratis: comprime, pasa PDF a Word, une, divide, firma y más. Sin instalar nada. Empieza gratis con 3 usos al día.',
      h1: 'Todas tus herramientas PDF en un solo lugar',
    },
  },
  tool('compress', 'compress',
    {
      path: '/compress-pdf',
      title: 'Compress PDF Online Free — Reduce PDF Size Without Losing Quality | FileXone',
      description: 'Compress PDF files online for free. Reduce PDF size without losing quality. No installation needed.',
      h1: 'Compress PDF Online Free',
    },
    {
      path: '/es/comprimir-pdf',
      title: 'Comprimir PDF Online Gratis — Reduce el Tamaño sin Perder Calidad | FileXone',
      description: 'Comprime archivos PDF online gratis. Reduce el peso de tu PDF sin perder calidad, sin instalar nada. Ideal para enviar por email o WhatsApp.',
      h1: 'Comprimir PDF online gratis',
    }),
  tool('compress100kb', 'compress100kb',
    {
      path: '/compress-pdf-to-100kb',
      title: 'Compress PDF to 100KB Online Free — Reduce PDF Size to 100 KB | FileXone',
      description: 'Compress a PDF to 100 KB for online application forms, job sites and government portals. Free, no sign-up — see the final size before you download.',
      h1: 'Compress PDF to 100 KB',
    },
    {
      path: '/es/comprimir-pdf-a-100kb',
      title: 'Comprimir PDF a 100KB Online Gratis — Reducir PDF a 100 KB | FileXone',
      description: 'Comprime un PDF a 100 KB para formularios online, webs de empleo y portales del gobierno. Gratis y sin registro: ves el tamaño final antes de descargar.',
      h1: 'Comprimir PDF a 100 KB',
    }),
  tool('compress200kb', 'compress200kb',
    {
      path: '/compress-pdf-to-200kb',
      title: 'Compress PDF to 200KB Online Free — Reduce PDF Size to 200 KB | FileXone',
      description: 'Compress a PDF to 200 KB for online applications, ID uploads and scanned certificates. Free, no sign-up — see the final size before you download.',
      h1: 'Compress PDF to 200 KB',
    },
    {
      path: '/es/comprimir-pdf-a-200kb',
      title: 'Comprimir PDF a 200KB Online Gratis — Reducir PDF a 200 KB | FileXone',
      description: 'Comprime un PDF a 200 KB para solicitudes online, documentos de identidad y certificados escaneados. Gratis y sin registro: ves el tamaño final antes de descargar.',
      h1: 'Comprimir PDF a 200 KB',
    }),
  tool('compress500kb', 'compress500kb',
    {
      path: '/compress-pdf-to-500kb',
      title: 'Compress PDF to 500KB Online Free — Reduce PDF Size to 500 KB | FileXone',
      description: 'Compress a PDF to 500 KB for emails, website uploads and chats. Free, no sign-up — see the final size before you download.',
      h1: 'Compress PDF to 500 KB',
    },
    {
      path: '/es/comprimir-pdf-a-500kb',
      title: 'Comprimir PDF a 500KB Online Gratis — Reducir PDF a 500 KB | FileXone',
      description: 'Comprime un PDF a 500 KB para correos, subidas a webs y chats. Gratis y sin registro: ves el tamaño final antes de descargar.',
      h1: 'Comprimir PDF a 500 KB',
    }),
  tool('compress1mb', 'compress1mb',
    {
      path: '/compress-pdf-to-1mb',
      title: 'Compress PDF to 1MB Online Free — Reduce PDF Size to 1 MB | FileXone',
      description: 'Compress a PDF to 1 MB for school, insurance and HR upload portals. Free, no sign-up — see the final size before you download.',
      h1: 'Compress PDF to 1 MB',
    },
    {
      path: '/es/comprimir-pdf-a-1mb',
      title: 'Comprimir PDF a 1MB Online Gratis — Reducir PDF a 1 MB | FileXone',
      description: 'Comprime un PDF a 1 MB para plataformas educativas, aseguradoras y portales de RR. HH.. Gratis y sin registro: ves el tamaño final antes de descargar.',
      h1: 'Comprimir PDF a 1 MB',
    }),
  tool('compressEmail', 'compressEmail',
    {
      path: '/compress-pdf-for-email',
      title: 'Compress PDF for Email — Make PDFs Small Enough to Attach | FileXone',
      description: 'Shrink a PDF so it fits as an email attachment in Gmail, Outlook or Yahoo. Free online, no sign-up, nothing to install.',
      h1: 'Compress PDF for Email',
    },
    {
      path: '/es/comprimir-pdf-para-correo',
      title: 'Comprimir PDF para Enviar por Correo — Reduce el PDF para Adjuntarlo | FileXone',
      description: 'Reduce un PDF para que quepa como adjunto en Gmail, Outlook o Yahoo. Gratis, online, sin registro y sin instalar nada.',
      h1: 'Comprimir PDF para enviar por correo',
    }),
  tool('pdfToWord', 'pdfToWord',
    {
      path: '/pdf-to-word',
      title: 'PDF to Word Converter — Convert PDF to Editable DOCX Free | FileXone',
      description: 'Convert PDF to Word online for free. Get editable DOCX files in seconds. No sign-up required.',
      h1: 'Convert PDF to Word',
    },
    {
      path: '/es/pdf-a-word',
      title: 'Convertir PDF a Word Gratis — Pasa tu PDF a DOCX Editable | FileXone',
      description: 'Pasa PDF a Word online gratis. Obtén un documento DOCX editable en segundos, manteniendo el formato. Sin registro.',
      h1: 'Convertir PDF a Word',
    }),
  tool('merge', 'merge',
    {
      path: '/merge-pdf',
      title: 'Merge PDF Files Online Free — Combine PDFs in Seconds | FileXone',
      description: 'Merge multiple PDF files into one online for free. Combine PDFs in seconds. No software needed.',
      h1: 'Merge PDF Files',
    },
    {
      path: '/es/unir-pdf',
      title: 'Unir PDF Online Gratis — Combina Varios PDF en Uno | FileXone',
      description: 'Une varios archivos PDF en uno solo online y gratis. Ordena las páginas y combina tus PDF en segundos, sin instalar programas.',
      h1: 'Unir archivos PDF',
    }),
  tool('split', 'split',
    {
      path: '/split-pdf',
      title: 'Split PDF Online Free — Extract Pages from PDF | FileXone',
      description: 'Split PDF files online for free. Extract specific pages or split into individual pages instantly.',
      h1: 'Split PDF Online Free',
    },
    {
      path: '/es/dividir-pdf',
      title: 'Dividir PDF Online Gratis — Separa y Extrae Páginas | FileXone',
      description: 'Divide un PDF online gratis. Extrae las páginas que necesites o separa cada página en un archivo, al instante.',
      h1: 'Dividir PDF online gratis',
    }),
  tool('pdfToJpg', 'pdfToJpg',
    {
      path: '/pdf-to-jpg',
      title: 'PDF to JPG Converter Free Online — Convert PDF Pages to Images | FileXone',
      description: 'Convert PDF pages to JPG images online for free. High quality output. No installation needed.',
      h1: 'Convert PDF to JPG',
    },
    {
      path: '/es/pdf-a-jpg',
      title: 'Convertir PDF a JPG Gratis — Pasa PDF a Imagen Online | FileXone',
      description: 'Convierte PDF a JPG online gratis. Cada página se convierte en una imagen de alta calidad. Sin instalar nada.',
      h1: 'Convertir PDF a JPG',
    }),
  tool('wordToPdf', 'wordToPdf',
    {
      path: '/word-to-pdf',
      title: 'Word to PDF Converter Free — Convert DOCX to PDF Online | FileXone',
      description: 'Convert Word, PowerPoint and Excel files to PDF online for free. Perfect formatting, no software needed.',
      h1: 'Convert Word to PDF',
    },
    {
      path: '/es/word-a-pdf',
      title: 'Convertir Word a PDF Gratis — DOCX a PDF Online | FileXone',
      description: 'Convierte Word, PowerPoint y Excel a PDF online gratis, con el formato intacto. Sin programas ni registro.',
      h1: 'Convertir Word a PDF',
    }),
  tool('signPdf', 'signPdf',
    {
      path: '/sign-pdf',
      title: 'Sign PDF Online Free — Add Electronic Signature to PDF | FileXone',
      description: 'Sign PDF documents online for free. Draw or type your electronic signature. No account required.',
      h1: 'Sign PDF Online',
    },
    {
      path: '/es/firmar-pdf',
      title: 'Firmar PDF Online Gratis — Añade tu Firma Electrónica | FileXone',
      description: 'Firma documentos PDF online gratis. Dibuja o escribe tu firma y colócala donde quieras. Sin crear cuenta.',
      h1: 'Firmar PDF online',
    }),
  tool('organizePdf', 'organizePdf',
    {
      path: '/organize-pdf',
      title: 'Rotate & Organize PDF Pages Online Free | FileXone',
      description: 'Rotate, reorder and delete PDF pages online for free. Organize your PDF in seconds.',
      h1: 'Rotate & Organize PDF',
    },
    {
      path: '/es/organizar-pdf',
      title: 'Organizar y Rotar Páginas PDF Online Gratis | FileXone',
      description: 'Gira, reordena y elimina páginas de un PDF online gratis. Organiza tu documento en segundos.',
      h1: 'Rotar y organizar PDF',
    }),
  tool('pdfToExcel', 'pdfToExcel',
    {
      path: '/pdf-to-excel',
      title: 'PDF to Excel Converter Free Online — Extract Tables from PDF | FileXone',
      description: 'Convert PDF tables and data to Excel spreadsheets online for free. No sign-up required.',
      h1: 'Convert PDF to Excel',
    },
    {
      path: '/es/pdf-a-excel',
      title: 'Convertir PDF a Excel Gratis — Extrae Tablas de un PDF | FileXone',
      description: 'Pasa PDF a Excel online gratis. Extrae tablas y datos de tu PDF a una hoja de cálculo editable. Sin registro.',
      h1: 'Convertir PDF a Excel',
    }),
  tool('protectPdf', 'protectPdf',
    {
      path: '/protect-pdf',
      title: 'Protect PDF with Password Free Online | FileXone',
      description: 'Add a password to your PDF online for free. Secure your documents instantly. No software needed.',
      h1: 'Protect PDF with a Password',
    },
    {
      path: '/es/proteger-pdf',
      title: 'Proteger PDF con Contraseña Online Gratis | FileXone',
      description: 'Pon contraseña a un PDF online gratis. Protege tus documentos al instante, sin instalar programas.',
      h1: 'Proteger PDF con contraseña',
    }),
  tool('pdfToPowerpoint', 'pdfToPowerpoint',
    {
      path: '/pdf-to-powerpoint',
      title: 'PDF to PowerPoint Free Online — Convert PDF to Editable PPTX | FileXone',
      description: 'Convert PDF to PowerPoint slides online for free. Get editable PPTX files in seconds.',
      h1: 'Convert PDF to PowerPoint',
    },
    {
      path: '/es/pdf-a-powerpoint',
      title: 'Convertir PDF a PowerPoint Gratis — PDF a PPTX Editable | FileXone',
      description: 'Convierte PDF a PowerPoint online gratis. Obtén diapositivas PPTX editables en segundos.',
      h1: 'Convertir PDF a PowerPoint',
    }),
  tool('webToPdf', 'webToPdf',
    {
      path: '/web-to-pdf',
      title: 'Convert Webpage to PDF Free Online — Any URL Instantly | FileXone',
      description: 'Convert any website or webpage to PDF online for free. Just enter a URL and download your PDF.',
      h1: 'Convert Webpage to PDF',
    },
    {
      path: '/es/web-a-pdf',
      title: 'Convertir Página Web a PDF Gratis — Cualquier URL Online | FileXone',
      description: 'Convierte cualquier página web a PDF online gratis. Pega la URL y descarga tu PDF al instante.',
      h1: 'Convertir página web a PDF',
    }),
  {
    id: 'pricing',
    type: 'page',
    en: {
      path: '/pricing',
      title: 'Pricing — FileXone Pro from $4.08/month, Unlimited PDF Tools',
      description: 'FileXone Pro: unlimited access to every PDF tool for $7/month, $49/year or a $5 7-day pass. Start free with 3 uses per day. Cancel anytime.',
      h1: 'Pricing',
    },
    es: {
      path: '/es/precios',
      title: 'Precios — FileXone Pro desde $4,08/mes, Herramientas PDF Ilimitadas',
      description: 'FileXone Pro: acceso ilimitado a todas las herramientas PDF por $7/mes, $49/año o un pase de 7 días por $5. Empieza gratis con 3 usos al día. Cancela cuando quieras.',
      h1: 'Precios',
    },
  },
  // English-only pages (their content is hardcoded in English).
  {
    id: 'compressFree', type: 'tool', toolKey: 'compress', es: null,
    en: {
      path: '/compress-pdf-free',
      title: 'Compress PDF Free Online — Reduce PDF File Size Instantly | FileXone',
      description: 'Compress PDF files online for free. No sign-up, no watermark. Reduce PDF size by up to 90% while keeping quality. The fastest free PDF compressor.',
      h1: 'Compress PDF Free',
    },
  },
  {
    id: 'pdfToWordFree', type: 'tool', toolKey: 'pdfToWord', es: null,
    en: {
      path: '/pdf-to-word-free',
      title: 'PDF to Word Free — Convert PDF to Editable Word Document Online | FileXone',
      description: 'Convert PDF to Word for free online. No sign-up, no watermark. Get fully editable DOCX files in seconds. The best free PDF to Word converter.',
      h1: 'PDF to Word Free',
    },
  },
  {
    id: 'vsIlovepdf', type: 'page', es: null,
    en: {
      path: '/vs-ilovepdf',
      title: 'FileXone vs iLovePDF — The iLovePDF Alternative | FileXone',
      description: 'Looking for an iLovePDF alternative? FileXone offers more tools, no ads, and costs less. Compare features and pricing side by side.',
      h1: 'FileXone vs iLovePDF',
    },
  },
  {
    id: 'vsSmallpdf', type: 'page', es: null,
    en: {
      path: '/vs-smallpdf',
      title: 'FileXone vs Smallpdf — The Smallpdf Alternative for $7/month | FileXone',
      description: 'Compare FileXone and Smallpdf: features, limits and pricing. Get every PDF tool for $7/month.',
      h1: 'FileXone vs Smallpdf',
    },
  },
  {
    id: 'vsAdobe', type: 'page', es: null,
    en: {
      path: '/vs-adobe',
      title: 'FileXone vs Adobe Acrobat — The Affordable Acrobat Alternative | FileXone',
      description: 'Compare FileXone and Adobe Acrobat: the PDF tools you need for a fraction of the price. $7/month, cancel anytime.',
      h1: 'FileXone vs Adobe Acrobat',
    },
  },
  ...[
    ['privacy', '/privacy-policy', 'Privacy Policy'],
    ['terms', '/terms', 'Terms of Service'],
    ['cookies', '/cookie-policy', 'Cookie Policy'],
    ['refund', '/refund-policy', 'Refund Policy'],
    ['disclaimer', '/disclaimer', 'Disclaimer'],
  ].map(([id, path, name]) => ({
    id, type: 'legal', es: null, priority: 0.3,
    en: { path, title: `${name} | FileXone`, description: `${name} for FileXone, the online PDF tools service.`, h1: name },
  })),
];

const BY_ID = Object.fromEntries(PAGES.map((p) => [p.id, p]));
const BY_PATH = {};
for (const p of PAGES) {
  for (const l of LANGS) if (p[l]) BY_PATH[p[l].path] = { page: p, lang: l };
}

export const getPage = (id) => BY_ID[id];

const normalize = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path);

export function findByPath(pathname) {
  return BY_PATH[normalize(pathname)] || null;
}

/** Language a URL forces, or null when the page exists in only one language. */
export function langFromPath(pathname) {
  const p = normalize(pathname);
  if (p === '/es' || p.startsWith('/es/')) return 'es';
  const hit = BY_PATH[p];
  if (hit && hit.page.es) return 'en';
  return null;
}

/** The URL of the same page in another language (falls back to the given path). */
export function localizePath(path, lang) {
  if (typeof path !== 'string' || !path.startsWith('/')) return path;
  const [base, rest = ''] = path.split(/(?=[?#])/);
  const hit = BY_PATH[normalize(base)];
  if (!hit || !hit.page[lang]) return path;
  return hit.page[lang].path + rest;
}

export const absUrl = (path) => SITE_URL + (path === '/' ? '/' : path);

/** hreflang alternates for a page: [{ hreflang, href }]. */
export function alternates(page) {
  if (!page.es) return [];
  return [
    { hreflang: 'en', href: absUrl(page.en.path) },
    { hreflang: 'es', href: absUrl(page.es.path) },
    { hreflang: 'x-default', href: absUrl(page.en.path) },
  ];
}
