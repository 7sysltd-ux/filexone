import React from 'react';
import { useL } from '@/lib/i18n';
import { planAvailable, PLAN_PRICES, ANNUAL_SAVING } from '@/lib/stripe';

// Radio list of the paid plans that are on sale. Hidden when only monthly exists.
export default function PlanPicker({ value, onChange }) {
  const L = useL();
  const options = [
    planAvailable('annual') && {
      id: 'annual',
      label: L('Yearly', 'Anual'),
      price: `$${PLAN_PRICES.annual.amount}${L('/year', '/año')}`,
      note: L(`$${PLAN_PRICES.annual.perMonth.toFixed(2)}/mo · save ${ANNUAL_SAVING}%`, `$${PLAN_PRICES.annual.perMonth.toFixed(2).replace('.', ',')}/mes · ahorra un ${ANNUAL_SAVING}%`),
      badge: L('Best value', 'Mejor precio'),
    },
    {
      id: 'monthly',
      label: L('Monthly', 'Mensual'),
      price: `$${PLAN_PRICES.monthly.amount}${L('/month', '/mes')}`,
      note: L('3-day free trial · cancel anytime', 'Prueba gratis de 3 días · cancela cuando quieras'),
    },
    planAvailable('pass') && {
      id: 'pass',
      label: L('7-day pass', 'Pase de 7 días'),
      price: `$${PLAN_PRICES.pass.amount}`,
      note: L('One-time payment · never renews', 'Pago único · no se renueva'),
    },
  ].filter(Boolean);

  if (options.length < 2) return null;

  return (
    <div className="space-y-2" role="radiogroup" aria-label={L('Choose a plan', 'Elige un plan')}>
      {options.map((o) => {
        const selected = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.id)}
            className={`w-full flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors ${
              selected ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
            }`}
          >
            <span className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${selected ? 'border-primary bg-primary shadow-[inset_0_0_0_2px_hsl(var(--background))]' : 'border-muted-foreground/40'}`} />
            <span className="flex-1 min-w-0">
              <span className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{o.label}</span>
                {o.badge && <span className="text-[10px] font-bold uppercase tracking-wide text-primary bg-primary/10 rounded-full px-2 py-0.5">{o.badge}</span>}
              </span>
              <span className="block text-xs text-muted-foreground">{o.note}</span>
            </span>
            <span className="text-sm font-bold font-mono text-foreground whitespace-nowrap">{o.price}</span>
          </button>
        );
      })}
    </div>
  );
}
