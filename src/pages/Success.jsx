import React, { useEffect, useState } from 'react';
import { useL } from '@/lib/i18n';
import Link from '@/components/LocalizedLink';
import { m } from 'framer-motion';
import { CheckCircle2, Zap, Monitor, Smartphone, Loader2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/lib/AuthContext';
import { hasActivePro } from '@/lib/stripe';

export default function Success() {
  const L = useL();
  const { user, isLoadingAuth, refreshProfile, openSignIn } = useAuth();
  // checking → active | pending (webhook not received yet) | guest (not signed in)
  const [status, setStatus] = useState('checking');
  const [proUntil, setProUntil] = useState(null);

  // Pro is granted by the Stripe webhook on the server. Here we only wait for it.
  useEffect(() => {
    if (isLoadingAuth) return;
    if (!user) { setStatus('guest'); return; }
    let cancelled = false;
    (async () => {
      for (let i = 0; i < 20 && !cancelled; i++) {
        const { data } = await supabase.from('profiles').select('is_pro, pro_until').eq('id', user.id).single();
        if (hasActivePro(data)) {
          setProUntil(data.pro_until);
          await refreshProfile?.();
          if (!cancelled) setStatus('active');
          return;
        }
        await new Promise((r) => setTimeout(r, 3000));
      }
      if (!cancelled) setStatus('pending');
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingAuth, user?.id]);

  const active = status === 'active';
  const Icon = active ? CheckCircle2 : status === 'checking' ? Loader2 : Clock;

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-12">
      <m.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        {/* Check animado */}
        <m.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6"
        >
          <Icon className={`w-12 h-12 text-primary ${status === 'checking' ? 'animate-spin' : ''}`} />
        </m.div>

        <h1 className="text-3xl font-extrabold text-foreground mb-2">
          {active && L("You're now Pro! 🎉", '¡Ya eres Pro! 🎉')}
          {status === 'checking' && L('Activating your Pro account…', 'Activando tu cuenta Pro…')}
          {status === 'pending' && L('Payment received — activation in progress', 'Pago recibido: activación en curso')}
          {status === 'guest' && L('Thanks for your purchase!', '¡Gracias por tu compra!')}
        </h1>

        {user?.email && (
          <p className="text-muted-foreground text-sm mb-1">
            {L('Logged in as', 'Sesión iniciada como')} <span className="font-semibold text-foreground">{user.email}</span>
          </p>
        )}

        <p className="text-muted-foreground text-base mb-8">
          {active && !proUntil && L('Unlimited access is active on all your devices.', 'El acceso ilimitado está activo en todos tus dispositivos.')}
          {active && proUntil && L(`Unlimited access is active on all your devices until ${new Date(proUntil).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}. Your pass will not renew.`, `El acceso ilimitado está activo en todos tus dispositivos hasta el ${new Date(proUntil).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}. Tu pase no se renueva.`)}
          {status === 'checking' && L('We are confirming your payment with Stripe. This usually takes a few seconds.', 'Estamos confirmando tu pago con Stripe. Suele tardar unos segundos.')}
          {status === 'pending' && L('Stripe has not confirmed the payment yet. Refresh this page in a minute; if Pro is still not active, email us and we will fix it right away.', 'Stripe aún no ha confirmado el pago. Recarga esta página en un minuto; si Pro sigue sin activarse, escríbenos y lo solucionamos enseguida.')}
          {status === 'guest' && L('Sign in with the email you used to pay and Pro will be active on your account.', 'Inicia sesión con el correo que usaste al pagar y tu cuenta tendrá Pro activado.')}
        </p>

        {status === 'guest' && (
          <Button onClick={() => openSignIn?.(window.location.href)} className="w-full h-12 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground mb-4">
            {L('Sign In', 'Iniciar sesión')}
          </Button>
        )}

        {/* CTA principal */}
        <Link to="/">
          <Button className="w-full h-13 text-base font-bold rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 py-4 mb-6">
            <Zap className="w-5 h-5 mr-2" />
            {L('Start using FileXone Pro →', 'Empieza a usar FileXone Pro →')}
          </Button>
        </Link>

        {/* Info dispositivos */}
        <div className="bg-muted/40 border border-border rounded-2xl p-4 text-left mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Monitor className="w-4 h-4 text-muted-foreground" />
            <Smartphone className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground">{L('Access from any device', 'Accede desde cualquier dispositivo')}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {L('Go to', 'Entra en')} <span className="font-semibold text-foreground">filexone.com</span> {L('on any device and click', 'desde cualquier dispositivo y pulsa')} <span className="font-semibold text-foreground">{L('Sign In', 'Iniciar sesión')}</span> {L('with the same account you just used. Your Pro access will be there instantly.', 'con la misma cuenta que acabas de usar. Tu acceso Pro estará ahí al instante.')}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <a href="mailto:support@filexone.com" className="hover:text-foreground transition-colors">
            support@filexone.com
          </a>
        </div>
      </m.div>
    </div>
  );
}