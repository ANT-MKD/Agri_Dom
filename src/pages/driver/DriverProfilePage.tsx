import { useState } from 'react';
import { Bike, MapPin, Shield } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useAuth } from '@/app/providers/useAuth';
import { useToast } from '@/app/providers/useToast';
import { DRIVER_PROFILE } from '@/data/mock/driver';
import { DEMO_DRIVERS } from '@/data/mock/demo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function DriverProfilePage() {
  const { user } = useAuth();
  const { success } = useToast();
  const driver = DEMO_DRIVERS[0];
  const [available, setAvailable] = useState(true);
  const [vehicle, setVehicle] = useState(DRIVER_PROFILE.vehicle);

  const handleSave = () => {
    success('Profil mis à jour (démo)');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Mon profil" subtitle="Informations livreur et véhicule" />

      <div className="card-surface flex items-center gap-4 p-6">
        <img
          src={driver.avatarUrl}
          alt=""
          className="h-20 w-20 rounded-2xl object-cover"
        />
        <div>
          <h2 className="font-display text-xl font-bold text-primary">
            {user?.displayName ?? driver.name}
          </h2>
          <p className="text-sm text-muted">{user?.email ?? 'oumar@diambar.sn'}</p>
          <p className="mt-1 text-sm text-sky-600">
            ★ {DRIVER_PROFILE.rating} · {DRIVER_PROFILE.missionsTotal} missions
          </p>
        </div>
      </div>

      <div className="card-surface flex items-center justify-between p-5">
        <div>
          <p className="font-medium text-primary">Disponible pour des missions</p>
          <p className="text-sm text-muted">Vous recevrez les nouvelles courses</p>
        </div>
        <Switch checked={available} onCheckedChange={setAvailable} />
      </div>

      <div className="card-surface space-y-4 p-6">
        <p className="flex items-center gap-2 font-semibold text-primary">
          <Bike className="h-4 w-4 text-sky-500" />
          Véhicule
        </p>
        <div>
          <Label htmlFor="vehicle">Type de véhicule</Label>
          <Input
            id="vehicle"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <Label>Immatriculation</Label>
          <Input value={DRIVER_PROFILE.licensePlate} readOnly className="mt-1 bg-elevated" />
        </div>
      </div>

      <div className="card-surface space-y-3 p-6">
        <p className="flex items-center gap-2 font-semibold text-primary">
          <MapPin className="h-4 w-4 text-sky-500" />
          Zones couvertes
        </p>
        <div className="flex flex-wrap gap-2">
          {DRIVER_PROFILE.zones.map((z) => (
            <span
              key={z}
              className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sm text-sky-700"
            >
              {z}
            </span>
          ))}
        </div>
      </div>

      <div className="card-surface flex items-start gap-3 p-5">
        <Shield className="mt-0.5 h-5 w-5 text-emerald-500" />
        <div>
          <p className="font-medium text-primary">Documents vérifiés</p>
          <p className="mt-1 text-sm text-muted">
            Permis de conduire et carte d&apos;identité validés · membre depuis{' '}
            {DRIVER_PROFILE.memberSince}
          </p>
        </div>
      </div>

      <Button className="w-full bg-sky-600 hover:bg-sky-700" onClick={handleSave}>
        Enregistrer
      </Button>
    </div>
  );
}
