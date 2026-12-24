import React from 'react';
import { useL } from '@/lib/i18n';
import SEOHead, { usePageCopy } from '@/components/SEOHead';
import ToolSEOContent from '@/components/tools/ToolSEOContent';
import BatchToolWrapper from '@/components/tools/BatchToolWrapper';
import { runIlovepdf } from '@/lib/ilovepdf';

async function convertFile(file, onProgress, options) {
  const dpi = options.quality === 'high' ? 300 : 150;
  const url = await runIlovepdf('pdftojpg', file, { pdftojpg_dpi: dpi }, onProgress);
  const res = await fetch(url);
  const blob = await res.blob();
  const filename = file.name.replace('.pdf', '-images.zip');
  return { blob, filename };
}

export default function PdfToJpg() {
  const copy = usePageCopy('pdfToJpg');
  const L = useL();
  return (
    <>
      <SEOHead id="pdfToJpg" />
      <h1 className="text-xl sm:text-2xl font-bold text-foreground text-center mt-6 mb-2 tracking-tight px-4">
        {copy.h1}
      </h1>
      <BatchToolWrapper
        accept=".pdf"
        processFile={convertFile}
        defaultOptions={{ quality: 'standard' }}
        zipName="pdf-to-jpg.zip"
        optionsRenderer={(options, setOptions) => (
          <div className="flex gap-3 justify-center">
            {[
              { value: 'standard', label: L('Standard', 'Estándar'), desc: '150 DPI' },
              { value: 'high', label: L('High Quality', 'Alta calidad'), desc: '300 DPI' },
            ].map(({ value, label, desc }) => (
              <button
                key={value}
                onClick={() => setOptions(o => ({ ...o, quality: value }))}
                className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                  options.quality === value
                    ? 'border-primary bg-primary/5 text-foreground'
                    : 'border-border text-muted-foreground hover:border-primary/30'
                }`}
              >
                <span className="block font-semibold">{label}</span>
                <span className="text-xs text-muted-foreground">{desc}</span>
              </button>
            ))}
          </div>
        )}
      />
      <ToolSEOContent toolKey="pdfToJpg" />
    </>
  );
}