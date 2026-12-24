import { useState, useEffect } from 'react';
import { CheckCircle, ChevronDown } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { TOOL_DATA, BENEFITS, UI_TEXT } from '@/lib/seoContent';

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/30 transition-colors"
      >
        <span className="font-semibold text-sm text-foreground pr-4">{q}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-4 pb-3">
          <p className="text-sm text-muted-foreground">{a}</p>
        </div>
      )}
    </div>
  );
}

function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return mobile;
}

export default function ToolSEOContent({ toolKey }) {
  const { lang } = useI18n();
  const mobile = useIsMobile();
  const l = lang === 'es' ? 'es' : 'en';
  const data = TOOL_DATA[toolKey]?.[l];
  const ui = UI_TEXT[l];
  const benefits = BENEFITS[l];

  if (!data) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 mt-12 pb-12">
      {/* Row 1: Two columns side by side */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: mobile ? '1fr' : '1fr 1fr',
        gap: '2rem',
        margin: '3rem 0',
        padding: '2rem',
        border: '1px solid #e5e7eb',
        borderRadius: '16px',
        background: '#fafafa',
      }}>
        {/* How to — LEFT */}
        <div style={mobile ? {} : { borderRight: '1px solid #e5e7eb', paddingRight: '2rem' }}>
          <h2 className="text-base font-bold text-foreground mb-5">{data.howTitle}</h2>
          <ol className="space-y-4">
            {data.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-sm text-foreground">{step.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Why FileXone — RIGHT */}
        <div style={mobile ? {} : { paddingLeft: '1rem' }}>
          <h2 className="text-base font-bold text-foreground mb-5">{ui.whyTitle}</h2>
          <ul className="space-y-3">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row 2: FAQ full width */}
      <section>
        <h2 className="text-base font-bold text-foreground mb-4">{ui.faqTitle}</h2>
        <div className="space-y-2">
          {data.faqs.map((faq, i) => (
            <FaqItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>
    </div>
  );
}