import React from 'react';
import SEOHead from '@/components/SEOHead';
import ToolSEOContent from '@/components/tools/ToolSEOContent';
import ToolPageWrapper from '@/components/tools/ToolPageWrapper';
import { runIlovepdf } from '@/lib/ilovepdf';

export default function WordToPdf() {
  const handleProcess = async (files, options, onProgress) => {
    return await runIlovepdf('officepdf', files[0], {}, onProgress);
  };

  return (
    <>
      <SEOHead id="wordToPdf" />
      <ToolPageWrapper
        headlineKey="wordToPdfHeadline"
        accept=".docx,.doc,.pptx,.xlsx"
        promptKey="uploadPromptAny"
        onProcess={handleProcess}
        outputFileName="converted.pdf"
      />
      <ToolSEOContent toolKey="wordToPdf" />
    </>
  );
}