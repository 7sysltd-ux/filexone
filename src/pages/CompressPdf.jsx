import React from 'react';
import { useL } from '@/lib/i18n';
import SEOHead, { usePageCopy } from '@/components/SEOHead';
import ToolSEOContent from '@/components/tools/ToolSEOContent';
import CompressSizeLinks from '@/components/tools/CompressSizeLinks';
import BatchToolWrapper from '@/components/tools/BatchToolWrapper';
import { runIlovepdf } from '@/lib/ilovepdf';

async function compressFile(file, onProgress, options) {
  const url = await runIlovepdf('compress', file, { compression_level: options.level }, onProgress);
  const res = await fetch(url);
  const blob = await res.blob();
  const filename = file.name.replace('.pdf', '-compressed.pdf');
  return { blob, filename };
}

export default function CompressPdf() {
  const copy = usePageCopy('compress');
  const L = useL();
  return (
    <>
      <SEOHead id="compress" />
      <h1 className="text-xl sm:text-2xl font-bold text-foreground text-center mt-6 mb-2 tracking-tight px-4">
        {copy.h1}
      </h1>
      <BatchToolWrapper
        accept=".pdf"
        processFile={compressFile}
        defaultOptions={{ level: 'recommended' }}
        zipName="compressed-pdfs.zip"
        singleOutputName="compressed.pdf"
        optionsRenderer={(options, setOptions) => (
          <div className="flex gap-3 justify-center">
            {[
              { value: 'recommended', label: L('Recommended', 'Recomendada'), desc: L('Best balance', 'Mejor equilibrio') },
              { value: 'extreme', label: L('Maximum', 'Máxima'), desc: L('Smallest file', 'Archivo más pequeño') },
            ].map(({ value, label, desc }) => (
              <button
                key={value}
                onClick={() => setOptions(o => ({ ...o, level: value }))}
                className={`flex-1 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                  options.level === value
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
      <CompressSizeLinks current="compress" />
      <ToolSEOContent toolKey="compress" />
    </>
  );
}