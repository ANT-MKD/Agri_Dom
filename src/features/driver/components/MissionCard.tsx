import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Package } from 'lucide-react';
import { driverMissionDetail } from '@/app/routes/paths';
import { formatFCFA } from '@/lib/format';
import { MissionStatusBadge } from './MissionStatusBadge';
import { Button } from '@/components/ui/button';
import type { DriverMission } from '@/types/driver';

interface MissionCardProps {
  mission: DriverMission;
  onAccept?: () => void;
  showActions?: boolean;
}

export function MissionCard({ mission, onAccept, showActions }: MissionCardProps) {
  return (
    <article className="card-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted">{mission.reference}</span>
            <MissionStatusBadge status={mission.status} />
          </div>
          <p className="mt-1 font-semibold text-primary">{mission.dropoffRestaurant}</p>
        </div>
        <p className="font-display text-lg font-bold text-sky-600">{formatFCFA(mission.fee)}</p>
      </div>

      <div className="mt-3 space-y-1.5 text-xs text-muted">
        <p className="flex items-start gap-2">
          <Package className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {mission.itemsSummary}
        </p>
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {mission.pickupAddress} → {mission.dropoffAddress}
        </p>
        <p>{mission.distanceKm} km</p>
      </div>

      {showActions && (
        <div className="mt-4 flex gap-2">
          {mission.status === 'available' && onAccept && (
            <Button size="sm" className="flex-1 bg-sky-600 hover:bg-sky-700" onClick={onAccept}>
              Accepter la mission
            </Button>
          )}
          <Button size="sm" variant="outline" className="gap-1" asChild>
            <Link to={driverMissionDetail(mission.id)}>
              Détail
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}
    </article>
  );
}
