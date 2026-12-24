import React, { useState } from 'react';
import { useI18n, useL } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Zap, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { redirectToStripeCheckout, checkoutReturnUrl, planAvailable, DEFAULT_PLAN, PLAN_PRICES } from '@/lib/stripe';
import PlanPicker from './PlanPicker';

export default function UpgradeModal({ open, onClose }) {
  const { t } = useI18n();
  const L = useL();
  const { isAuthenticated, openSignIn } = useAuth();
  const [plan, setPlan] = useState(DEFAULT_PLAN);
  const hasChoice = planAvailable('annual') || planAvailable('pass');

  const handleUpgrade = async () => {
    onClose(false);
    if (isAuthenticated) {
      await redirectToStripeCheckout(plan);
    } else {
      openSignIn(checkoutReturnUrl(plan));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-2">
            <Zap className="w-6 h-6 text-primary" />
          </div>
          <DialogTitle className="text-center text-lg">{t('upgradeTitle')}</DialogTitle>
          <DialogDescription className="text-center text-sm">
            {t('upgradeBody')}
          </DialogDescription>
        </DialogHeader>

        {/* Precio */}
        {hasChoice ? (
          <div className="my-2">
            <PlanPicker value={plan} onChange={setPlan} />
            <p className="text-xs text-muted-foreground text-center mt-2">{L('Unlimited uses · All tools · 20 files at once', 'Usos ilimitados · Todas las herramientas · 20 archivos a la vez')}</p>
          </div>
        ) : (
        <div className="bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 text-center my-2">
          <span className="text-2xl font-bold text-primary">$7</span>
          <span className="text-muted-foreground text-sm">{L('/month', '/mes')}</span>
          <p className="text-xs text-muted-foreground mt-1">{L('Unlimited uses · All tools · 20 files at once', 'Usos ilimitados · Todas las herramientas · 20 archivos a la vez')}</p>
        </div>
        )}

        {/* Pasos si no está logueado */}
        {!isAuthenticated && (
          <div className="bg-muted/40 rounded-xl px-4 py-3 space-y-2">
            <p className="font-semibold text-foreground text-sm">{L('2 quick steps:', '2 pasos rápidos:')}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center flex-shrink-0">1</span>
              <span>{L('Sign in or create a free account with Google, Apple or email', 'Inicia sesión o crea una cuenta gratis con Google, Apple o email')}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center flex-shrink-0">2</span>
              <span>{L('Enter your payment details — done!', 'Introduce tus datos de pago y listo.')}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 mt-2">
          <Button
            onClick={handleUpgrade}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl h-11 font-semibold"
          >
            {!isAuthenticated ? L('Continue to Pro →', 'Continuar a Pro →')
              : plan === 'annual' ? L(`Go Pro — $${PLAN_PRICES.annual.amount}/year`, `Hazte Pro — $${PLAN_PRICES.annual.amount}/año`)
              : plan === 'pass' ? L(`Get 7 days — $${PLAN_PRICES.pass.amount}`, `Compra 7 días — $${PLAN_PRICES.pass.amount}`)
              : L('Go Pro — $7/month', 'Hazte Pro — $7/mes')}
          </Button>
          <Button
            variant="ghost"
            onClick={() => onClose(false)}
            className="text-muted-foreground text-sm"
          >
            {t('maybeLater')}
          </Button>
        </div>

        {/* Garantía */}
        <div className="flex items-center gap-2 justify-center mt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <p className="text-xs text-muted-foreground text-center">
            {L('7-day money-back guarantee. Not happy? Full refund, no questions.', 'Garantía de devolución de 7 días. ¿No te convence? Te devolvemos todo, sin preguntas.')}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}