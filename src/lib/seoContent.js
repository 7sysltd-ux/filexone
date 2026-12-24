// SEO copy for tool pages (plain JS so the prerender script can import it too).

export const TOOL_DATA = {
  compress: {
    en: {
      howTitle: 'How to Compress a PDF',
      steps: [
        { title: 'Upload your PDF(s)', desc: 'Drag and drop one or multiple PDF files to compress.' },
        { title: 'Choose compression level', desc: 'Pick recommended (best balance) or extreme (smallest size).' },
        { title: 'Download compressed PDFs', desc: 'Click compress and download your smaller PDFs or ZIP archive.' },
      ],
      faqs: [
        { q: 'Is PDF compression free?', a: 'Yes, you get 3 free compressions per day. Unlimited with Pro at $7/month.' },
        { q: 'Can I compress multiple PDFs at once?', a: 'Yes! Free users can batch compress up to 3 PDFs. Pro users can process up to 20 PDFs simultaneously.' },
        { q: 'Will the quality be affected?', a: 'Recommended mode reduces size with minimal quality loss. Extreme mode compresses more aggressively.' },
        { q: 'Is my file secure?', a: 'Yes, all files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo comprimir un PDF',
      steps: [
        { title: 'Sube tu(s) PDF(s)', desc: 'Arrastra uno o varios archivos PDF para comprimir.' },
        { title: 'Elige el nivel de compresión', desc: 'Selecciona recomendado (mejor equilibrio) o extremo (tamaño mínimo).' },
        { title: 'Descarga los PDFs comprimidos', desc: 'Haz clic en comprimir y descarga tus PDFs más pequeños o archivo ZIP.' },
      ],
      faqs: [
        { q: '¿Es gratis comprimir PDFs?', a: 'Sí, tienes 3 compresiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Puedo comprimir varios PDFs a la vez?', a: 'Sí. Los usuarios gratuitos pueden comprimir hasta 3 PDFs. Los usuarios Pro hasta 20 simultáneamente.' },
        { q: '¿Se verá afectada la calidad?', a: 'El modo recomendado reduce el tamaño con pérdida mínima de calidad. El modo extremo comprime más agresivamente.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, todos los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  pdfToWord: {
    en: {
      howTitle: 'How to Convert PDF to Word',
      steps: [
        { title: 'Upload your PDF', desc: 'Drag and drop your PDF or click to browse your files.' },
        { title: 'Convert automatically', desc: 'FileXone converts your PDF to an editable DOCX file in seconds.' },
        { title: 'Download your Word file', desc: 'Click download to save your editable Word document.' },
      ],
      faqs: [
        { q: 'Is PDF to Word conversion free?', a: 'Yes, 3 free conversions per day. Unlimited with Pro at $7/month.' },
        { q: 'Will formatting be preserved?', a: 'Yes, FileXone preserves tables, images and formatting as closely as possible.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo convertir PDF a Word',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra tu PDF o haz clic para seleccionar el archivo.' },
        { title: 'Conversión automática', desc: 'FileXone convierte tu PDF a un archivo DOCX editable en segundos.' },
        { title: 'Descarga tu archivo Word', desc: 'Haz clic en descargar para guardar tu documento Word editable.' },
      ],
      faqs: [
        { q: '¿Es gratis convertir PDF a Word?', a: 'Sí, 3 conversiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Se conservará el formato?', a: 'Sí, FileXone conserva tablas, imágenes y formato lo más fielmente posible.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  merge: {
    en: {
      howTitle: 'How to Merge PDF Files',
      steps: [
        { title: 'Upload your PDFs', desc: 'Select two or more PDF files you want to combine.' },
        { title: 'Arrange the order', desc: 'Reorder files by dragging them into the sequence you want.' },
        { title: 'Download merged PDF', desc: 'Click merge and download your single combined PDF file.' },
      ],
      faqs: [
        { q: 'Is merging PDFs free?', a: 'Yes, 3 free merges per day. Unlimited with Pro at $7/month.' },
        { q: 'How many PDFs can I combine?', a: 'You can combine as many PDFs as you need in a single merge.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo unir archivos PDF',
      steps: [
        { title: 'Sube tus PDFs', desc: 'Selecciona dos o más archivos PDF que quieras combinar.' },
        { title: 'Ordena los archivos', desc: 'Reordena los archivos arrastrándolos en la secuencia que desees.' },
        { title: 'Descarga el PDF unido', desc: 'Haz clic en unir y descarga tu archivo PDF combinado.' },
      ],
      faqs: [
        { q: '¿Es gratis unir PDFs?', a: 'Sí, 3 uniones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Cuántos PDFs puedo combinar?', a: 'Puedes combinar tantos PDFs como necesites en una sola operación.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  split: {
    en: {
      howTitle: 'How to Split a PDF',
      steps: [
        { title: 'Upload your PDF(s)', desc: 'Drag and drop one or multiple PDFs to split.' },
        { title: 'Choose split mode', desc: 'Extract specific pages by range, or split into individual pages.' },
        { title: 'Download split files', desc: 'Download your extracted pages as ZIP archives.' },
      ],
      faqs: [
        { q: 'Is splitting a PDF free?', a: 'Yes, 3 free splits per day. Unlimited with Pro at $7/month.' },
        { q: 'Can I split multiple PDFs at once?', a: 'Yes! Free users can process up to 3 PDFs at once, Pro users up to 20.' },
        { q: 'Can I extract specific pages?', a: 'Yes, enter page ranges like "1, 3-5, 8" to extract exactly the pages you need.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo dividir un PDF',
      steps: [
        { title: 'Sube tu(s) PDF(s)', desc: 'Arrastra uno o varios PDFs para dividir.' },
        { title: 'Elige el modo de división', desc: 'Extrae páginas específicas por rango o divide en páginas individuales.' },
        { title: 'Descarga los archivos', desc: 'Descarga tus páginas extraídas como archivos ZIP.' },
      ],
      faqs: [
        { q: '¿Es gratis dividir un PDF?', a: 'Sí, 3 divisiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Puedo dividir varios PDFs a la vez?', a: 'Sí. Los usuarios gratuitos pueden procesar hasta 3 PDFs. Los usuarios Pro hasta 20.' },
        { q: '¿Puedo extraer páginas específicas?', a: 'Sí, introduce rangos de páginas como "1, 3-5, 8" para extraer exactamente las páginas que necesitas.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  pdfToJpg: {
    en: {
      howTitle: 'How to Convert PDF to JPG',
      steps: [
        { title: 'Upload your PDF(s)', desc: 'Drag and drop one or multiple PDFs to convert to images.' },
        { title: 'Choose image quality', desc: 'Select standard (150 DPI) or high quality (300 DPI) output.' },
        { title: 'Download your images', desc: 'Download all converted JPG images in a ZIP file.' },
      ],
      faqs: [
        { q: 'Is PDF to JPG conversion free?', a: 'Yes, 3 free conversions per day. Unlimited with Pro at $7/month.' },
        { q: 'Can I convert multiple PDFs at once?', a: 'Yes! Free users can convert up to 3 PDFs at once, Pro users up to 20.' },
        { q: 'What quality will the images be?', a: 'Standard mode outputs 150 DPI images. High quality mode outputs 300 DPI, ideal for printing.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo convertir PDF a JPG',
      steps: [
        { title: 'Sube tu(s) PDF(s)', desc: 'Arrastra uno o varios PDFs para convertir a imágenes.' },
        { title: 'Elige la calidad de imagen', desc: 'Selecciona estándar (150 DPI) o alta calidad (300 DPI).' },
        { title: 'Descarga tus imágenes', desc: 'Descarga todas las imágenes JPG convertidas en un archivo ZIP.' },
      ],
      faqs: [
        { q: '¿Es gratis convertir PDF a JPG?', a: 'Sí, 3 conversiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Puedo convertir varios PDFs a la vez?', a: 'Sí. Los usuarios gratuitos pueden convertir hasta 3 PDFs. Los usuarios Pro hasta 20.' },
        { q: '¿Qué calidad tendrán las imágenes?', a: 'El modo estándar genera imágenes de 150 DPI. El modo alta calidad genera 300 DPI, ideal para impresión.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  wordToPdf: {
    en: {
      howTitle: 'How to Convert Word to PDF',
      steps: [
        { title: 'Upload your document', desc: 'Select your DOCX, PPTX, or XLSX file.' },
        { title: 'Convert automatically', desc: 'FileXone converts your Office document to PDF while preserving layout.' },
        { title: 'Download your PDF', desc: 'Download your perfectly formatted PDF file.' },
      ],
      faqs: [
        { q: 'Is Word to PDF conversion free?', a: 'Yes, 3 free conversions per day. Unlimited with Pro at $7/month.' },
        { q: 'Which file types are supported?', a: 'DOCX, DOC, PPTX, and XLSX files are all supported.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo convertir Word a PDF',
      steps: [
        { title: 'Sube tu documento', desc: 'Selecciona tu archivo DOCX, PPTX o XLSX.' },
        { title: 'Conversión automática', desc: 'FileXone convierte tu documento de Office a PDF conservando el formato.' },
        { title: 'Descarga tu PDF', desc: 'Descarga tu archivo PDF perfectamente formateado.' },
      ],
      faqs: [
        { q: '¿Es gratis convertir Word a PDF?', a: 'Sí, 3 conversiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Qué tipos de archivo se admiten?', a: 'Se admiten archivos DOCX, DOC, PPTX y XLSX.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  signPdf: {
    en: {
      howTitle: 'How to Sign a PDF Online',
      steps: [
        { title: 'Upload your PDF', desc: 'Drag and drop or select the PDF document you need to sign.' },
        { title: 'Create your signature', desc: 'Draw your signature with your mouse or finger, or type your name.' },
        { title: 'Download signed PDF', desc: 'Download your signed document ready to share or send.' },
      ],
      faqs: [
        { q: 'Is PDF signing free?', a: 'Yes, 3 free signatures per day. Unlimited with Pro at $7/month.' },
        { q: 'Is an electronic signature legally valid?', a: 'In most countries, electronic signatures are legally recognized. Check local regulations for compliance.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo firmar un PDF online',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra o selecciona el documento PDF que necesitas firmar.' },
        { title: 'Crea tu firma', desc: 'Dibuja tu firma con el ratón o el dedo, o escribe tu nombre.' },
        { title: 'Descarga el PDF firmado', desc: 'Descarga tu documento firmado listo para compartir o enviar.' },
      ],
      faqs: [
        { q: '¿Es gratis firmar PDFs?', a: 'Sí, 3 firmas gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Es legalmente válida una firma electrónica?', a: 'En la mayoría de los países, las firmas electrónicas están legalmente reconocidas. Consulta la normativa local.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  organizePdf: {
    en: {
      howTitle: 'How to Organize PDF Pages',
      steps: [
        { title: 'Upload your PDF', desc: 'Drag and drop or select the PDF whose pages you want to organize.' },
        { title: 'Rotate or delete pages', desc: 'Click the rotate icon to turn pages 90°, or the trash icon to remove pages.' },
        { title: 'Download organized PDF', desc: 'Save your newly organized PDF with one click.' },
      ],
      faqs: [
        { q: 'Is PDF organization free?', a: 'Yes, 3 free operations per day. Unlimited with Pro at $7/month.' },
        { q: 'Can I reorder pages?', a: 'Yes, you can rotate and delete pages. Full drag-to-reorder is available with Pro.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo organizar páginas de un PDF',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra o selecciona el PDF cuyas páginas quieres organizar.' },
        { title: 'Rota o elimina páginas', desc: 'Haz clic en el icono de rotar para girar páginas 90°, o en la papelera para eliminarlas.' },
        { title: 'Descarga el PDF organizado', desc: 'Guarda tu PDF recién organizado con un solo clic.' },
      ],
      faqs: [
        { q: '¿Es gratis organizar PDFs?', a: 'Sí, 3 operaciones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Puedo reordenar páginas?', a: 'Sí, puedes rotar y eliminar páginas. El arrastre completo para reordenar está disponible con Pro.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  pdfToExcel: {
    en: {
      howTitle: 'How to Convert PDF to Excel',
      steps: [
        { title: 'Upload your PDF', desc: 'Select the PDF containing the tables or data you want to extract.' },
        { title: 'Convert automatically', desc: 'FileXone detects and extracts tables into an editable Excel spreadsheet.' },
        { title: 'Download your XLSX file', desc: 'Download your Excel file ready for editing.' },
      ],
      faqs: [
        { q: 'Is PDF to Excel conversion free?', a: 'Yes, 3 free conversions per day. Unlimited with Pro at $7/month.' },
        { q: 'Will table formatting be preserved?', a: 'Yes, FileXone extracts table data and preserves cell structure in the Excel output.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo convertir PDF a Excel',
      steps: [
        { title: 'Sube tu PDF', desc: 'Selecciona el PDF que contiene las tablas o datos que quieres extraer.' },
        { title: 'Conversión automática', desc: 'FileXone detecta y extrae tablas a una hoja de cálculo Excel editable.' },
        { title: 'Descarga tu archivo XLSX', desc: 'Descarga tu archivo Excel listo para editar.' },
      ],
      faqs: [
        { q: '¿Es gratis convertir PDF a Excel?', a: 'Sí, 3 conversiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Se conservará el formato de las tablas?', a: 'Sí, FileXone extrae los datos de las tablas y conserva la estructura de celdas en el archivo Excel.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  protectPdf: {
    en: {
      howTitle: 'How to Protect a PDF with a Password',
      steps: [
        { title: 'Upload your PDF', desc: 'Drag and drop or select the PDF you want to password-protect.' },
        { title: 'Enter a password', desc: 'Type the password that will be required to open the document.' },
        { title: 'Download protected PDF', desc: 'Download your password-locked PDF file.' },
      ],
      faqs: [
        { q: 'Is PDF password protection free?', a: 'Yes, 3 free operations per day. Unlimited with Pro at $7/month.' },
        { q: 'What encryption is used?', a: 'FileXone applies 128-bit AES encryption to protect your PDF.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo proteger un PDF con contraseña',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra o selecciona el PDF que quieres proteger con contraseña.' },
        { title: 'Introduce una contraseña', desc: 'Escribe la contraseña que se requerirá para abrir el documento.' },
        { title: 'Descarga el PDF protegido', desc: 'Descarga tu archivo PDF bloqueado con contraseña.' },
      ],
      faqs: [
        { q: '¿Es gratis proteger PDFs con contraseña?', a: 'Sí, 3 operaciones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Qué cifrado se utiliza?', a: 'FileXone aplica cifrado AES de 128 bits para proteger tu PDF.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  pdfToPowerpoint: {
    en: {
      howTitle: 'How to Convert PDF to PowerPoint',
      steps: [
        { title: 'Upload your PDF', desc: 'Drag and drop or select the PDF you want to turn into slides.' },
        { title: 'Convert automatically', desc: 'FileXone converts each PDF page into an editable PowerPoint slide.' },
        { title: 'Download your PPTX file', desc: 'Download your PowerPoint presentation ready for editing.' },
      ],
      faqs: [
        { q: 'Is PDF to PowerPoint conversion free?', a: 'Yes, 3 free conversions per day. Unlimited with Pro at $7/month.' },
        { q: 'Will slide content be editable?', a: 'Yes, each page is converted into a fully editable PPTX slide.' },
        { q: 'What is the maximum file size?', a: 'Up to 100MB per file.' },
        { q: 'Is my file secure?', a: 'Yes, files are automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo convertir PDF a PowerPoint',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra o selecciona el PDF que quieres convertir en diapositivas.' },
        { title: 'Conversión automática', desc: 'FileXone convierte cada página del PDF en una diapositiva PowerPoint editable.' },
        { title: 'Descarga tu archivo PPTX', desc: 'Descarga tu presentación PowerPoint lista para editar.' },
      ],
      faqs: [
        { q: '¿Es gratis convertir PDF a PowerPoint?', a: 'Sí, 3 conversiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿El contenido de las diapositivas será editable?', a: 'Sí, cada página se convierte en una diapositiva PPTX completamente editable.' },
        { q: '¿Cuál es el tamaño máximo de archivo?', a: 'Hasta 100MB por archivo.' },
        { q: '¿Está seguro mi archivo?', a: 'Sí, los archivos se eliminan automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
  webToPdf: {
    en: {
      howTitle: 'How to Convert a Webpage to PDF',
      steps: [
        { title: 'Enter a URL', desc: 'Paste any website URL into the input field.' },
        { title: 'Convert automatically', desc: 'FileXone captures the full page and converts it to a PDF document.' },
        { title: 'Download your PDF', desc: 'Download the complete webpage as a PDF file.' },
      ],
      faqs: [
        { q: 'Is web to PDF conversion free?', a: 'Yes, 3 free conversions per day. Unlimited with Pro at $7/month.' },
        { q: 'Which websites are supported?', a: 'Any publicly accessible website URL can be converted to PDF.' },
        { q: 'Will the full page be captured?', a: 'Yes, FileXone captures the entire webpage including content below the fold.' },
        { q: 'Is my data secure?', a: 'Yes, the generated PDF is automatically deleted from our servers after 1 hour.' },
      ],
    },
    es: {
      howTitle: 'Cómo convertir una página web a PDF',
      steps: [
        { title: 'Introduce una URL', desc: 'Pega cualquier URL de sitio web en el campo de entrada.' },
        { title: 'Conversión automática', desc: 'FileXone captura la página completa y la convierte en un documento PDF.' },
        { title: 'Descarga tu PDF', desc: 'Descarga la página web completa como archivo PDF.' },
      ],
      faqs: [
        { q: '¿Es gratis convertir webs a PDF?', a: 'Sí, 3 conversiones gratis al día. Ilimitado con Pro a $7/mes.' },
        { q: '¿Qué sitios web son compatibles?', a: 'Cualquier URL de sitio web de acceso público puede convertirse a PDF.' },
        { q: '¿Se capturará la página completa?', a: 'Sí, FileXone captura toda la página web incluyendo el contenido inferior.' },
        { q: '¿Están seguros mis datos?', a: 'Sí, el PDF generado se elimina automáticamente de nuestros servidores después de 1 hora.' },
      ],
    },
  },
};

export const BENEFITS = {
  en: [
    '100% free — no sign-up required for basic use',
    'Files are automatically deleted after 1 hour',
    'Works on any device — desktop, tablet, or mobile',
    'Unlimited conversions with Pro at just $7/month',
  ],
  es: [
    '100% gratis — sin registro para uso básico',
    'Los archivos se eliminan automáticamente después de 1 hora',
    'Funciona en cualquier dispositivo — ordenador, tablet o móvil',
    'Conversiones ilimitadas con Pro por solo $7/mes',
  ],
};

export const UI_TEXT = {
  en: { whyTitle: 'Why use FileXone?', faqTitle: 'Frequently Asked Questions' },
  es: { whyTitle: '¿Por qué usar FileXone?', faqTitle: 'Preguntas Frecuentes' },
};

// ─── Compress-to-size pages ───────────────────────────────────────────────────
// Each page targets one real use case, with its own copy (no near-duplicates).
const SIZE_DATA = {
  compress100kb: {
    en: {
      intro: 'Many online application forms, government portals and job sites only accept PDFs up to 100 KB. FileXone compresses your PDF and tells you the final size, so you know before you upload whether it fits.',
      howTitle: 'How to compress a PDF to 100 KB',
      steps: [
        { title: 'Upload your PDF', desc: 'Drop the PDF you need to upload to the form or portal.' },
        { title: 'We compress it for 100 KB', desc: 'FileXone tries the recommended level first and switches to maximum compression if the file is still too big.' },
        { title: 'Check the size and download', desc: 'You see the final size next to the 100 KB target before you download.' },
      ],
      faqs: [
        { q: 'Can every PDF be compressed to 100 KB?', a: 'Not always. Text-only PDFs usually fit easily. Scans and photo-heavy PDFs may stay above 100 KB even at maximum compression. If that happens, split the PDF and upload only the pages that are required.' },
        { q: 'Will my document still be readable?', a: 'Text stays sharp. Images are compressed more strongly, so very small details in photos or scans can lose some quality.' },
        { q: 'Why do forms ask for 100 KB?', a: 'Portals that receive thousands of applications limit file size to keep uploads fast and storage low. Check the exact limit on the form: some use 100 KB, others 200 KB or 1 MB.' },
        { q: 'Is it safe to compress official documents here?', a: 'Files are processed over an encrypted connection and deleted automatically after 1 hour.' },
      ],
    },
    es: {
      intro: 'Muchos formularios online, portales del gobierno y webs de empleo solo aceptan PDF de hasta 100 KB. FileXone comprime tu PDF y te dice el tamaño final, para que sepas si cabe antes de subirlo.',
      howTitle: 'Cómo comprimir un PDF a 100 KB',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra el PDF que tienes que subir al formulario o portal.' },
        { title: 'Lo comprimimos para 100 KB', desc: 'FileXone prueba primero el nivel recomendado y pasa a la compresión máxima si el archivo sigue siendo grande.' },
        { title: 'Revisa el tamaño y descarga', desc: 'Verás el tamaño final junto al objetivo de 100 KB antes de descargar.' },
      ],
      faqs: [
        { q: '¿Se puede comprimir cualquier PDF a 100 KB?', a: 'No siempre. Los PDF con solo texto suelen quedar por debajo sin problema. Los escaneos y los PDF con muchas fotos pueden seguir por encima de 100 KB incluso con la compresión máxima. En ese caso, divide el PDF y sube solo las páginas necesarias.' },
        { q: '¿Se seguirá leyendo bien el documento?', a: 'El texto se mantiene nítido. Las imágenes se comprimen más, así que los detalles muy pequeños de fotos o escaneos pueden perder algo de calidad.' },
        { q: '¿Por qué los formularios piden 100 KB?', a: 'Los portales que reciben miles de solicitudes limitan el tamaño para que las subidas sean rápidas y ocupen poco. Revisa el límite exacto del formulario: algunos piden 100 KB y otros 200 KB o 1 MB.' },
        { q: '¿Es seguro comprimir aquí documentos oficiales?', a: 'Los archivos se procesan por una conexión cifrada y se eliminan automáticamente después de 1 hora.' },
      ],
    },
  },
  compress200kb: {
    en: {
      intro: 'Need a PDF under 200 KB for an online application, an ID upload or a scanned certificate? FileXone compresses it and shows you the final size against the 200 KB limit.',
      howTitle: 'How to compress a PDF to 200 KB',
      steps: [
        { title: 'Upload your PDF', desc: 'Add the scanned document or certificate you need to submit.' },
        { title: 'Automatic compression for 200 KB', desc: 'If the recommended level is not enough, FileXone applies maximum compression.' },
        { title: 'Download when it fits', desc: 'Compare the final size with 200 KB and download your file.' },
      ],
      faqs: [
        { q: 'My scan is several MB. Can it reach 200 KB?', a: 'Often yes, because scans contain large images that compress well. Multi-page, high-resolution scans may still be bigger; scanning at a lower resolution (150–200 DPI) helps a lot.' },
        { q: 'Should I use 200 KB or 100 KB?', a: 'Use the limit the website states. Staying just under it keeps the best possible quality.' },
        { q: 'Does compressing remove pages or text?', a: 'No. All pages and text stay; only the images inside the PDF are made lighter.' },
        { q: 'Do I need an account?', a: 'No. You can compress up to 3 times a day for free without signing up.' },
      ],
    },
    es: {
      intro: '¿Necesitas un PDF de menos de 200 KB para una solicitud online, subir tu documento de identidad o un certificado escaneado? FileXone lo comprime y te muestra el tamaño final frente al límite de 200 KB.',
      howTitle: 'Cómo comprimir un PDF a 200 KB',
      steps: [
        { title: 'Sube tu PDF', desc: 'Añade el documento escaneado o el certificado que tienes que enviar.' },
        { title: 'Compresión automática para 200 KB', desc: 'Si el nivel recomendado no basta, FileXone aplica la compresión máxima.' },
        { title: 'Descarga cuando quepa', desc: 'Compara el tamaño final con 200 KB y descarga tu archivo.' },
      ],
      faqs: [
        { q: 'Mi escaneo pesa varios MB. ¿Puede llegar a 200 KB?', a: 'Muchas veces sí, porque los escaneos tienen imágenes grandes que se comprimen bien. Los escaneos de muchas páginas y alta resolución pueden seguir pesando más; escanear a menos resolución (150–200 ppp) ayuda mucho.' },
        { q: '¿Uso 200 KB o 100 KB?', a: 'Usa el límite que indique la web. Quedarse justo por debajo conserva la mejor calidad posible.' },
        { q: '¿Comprimir elimina páginas o texto?', a: 'No. Se mantienen todas las páginas y el texto; solo se aligeran las imágenes del PDF.' },
        { q: '¿Necesito una cuenta?', a: 'No. Puedes comprimir hasta 3 veces al día gratis sin registrarte.' },
      ],
    },
  },
  compress500kb: {
    en: {
      intro: '500 KB is a good size for PDFs you attach to emails, upload to websites or share in chats: small enough to send fast, large enough to keep images clear. FileXone compresses your PDF and confirms when it is under 500 KB.',
      howTitle: 'How to compress a PDF to 500 KB',
      steps: [
        { title: 'Upload your PDF', desc: 'Drop a report, brochure, invoice or presentation exported as PDF.' },
        { title: 'Compression for 500 KB', desc: 'FileXone keeps quality first and only uses maximum compression if needed.' },
        { title: 'Download and share', desc: 'Check the final size and send your lighter PDF.' },
      ],
      faqs: [
        { q: 'Will images still look good at 500 KB?', a: 'For most documents, yes. Brochures with many full-page photos may need maximum compression, which softens photos slightly.' },
        { q: 'Can I compress several PDFs at once?', a: 'Yes. Free users can compress up to 3 PDFs at a time; Pro users up to 20, downloaded together as a ZIP.' },
        { q: 'Why is my PDF so large in the first place?', a: 'Usually because of high-resolution images or embedded fonts. Exporting from Word or PowerPoint with "minimum size" settings also helps.' },
        { q: 'Does it work on my phone?', a: 'Yes. FileXone runs in the browser on iPhone, Android, Mac and Windows; nothing to install.' },
      ],
    },
    es: {
      intro: '500 KB es un buen tamaño para PDF que adjuntas a un correo, subes a una web o compartes en un chat: lo bastante pequeño para enviarse rápido y lo bastante grande para que las imágenes se vean bien. FileXone comprime tu PDF y te confirma cuándo pesa menos de 500 KB.',
      howTitle: 'Cómo comprimir un PDF a 500 KB',
      steps: [
        { title: 'Sube tu PDF', desc: 'Arrastra un informe, folleto, factura o presentación exportada a PDF.' },
        { title: 'Compresión para 500 KB', desc: 'FileXone prioriza la calidad y solo usa la compresión máxima si hace falta.' },
        { title: 'Descarga y comparte', desc: 'Revisa el tamaño final y envía tu PDF más ligero.' },
      ],
      faqs: [
        { q: '¿Las imágenes se verán bien a 500 KB?', a: 'En la mayoría de documentos, sí. Los folletos con muchas fotos a página completa pueden necesitar la compresión máxima, que suaviza un poco las fotos.' },
        { q: '¿Puedo comprimir varios PDF a la vez?', a: 'Sí. Gratis puedes comprimir hasta 3 PDF a la vez; con Pro hasta 20, descargados juntos en un ZIP.' },
        { q: '¿Por qué mi PDF pesa tanto?', a: 'Normalmente por imágenes de alta resolución o fuentes incrustadas. Exportar desde Word o PowerPoint con la opción de "tamaño mínimo" también ayuda.' },
        { q: '¿Funciona en el móvil?', a: 'Sí. FileXone funciona en el navegador del iPhone, Android, Mac y Windows; no hay que instalar nada.' },
      ],
    },
  },
  compress1mb: {
    en: {
      intro: 'Upload forms on school platforms, insurance and HR portals often cap files at 1 MB. FileXone compresses your PDF to fit and shows the final size before you download.',
      howTitle: 'How to compress a PDF to 1 MB',
      steps: [
        { title: 'Upload your PDF', desc: 'Add the assignment, claim or document the portal rejected as too big.' },
        { title: 'Compression for 1 MB', desc: 'Most PDFs fit with the recommended level, which keeps the best quality.' },
        { title: 'Upload with confidence', desc: 'Download the file once it is under 1 MB.' },
      ],
      faqs: [
        { q: 'Is 1 MB 1,000 KB or 1,024 KB?', a: 'Websites use both. FileXone aims for 1,000 KB, so your file fits whichever one the portal uses.' },
        { q: 'My PDF is 30 MB. Will it get under 1 MB?', a: 'Many will, especially exports with large images. Long scanned documents may not; in that case split the PDF into parts.' },
        { q: 'Will the PDF stay searchable and selectable?', a: 'Yes. Compression keeps text as text, so you can still search and copy it.' },
        { q: 'How many PDFs can I compress for free?', a: 'Up to 3 per day. Pro gives unlimited compressions for $7/month.' },
      ],
    },
    es: {
      intro: 'Los formularios de plataformas educativas, aseguradoras y portales de recursos humanos suelen limitar los archivos a 1 MB. FileXone comprime tu PDF para que quepa y te enseña el tamaño final antes de descargarlo.',
      howTitle: 'Cómo comprimir un PDF a 1 MB',
      steps: [
        { title: 'Sube tu PDF', desc: 'Añade el trabajo, la reclamación o el documento que el portal rechazó por pesar demasiado.' },
        { title: 'Compresión para 1 MB', desc: 'La mayoría de los PDF caben con el nivel recomendado, que conserva la mejor calidad.' },
        { title: 'Súbelo sin problemas', desc: 'Descarga el archivo cuando pese menos de 1 MB.' },
      ],
      faqs: [
        { q: '¿1 MB son 1.000 KB o 1.024 KB?', a: 'Las webs usan las dos medidas. FileXone apunta a 1.000 KB, así que tu archivo cabe en cualquiera de los dos casos.' },
        { q: 'Mi PDF pesa 30 MB. ¿Bajará de 1 MB?', a: 'Muchos sí, sobre todo los exportados con imágenes grandes. Los escaneos largos puede que no; en ese caso divide el PDF en partes.' },
        { q: '¿Se podrá seguir buscando y copiando el texto?', a: 'Sí. La compresión mantiene el texto como texto, así que se puede buscar y copiar.' },
        { q: '¿Cuántos PDF puedo comprimir gratis?', a: 'Hasta 3 al día. Con Pro las compresiones son ilimitadas por $7/mes.' },
      ],
    },
  },
  compressEmail: {
    en: {
      intro: 'Gmail and Yahoo limit attachments to 25 MB and Outlook.com to 20 MB, and many work inboxes accept even less. FileXone shrinks your PDF so it goes through as a normal attachment instead of a cloud link.',
      howTitle: 'How to compress a PDF for email',
      steps: [
        { title: 'Upload your PDF', desc: 'Add the file your email app refused to attach.' },
        { title: 'We make it email-friendly', desc: 'FileXone compresses it and uses maximum compression if it is still too big for an attachment.' },
        { title: 'Attach and send', desc: 'Download the smaller PDF and attach it to your email.' },
      ],
      faqs: [
        { q: 'What is the maximum attachment size?', a: 'Gmail and Yahoo Mail allow up to 25 MB, and Outlook.com up to 20 MB. Company email servers often set lower limits, so a smaller file is safer.' },
        { q: 'Why not just send a Google Drive or OneDrive link?', a: 'Links can expire or ask the recipient to request access. A compressed attachment opens straight away, even offline.' },
        { q: 'Can I compress several attachments at once?', a: 'Yes: up to 3 PDFs on the free plan and 20 with Pro.' },
        { q: 'Will the recipient notice lower quality?', a: 'Usually not. Text stays sharp; only images are optimized.' },
      ],
    },
    es: {
      intro: 'Gmail y Yahoo limitan los adjuntos a 25 MB y Outlook.com a 20 MB, y muchos correos de empresa aceptan todavía menos. FileXone reduce tu PDF para que se envíe como adjunto normal y no como enlace a la nube.',
      howTitle: 'Cómo comprimir un PDF para enviarlo por correo',
      steps: [
        { title: 'Sube tu PDF', desc: 'Añade el archivo que tu correo no te dejó adjuntar.' },
        { title: 'Lo preparamos para el correo', desc: 'FileXone lo comprime y aplica la compresión máxima si sigue siendo demasiado grande para adjuntarlo.' },
        { title: 'Adjunta y envía', desc: 'Descarga el PDF más ligero y adjúntalo a tu correo.' },
      ],
      faqs: [
        { q: '¿Cuál es el tamaño máximo de un adjunto?', a: 'Gmail y Yahoo Mail permiten hasta 25 MB, y Outlook.com hasta 20 MB. Los servidores de correo de empresa suelen poner límites más bajos, así que un archivo más pequeño es más seguro.' },
        { q: '¿Por qué no enviar un enlace de Google Drive u OneDrive?', a: 'Los enlaces pueden caducar o pedir al destinatario que solicite acceso. Un adjunto comprimido se abre al momento, incluso sin conexión.' },
        { q: '¿Puedo comprimir varios adjuntos a la vez?', a: 'Sí: hasta 3 PDF con el plan gratis y 20 con Pro.' },
        { q: '¿El destinatario notará menos calidad?', a: 'Normalmente no. El texto se mantiene nítido; solo se optimizan las imágenes.' },
      ],
    },
  },
};
Object.assign(TOOL_DATA, SIZE_DATA);
