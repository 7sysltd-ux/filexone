import SEOHead from '@/components/SEOHead';
import React, { useEffect, useState } from 'react';
import { useI18n, useL } from '@/lib/i18n';
import Link from '@/components/LocalizedLink';
import { Button } from '@/components/ui/button';
import { Check, ShieldCheck, Star } from 'lucide-react';
import { m } from 'framer-motion';
import { useAuth } from '@/lib/AuthContext';
import { redirectToStripeCheckout, checkoutReturnUrl, planAvailable, DEFAULT_PLAN, PLAN_PRICES, ANNUAL_SAVING } from '@/lib/stripe';

export default function Pricing() {
  const L = useL();
  const { t } = useI18n();
  const { isAuthenticated, openSignIn } = useAuth();
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('canceled') === '1') setNotice('canceled');
  }, []);

  const [billing, setBilling] = useState(DEFAULT_PLAN);
  const showAnnual = planAvailable('annual');
  const showPass = planAvailable('pass');

  const handleCheckout = async (plan) => {
    if (isAuthenticated) {
      await redirectToStripeCheckout(plan);
    } else {
      openSignIn(checkoutReturnUrl(plan));
    }
  };

  const proFeatures = [t('proFeature1'), t('proFeature2'), t('proFeature3'), t('proFeature4'), t('proFeature5')];
  const plans = [
    {
      id: 'free',
      name: t('free'),
      price: '$0',
      period: '',
      features: [t('freeFeature1'), t('freeFeature2'), t('freeFeature3'), t('freeFeature4')],
    },
    {
      id: 'pro',
      name: t('pro'),
      price: billing === 'annual' ? `$${PLAN_PRICES.annual.amount}` : `$${PLAN_PRICES.monthly.amount}`,
      period: billing === 'annual' ? L('/year', '/año') : t('perMonth'),
      subline: billing === 'annual'
        ? L(`Just $${PLAN_PRICES.annual.perMonth.toFixed(2)}/month, billed yearly`, `Solo $${PLAN_PRICES.annual.perMonth.toFixed(2).replace('.', ',')}/mes, facturado al año`)
        : L('3-day free trial, then billed monthly', 'Prueba gratis de 3 días; después, pago mensual'),
      features: proFeatures,
      highlight: true,
    },
    showPass && {
      id: 'pass',
      name: L('7-Day Pass', 'Pase de 7 días'),
      price: `$${PLAN_PRICES.pass.amount}`,
      period: L('one-time', 'pago único'),
      subline: L('For a one-off job. No subscription.', 'Para un trabajo puntual. Sin suscripción.'),
      features: [
        L('7 days of unlimited Pro', '7 días de Pro ilimitado'),
        t('proFeature2'),
        L('20 files at once', '20 archivos a la vez'),
        L('Never renews — nothing to cancel', 'No se renueva: no hay nada que cancelar'),
      ],
    },
  ].filter(Boolean);

  const testimonials = [
    {
      quote: L("I was paying $12/month to Smallpdf for 2 years. Switched to FileXone, same quality, saved $120 a year.", "Pagué $12/mes a Smallpdf durante 2 años. Me cambié a FileXone: misma calidad y $120 menos al año."),
      name: "Mike T.",
      role: L("Freelance Designer, Austin TX", "Diseñador freelance, Austin TX")
    },
    {
      quote: L("Found out iLovePDF was putting their name in my PDF metadata. Sent a contract to a client and they noticed. Never again.", "Descubrí que iLovePDF ponía su nombre en los metadatos de mis PDF. Envié un contrato a un cliente y se dio cuenta. Nunca más."),
      name: "Sarah K.",
      role: L("Independent Consultant, New York", "Consultora independiente, Nueva York")
    },
    {
      quote: L("Adobe was overkill for what I needed. FileXone does everything I need for a third of the price.", "Adobe era demasiado para lo que necesitaba. FileXone hace todo lo que necesito por un tercio del precio."),
      name: "James R.",
      role: L("Small Business Owner, Chicago", "Dueño de pequeño negocio, Chicago")
    },
  ];

  return (
    <>
    <SEOHead id="pricing" />
    <div className="max-w-5xl mx-auto px-4 py-12">

      {/* Header */}
      <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground text-center mb-2 tracking-tight">
        {t('pricing')}
      </h1>
      <p className="text-muted-foreground text-center mb-4">{t('tagline')}</p>

      {/* Savings callout */}
      <div className="flex items-center justify-center mb-10">
        <span className="bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full">
          {L('💰 Save $60/year vs Smallpdf · Save $192/year vs Adobe', '💰 Ahorra $60/año frente a Smallpdf · Ahorra $192/año frente a Adobe')}
        </span>
      </div>

      {notice === 'canceled' && (
        <div className="mb-8 p-4 rounded-xl bg-muted border border-border text-center">
          <p className="text-sm text-muted-foreground">{L('Payment was canceled. You can upgrade anytime.', 'El pago se canceló. Puedes pasarte a Pro cuando quieras.')}</p>
        </div>
      )}

      {/* Plans */}
      <div className={`grid gap-6 mx-auto mb-10 ${plans.length === 3 ? 'md:grid-cols-3 max-w-5xl' : 'sm:grid-cols-2 max-w-2xl'}`}>
        {plans.map((plan, i) => (
          <m.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl p-6 border-2 transition-all ${
              plan.highlight
                ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                : 'border-border bg-card'
            }`}
          >
            <h2 className="text-lg font-bold text-foreground mb-1">{plan.name}</h2>
            {plan.id === 'pro' && showAnnual && (
              <div className="grid grid-cols-2 gap-1 p-1 mb-4 rounded-xl bg-muted text-sm font-semibold" role="group" aria-label={L('Billing period', 'Periodo de facturación')}>
                {['monthly', 'annual'].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBilling(b)}
                    aria-pressed={billing === b}
                    className={`rounded-lg py-1.5 transition-colors ${billing === b ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    {b === 'monthly' ? L('Monthly', 'Mensual') : (
                      <>
                        {L('Yearly', 'Anual')}{' '}
                        <span className="text-primary">−{ANNUAL_SAVING}%</span>
                      </>
                    )}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold font-mono text-foreground">{plan.price}</span>
              {plan.period && <span className="text-muted-foreground text-sm">{plan.period}</span>}
            </div>
            <p className="text-xs text-muted-foreground mt-1 mb-6 min-h-[1rem]">{plan.subline}</p>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {plan.id === 'pro' && billing === 'annual' ? (
              <Button
                onClick={() => handleCheckout('annual')}
                className="w-full rounded-xl h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                {L(`Get Pro Yearly — Save ${ANNUAL_SAVING}%`, `Hazte Pro anual: ahorra un ${ANNUAL_SAVING}%`)}
              </Button>
            ) : plan.id === 'pro' ? (
              <div className="flex flex-col gap-2">
                <Button
                  onClick={() => handleCheckout('monthly')}
                  className="w-full rounded-xl h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  {L('Start 3-Day Free Trial', 'Empieza la prueba gratis de 3 días')}
                </Button>
                <Button
                  onClick={() => handleCheckout('monthly')}
                  variant="outline"
                  className="w-full rounded-xl h-11 border-primary text-primary hover:bg-primary/5 font-semibold"
                >
                  {L('Get Pro Now — No Trial', 'Hazte Pro ya, sin prueba')}
                </Button>
              </div>
            ) : plan.id === 'pass' ? (
              <Button
                onClick={() => handleCheckout('pass')}
                variant="outline"
                className="w-full rounded-xl h-11 border-primary text-primary hover:bg-primary/5 font-semibold"
              >
                {L('Get the 7-Day Pass', 'Comprar el pase de 7 días')}
              </Button>
            ) : (
              <Link to="/compress-pdf" className="block w-full">
                <Button className="w-full rounded-xl h-11 bg-secondary hover:bg-secondary/80 text-secondary-foreground text-sm font-semibold">
                  {L('Start Free', 'Empieza gratis')}
                </Button>
              </Link>
            )}
          </m.div>
        ))}
      </div>

      {/* 7-day guarantee */}
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-start gap-4 bg-primary/5 border border-primary/20 rounded-2xl p-5 mb-10 max-w-2xl mx-auto"
      >
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground mb-1">{L('7-Day Money-Back Guarantee', 'Garantía de devolución de 7 días')}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {L("Not happy with FileXone Pro? Email us within 7 days of your purchase and we'll refund you in full. No questions asked, no hoops to jump through. We're confident you'll love it — but if you don't, you pay nothing.", '¿No te convence FileXone Pro? Escríbenos en los 7 días siguientes a tu compra y te devolvemos todo el dinero. Sin preguntas ni complicaciones. Estamos seguros de que te va a encantar, pero si no es así, no pagas nada.')}
          </p>
        </div>
      </m.div>

      {/* Why cheaper */}
      <div className="bg-muted/40 border border-border rounded-2xl p-5 mb-10 max-w-2xl mx-auto">
        <p className="text-sm font-bold text-foreground mb-2">{L('Why is FileXone cheaper than Smallpdf?', '¿Por qué FileXone es más barato que Smallpdf?')}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {L('Smallpdf raised millions in VC funding and has a large team with high overhead. FileXone is independently built and operated — no investors, no bloat, no massive marketing budget. We pass those savings directly to you. Same quality tools, honest pricing.', 'Smallpdf ha recaudado millones de inversores y tiene un equipo grande con muchos gastos. FileXone es un proyecto independiente: sin inversores, sin estructura inflada y sin enormes presupuestos de marketing. Ese ahorro te lo trasladamos a ti. Herramientas de la misma calidad, a un precio honesto.')}
        </p>
      </div>

      {/* Testimonials */}
      <div className="max-w-2xl mx-auto mb-8">
        <h3 className="text-lg font-bold text-foreground text-center mb-6">{L('What people say after switching', 'Lo que dice la gente después de cambiarse')}</h3>
        <div className="space-y-4">
          {testimonials.map((t, i) => (
            <m.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-background border border-border rounded-xl p-4"
            >
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-sm text-foreground italic mb-2">"{t.quote}"</p>
              <p className="text-xs text-muted-foreground font-semibold">{t.name} — {t.role}</p>
            </m.div>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4">{t('pricingNote')}</p>
    </div>
    </>
  );
}