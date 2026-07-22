import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Loader2, Mail } from 'lucide-react';
import { AuthSplitLayout } from '@/features/auth/components/AuthSplitLayout';
import { PasswordStrengthBar } from '@/features/auth/components/PasswordStrengthBar';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type ForgotStep = 1 | 2 | 3 | 4;

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<ForgotStep>(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep(2);
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword || password.length < 6) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep(4);
  };

  return (
    <AuthSplitLayout>
      <div className="w-full max-w-[400px]">
        <Link
          to={PUBLIC_ROUTES.login}
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à la connexion
        </Link>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <h1 className="font-display text-3xl font-bold text-primary">
                Mot de passe oublié
              </h1>
              <p className="mt-2 text-sm text-secondary">
                Entrez votre email pour recevoir un lien de réinitialisation
              </p>
              <form onSubmit={handleSendLink} className="mt-8 space-y-4">
                <div>
                  <Label htmlFor="forgot-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                    <Input
                      id="forgot-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Envoyer le lien'}
                </Button>
              </form>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="s2"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-600/15 text-4xl"
              >
                ✉️
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-primary">Email envoyé</h2>
              <p className="mt-3 text-secondary">
                Un lien a été envoyé à <strong className="text-primary">{email}</strong>
              </p>
              <p className="mt-2 text-sm text-muted">
                (Mode démo : passez à l&apos;étape suivante pour définir un nouveau mot de passe)
              </p>
              <Button className="mt-8 w-full" onClick={() => setStep(3)}>
                Définir un nouveau mot de passe →
              </Button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="s3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-display text-2xl font-bold text-primary">
                Nouveau mot de passe
              </h2>
              <form onSubmit={handleReset} className="mt-8 space-y-4">
                <div>
                  <Label>Nouveau mot de passe</Label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <PasswordStrengthBar password={password} />
                </div>
                <div>
                  <Label>Confirmer</Label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Enregistrer'}
                </Button>
              </form>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="s4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/15 text-3xl text-emerald-600">
                ✓
              </div>
              <h2 className="font-display text-2xl font-bold text-primary">
                Mot de passe mis à jour
              </h2>
              <Button className="mt-8 w-full" asChild>
                <Link to={PUBLIC_ROUTES.login}>Se connecter</Link>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AuthSplitLayout>
  );
}
