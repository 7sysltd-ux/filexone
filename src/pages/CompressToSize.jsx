import React from 'react';
import SEOHead, { usePageCopy } from '@/components/SEOHead';
import ToolSEOContent from '@/components/tools/ToolSEOContent';
import BatchToolWrapper from '@/components/tools/BatchToolWrapper';
import CompressSizeLinks from '@/components/tools/CompressSizeLinks';
import { runIlovepdf } from '@/lib/ilovepdf';
import { useI18n, useL } from '@/lib/i18n';
import { TOOL_DATA } from '@/lib/seoContent';

// Targets use 1 KB = 1,000 bytes, so the file also fits portals that count 1 KB = 1,024 bytes.
export const SIZE_TARGETS = {
  compress100kb: 100_000,
  compress200kb: 200_000,
  compress500kb: 500_000,
  compress1mb: 1_000_000,
  compressEmail: 10_000_000, // fits Gmail/Yahoo (25 MB), Outlook.com (20 MB) and most work inboxes
};

export function formatSize(bytes) {
  if (bytes < 1_000_000) return `${Math.max(1, Math.round(bytes / 1000))} KB`;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

async function compressOnce(file, level, onProgress) {
  const url = await runIlovepdf('compress', file, { compression_level: level }, onProgress);
  const blob = await (await fetch(url)).blob();
  URL.revokeObjectURL(url);
  return blob;
}

export default function CompressToSize({ id }) {
  const copy = usePageCopy(id);
  const { lang } = useI18n();
  const L = useL();
  const target = SIZE_TARGETS[id];
  const intro = TOOL_DATA[id]?.[lang === 'es' ? 'es' : 'en']?.intro;

  // Recommended level first (best quality); maximum only if the file is still above the target.
  const processFile = async (file, onProgress) => {
    let best = await compressOnce(file, 'recommended', (p) => onProgress(Math.round(p * 0.5)));
    if (best.size > target) {
      const extreme = await compressOnce(file, 'extreme', (p) => onProgress(50 + Math.round(p * 0.5)));
      if (extreme.size < best.size) best = extreme;
    }
    onProgress(100);
    const before = formatSize(file.size);
    const after = formatSize(best.size);
    const limit = formatSize(target);
    const note = best.size <= target
      ? L(`✓ ${file.name}: ${before} → ${after} (under ${limit})`, `✓ ${file.name}: ${before} → ${after} (menos de ${limit})`)
      : L(
        `⚠ ${file.name}: ${before} → ${after}. This is the smallest we could reach, still above ${limit}. Split the PDF and keep only the pages you need.`,
        `⚠ ${file.name}: ${before} → ${after}. Es lo mínimo que se pudo conseguir y sigue por encima de ${limit}. Divide el PDF y quédate solo con las páginas necesarias.`,
      );
    return { blob: best, filename: file.name.replace(/\.pdf$/i, '') + '-compressed.pdf', note };
  };

  return (
    <>
      <SEOHead id={id} />
      <h1 className="text-xl sm:text-2xl font-bold text-foreground text-center mt-6 mb-2 tracking-tight px-4">
        {copy.h1}
      </h1>
      {intro && (
        <p className="max-w-2xl mx-auto px-4 text-center text-sm text-muted-foreground mb-2">{intro}</p>
      )}
      <BatchToolWrapper
        accept=".pdf"
        processFile={processFile}
        zipName="compressed-pdfs.zip"
        singleOutputName="compressed.pdf"
      />
      <CompressSizeLinks current={id} />
      <ToolSEOContent toolKey={id} />
    </>
  );
}
