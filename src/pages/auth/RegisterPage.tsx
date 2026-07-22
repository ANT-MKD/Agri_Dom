import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { AuthSplitLayout } from '@/features/auth/components/AuthSplitLayout';
import { RegisterProgress } from '@/features/auth/components/RegisterProgress';
import { RoleCard } from '@/features/auth/components/RoleCard';
import { PasswordStrengthBar } from '@/features/auth/components/PasswordStrengthBar';
import { OtpInput } from '@/features/auth/components/OtpInput';
import { FileUploadZone } from '@/features/auth/components/FileUploadZone';
import {
  ADMIN_ACCESS_CODE,
  CITIES,
  CUISINE_TYPES,
  DELIVERY_ZONES,
  PRODUCT_TYPE_OPTIONS,
  ROLE_OPTIONS,
  VEHICLE_TYPES,
} from '@/features/auth/constants';
import { maskPhone } from '@/features/auth/utils';
import { useAuth } from '@/app/providers/useAuth';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { INITIAL_REGISTER_FORM, type RegisterFormData } from '@/types/auth';
import type { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils';

function getDisplayName(form: RegisterFormData): string {
  if (form.role === 'restaurant' && form.restaurantName) return form.restaurantName;
  return `${form.firstName} ${form.lastName}`.trim();
}

const VALID_ROLES: UserRole[] = ['farmer', 'restaurant', 'driver', 'admin'];

export default function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<RegisterFormData>(() => {
    const roleParam = searchParams.get('role');
    const role =
      roleParam && VALID_ROLES.includes(roleParam as UserRole)
        ? (roleParam as UserRole)
        : INITIAL_REGISTER_FORM.role;
    return { ...INITIAL_REGISTER_FORM, role };
  });
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [countdown, setCountdown] = useState(59);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (step !== 4 || countdown <= 0) return;
    const t = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [step, countdown]);

  const update = (patch: Partial<RegisterFormData>) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrors({});
  };

  const toggleProductType = (type: string) => {
    setForm((f) => ({
      ...f,
      productTypes: f.productTypes.includes(type)
        ? f.productTypes.filter((t) => t !== type)
        : [...f.productTypes, type],
    }));
  };

  const toggleZone = (zone: string) => {
    setForm((f) => ({
      ...f,
      deliveryZones: f.deliveryZones.includes(zone)
        ? f.deliveryZones.filter((z) => z !== zone)
        : [...f.deliveryZones, zone],
    }));
  };

  const validateStep = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 1) {
      if (!form.role) e.role = 'Sélectionnez un profil';
      if (form.role === 'admin' && form.adminCode !== ADMIN_ACCESS_CODE) {
        e.adminCode = 'Code d\'accès administrateur invalide';
      }
    }
    if (step === 2) {
      if (!form.firstName.trim()) e.firstName = 'Requis';
      if (!form.lastName.trim()) e.lastName = 'Requis';
      if (!form.email.includes('@')) e.email = 'Email invalide';
      if (!form.phone.trim()) e.phone = 'Requis';
      if (form.password.length < 6) e.password = 'Minimum 6 caractères';
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Les mots de passe ne correspondent pas';
    }
    if (step === 3) {
      if (form.role === 'farmer' && !form.farmName.trim()) e.farmName = 'Requis';
      if (form.role === 'restaurant' && !form.restaurantName.trim()) e.restaurantName = 'Requis';
      if (form.role === 'driver' && !form.licenseNumber.trim()) e.licenseNumber = 'Requis';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(4, s + 1));
  };

  const handleVerifyOtp = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      setErrors({ otp: 'Entrez les 6 chiffres' });
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);

    if (!form.role) return;

    const role = form.role as UserRole;
    try {
      register({
        email: form.email.trim().toLowerCase(),
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone.startsWith('+') ? form.phone : `+221${form.phone.replace(/\D/g, '')}`,
        city: form.city,
        role,
        displayName: getDisplayName(form),
        adminCode: form.adminCode,
      });
    } catch (e) {
      setErrors({ otp: e instanceof Error ? e.message : 'Inscription refusée' });
      return;
    }

    sessionStorage.setItem(
      'diambar-onboarding',
      JSON.stringify({ role, displayName: getDisplayName(form), firstName: form.firstName }),
    );
    navigate(PUBLIC_ROUTES.onboarding);
  };

  return (
    <AuthSplitLayout>
      <div className="w-full max-w-2xl">
        <RegisterProgress currentStep={step} />

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h1 className="font-display text-3xl font-bold text-primary">
                Bienvenue sur Diambar Agro
              </h1>
              <p className="mt-2 text-secondary">Quel est votre profil ?</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {ROLE_OPTIONS.map((opt) => (
                  <RoleCard
                    key={opt.id}
                    option={opt}
                    selected={form.role === opt.id}
                    onSelect={() => update({ role: opt.id })}
                  />
                ))}
              </div>

              {form.role === 'admin' && (
                <div className="mt-6">
                  <Label htmlFor="adminCode">Code d&apos;accès administrateur</Label>
                  <Input
                    id="adminCode"
                    type="password"
                    value={form.adminCode}
                    onChange={(e) => update({ adminCode: e.target.value })}
                    placeholder="Code secret"
                    error={!!errors.adminCode}
                  />
                  {errors.adminCode && (
                    <p className="mt-1 text-sm text-red-500">{errors.adminCode}</p>
                  )}
                </div>
              )}

              {errors.role && <p className="mt-2 text-sm text-red-500">{errors.role}</p>}

              <Button
                className="mt-8 w-full sm:w-auto"
                disabled={!form.role}
                onClick={nextStep}
              >
                Continuer →
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-display text-2xl font-bold text-primary">
                Informations personnelles
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    value={form.firstName}
                    onChange={(e) => update({ firstName: e.target.value })}
                    error={!!errors.firstName}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    value={form.lastName}
                    onChange={(e) => update({ lastName: e.target.value })}
                    error={!!errors.lastName}
                  />
                </div>
              </div>

              <div className="mt-4">
                <Label htmlFor="reg-email">Email</Label>
                <Input
                  id="reg-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update({ email: e.target.value })}
                  error={!!errors.email}
                />
              </div>

              <div className="mt-4">
                <Label htmlFor="phone">Téléphone</Label>
                <div className="flex gap-2">
                  <span className="flex h-11 items-center rounded-[10px] border border-[var(--border-default)] bg-surface px-3 text-sm text-muted">
                    🇸🇳 +221
                  </span>
                  <Input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => update({ phone: e.target.value })}
                    placeholder="77 123 45 67"
                    className="flex-1"
                    error={!!errors.phone}
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="reg-password">Mot de passe</Label>
                  <Input
                    id="reg-password"
                    type="password"
                    value={form.password}
                    onChange={(e) => update({ password: e.target.value })}
                    error={!!errors.password}
                  />
                  <PasswordStrengthBar password={form.password} />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Confirmer</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={(e) => update({ confirmPassword: e.target.value })}
                    error={!!errors.confirmPassword}
                  />
                </div>
              </div>

              <div className="mt-4">
                <Label htmlFor="city">Ville</Label>
                <Select
                  id="city"
                  value={form.city}
                  onChange={(e) => update({ city: e.target.value })}
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="mt-8 flex gap-3">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  Retour
                </Button>
                <Button onClick={nextStep}>Continuer →</Button>
              </div>
            </motion.div>
          )}

          {step === 3 && form.role && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="font-display text-2xl font-bold text-primary">
                Informations {form.role === 'farmer' ? 'exploitation' : form.role === 'restaurant' ? 'restaurant' : 'livreur'}
              </h2>

              {form.role === 'farmer' && (
                <div className="mt-6 space-y-4">
                  <div>
                    <Label>Nom de l&apos;exploitation</Label>
                    <Input
                      value={form.farmName}
                      onChange={(e) => update({ farmName: e.target.value })}
                      error={!!errors.farmName}
                    />
                  </div>
                  <div>
                    <Label>Localisation (quartier/village)</Label>
                    <Input
                      value={form.farmLocation}
                      onChange={(e) => update({ farmLocation: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Superficie (hectares)</Label>
                    <Input
                      type="number"
                      value={form.farmSize}
                      onChange={(e) => update({ farmSize: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Types de produits</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PRODUCT_TYPE_OPTIONS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => toggleProductType(t)}
                          className={cn(
                            'rounded-full border px-3 py-1 text-sm transition-colors',
                            form.productTypes.includes(t)
                              ? 'border-emerald-600 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
                              : 'border-default bg-surface text-secondary',
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <FileUploadZone
                    label="Photo de la ferme"
                    file={null}
                    onFileChange={() => {}}
                  />
                </div>
              )}

              {form.role === 'restaurant' && (
                <div className="mt-6 space-y-4">
                  <div>
                    <Label>Nom du restaurant</Label>
                    <Input
                      value={form.restaurantName}
                      onChange={(e) => update({ restaurantName: e.target.value })}
                      error={!!errors.restaurantName}
                    />
                  </div>
                  <div>
                    <Label>Type de cuisine</Label>
                    <Select
                      value={form.cuisineType}
                      onChange={(e) => update({ cuisineType: e.target.value })}
                    >
                      {CUISINE_TYPES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label>Adresse complète</Label>
                    <Input
                      value={form.restaurantAddress}
                      onChange={(e) => update({ restaurantAddress: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Téléphone professionnel</Label>
                    <Input
                      value={form.restaurantPhone}
                      onChange={(e) => update({ restaurantPhone: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>NINEA (optionnel)</Label>
                    <Input
                      value={form.ninea}
                      onChange={(e) => update({ ninea: e.target.value })}
                    />
                  </div>
                  <FileUploadZone label="Logo du restaurant" file={null} onFileChange={() => {}} />
                </div>
              )}

              {form.role === 'driver' && (
                <div className="mt-6 space-y-4">
                  <div>
                    <Label>Type de véhicule</Label>
                    <Select
                      value={form.vehicleType}
                      onChange={(e) => update({ vehicleType: e.target.value })}
                    >
                      {VEHICLE_TYPES.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label>Numéro de permis</Label>
                    <Input
                      value={form.licenseNumber}
                      onChange={(e) => update({ licenseNumber: e.target.value })}
                      error={!!errors.licenseNumber}
                    />
                  </div>
                  <div>
                    <Label>Zones de livraison</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {DELIVERY_ZONES.map((z) => (
                        <button
                          key={z}
                          type="button"
                          onClick={() => toggleZone(z)}
                          className={cn(
                            'rounded-full border px-3 py-1 text-sm',
                            form.deliveryZones.includes(z)
                              ? 'border-blue-500 bg-blue-500/15 text-blue-600 dark:text-blue-300'
                              : 'border-default bg-surface text-secondary',
                          )}
                        >
                          {z}
                        </button>
                      ))}
                    </div>
                  </div>
                  <FileUploadZone label="Photo CNI" file={null} onFileChange={() => {}} />
                  <FileUploadZone label="Photo du véhicule" file={null} onFileChange={() => {}} />
                </div>
              )}

              {form.role === 'admin' && (
                <p className="mt-6 text-secondary">
                  Votre compte administrateur sera validé par l&apos;équipe technique.
                </p>
              )}

              <div className="mt-8 flex gap-3">
                <Button variant="ghost" onClick={() => setStep(2)}>
                  Retour
                </Button>
                <Button onClick={nextStep}>Continuer →</Button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <h2 className="font-display text-2xl font-bold text-primary">
                Vérifiez votre numéro
              </h2>
              <p className="mt-2 text-secondary">
                Code envoyé au {maskPhone(form.phone)}
              </p>

              <div className="mt-8">
                <OtpInput value={otp} onChange={setOtp} />
              </div>
              {errors.otp && <p className="mt-2 text-sm text-red-500">{errors.otp}</p>}

              <p className="mt-4 text-sm text-muted">
                {countdown > 0 ? (
                  <>Renvoyer le code dans {countdown}s</>
                ) : (
                  <button
                    type="button"
                    className="text-accent hover:underline"
                    onClick={() => setCountdown(59)}
                  >
                    Renvoyer le code
                  </button>
                )}
              </p>

              <Button
                className="mt-8 w-full"
                disabled={loading}
                onClick={handleVerifyOtp}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Vérification...
                  </>
                ) : (
                  'Vérifier et créer mon compte'
                )}
              </Button>

              <button
                type="button"
                className="mt-4 text-sm text-accent hover:underline"
                onClick={() => setStep(2)}
              >
                Modifier mon numéro
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center text-sm text-secondary">
          Déjà inscrit ?{' '}
          <Link to={PUBLIC_ROUTES.login} className="text-accent hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}
