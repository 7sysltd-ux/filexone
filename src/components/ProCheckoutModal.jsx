import React, { useState } from 'react';
import { useL } from '@/lib/i18n';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { redirectToStripeCheckout } from '@/lib/stripe';

export default function ProCheckoutModal({ open, onClose }) {
  const L = useL();
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, openSignIn } = useAuth();

  const handleContinue = async () => {
    if (isAuthenticated) {
      setLoading(true);
      onClose(false);
      await redirectToStripeCheckout();
    } else {
      onClose(false);
      openSignIn(`${window.location.origin}/checkout?type=direct`);
    }
  };

  const handleSkip = async () => {
    setLoading(true);
    onClose(false);
    await redirectToStripeCheckout();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm rounded-2xl p-0 overflow-hidden border-0 shadow-2xl">
        <button
          onClick={() => onClose(false)}
          className="absolute top-4 right-4 z-10 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-foreground text-center mb-6">
            {L('Upgrade to Pro', 'Pásate a Pro')}
          </h2>

          <div className="bg-primary/5 border border-primary/20 rounded-xl px-4 py-3 text-center mb-6">
            <span className="text-2xl font-bold text-primary">$7</span>
            <span className="text-muted-foreground text-sm">{L('/month', '/mes')}</span>
            <p className="text-xs text-muted-foreground mt-1">{L('Unlimited uses · All tools · 20 files at once', 'Usos ilimitados · Todas las herramientas · 20 archivos a la vez')}</p>
          </div>

          <Button
            onClick={handleContinue}
            disabled={loading}
            className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base mb-3"
          >
            {isAuthenticated ? L('Go to checkout', 'Ir al pago') : L('Sign in & upgrade', 'Inicia sesión y hazte Pro')}
          </Button>

          <button
            onClick={handleSkip}
            className="w-full text-center text-xs text-muted-foreground hover:text-foreground mt-1 transition-colors"
          >
            {L('Skip and pay directly →', 'Saltar y pagar directamente →')}
          </button>

          <p className="text-xs text-muted-foreground text-center mt-4 leading-relaxed">
            {L('By continuing, you agree to the', 'Al continuar, aceptas los')}{' '}
            <a href="/terms" className="underline">{L('Terms of Service', 'Términos del servicio')}</a>,{' '}
            {L('', 'la')} <a href="/privacy-policy" className="underline">{L('Privacy Policy', 'Política de privacidad')}</a> {L('and', 'y la')}{' '}
            <a href="/cookie-policy" className="underline">{L('Cookie Policy', 'Política de cookies')}</a>.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
