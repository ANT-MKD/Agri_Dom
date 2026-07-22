import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { formatFCFA } from '@/lib/format';
import { farmerOrderDetail, farmerOrderReject } from '@/app/routes/paths';
import { OrderStatusBadge } from './StatusBadge';
import type { FarmerOrder, FarmerOrderStatus } from '@/types/farmer';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const COLUMNS: { id: FarmerOrderStatus; label: string; color: string; hint: string }[] = [
  { id: 'pending', label: 'En attente', color: 'border-amber-500/40 bg-amber-500/5', hint: 'Nouvelles commandes' },
  { id: 'confirmed', label: 'Confirmées', color: 'border-blue-500/40 bg-blue-500/5', hint: 'En préparation' },
  { id: 'ready', label: 'Prêtes', color: 'border-violet-500/40 bg-violet-500/5', hint: 'Enlèvement / expédition' },
  { id: 'in_delivery', label: 'En livraison', color: 'border-emerald-500/40 bg-emerald-500/5', hint: 'Chez le client' },
  { id: 'delivered', label: 'Livrées', color: 'border-slate-500/30 bg-slate-500/5', hint: 'Terminées' },
  { id: 'cancelled', label: 'Annulées', color: 'border-red-500/30 bg-red-500/5', hint: 'Refusées / annulées' },
];

const KANBAN_STATUSES = new Set<FarmerOrderStatus>(COLUMNS.map((c) => c.id));

interface OrdersKanbanProps {
  orders: FarmerOrder[];
  onStatusChange: (orderId: string, status: FarmerOrderStatus) => void;
}

function resolveColumnStatus(
  overId: string | number,
  orders: FarmerOrder[],
): FarmerOrderStatus | undefined {
  if (KANBAN_STATUSES.has(overId as FarmerOrderStatus)) {
    return overId as FarmerOrderStatus;
  }
  const overOrder = orders.find((o) => o.id === overId);
  return overOrder?.status;
}

function KanbanOrderCard({
  order,
  isOverlay,
  onStatusChange,
}: {
  order: FarmerOrder;
  isOverlay?: boolean;
  onStatusChange: (orderId: string, status: FarmerOrderStatus) => void;
}) {
  return (
    <div
      className={cn(
        'card-surface p-3',
        isOverlay && 'rotate-1 shadow-lg ring-2 ring-emerald-500/40',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <Link
          to={farmerOrderDetail(order.id)}
          className="font-mono text-xs text-muted hover:text-accent"
          onPointerDown={(e) => e.stopPropagation()}
        >
          #{order.id}
        </Link>
        <OrderStatusBadge status={order.status} />
      </div>
      <Link
        to={farmerOrderDetail(order.id)}
        className="mt-2 block hover:opacity-90"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <p className="font-medium text-primary">{order.restaurantName}</p>
        <p className="mt-1 font-mono text-sm text-accent">{formatFCFA(order.totalAmount)}</p>
      </Link>
      <ul className="mt-2 space-y-0.5 text-xs text-muted">
        {order.lines.slice(0, 2).map((l, i) => (
          <li key={i}>
            {l.productName} × {l.quantity}
            {l.unit}
          </li>
        ))}
        {order.lines.length > 2 && (
          <li className="text-muted/80">+{order.lines.length - 2} article(s)</li>
        )}
      </ul>
      {!isOverlay && (
        <div className="mt-2" onPointerDown={(e) => e.stopPropagation()}>
          <Button size="sm" variant="ghost" className="h-7 w-full text-xs" asChild>
            <Link to={farmerOrderDetail(order.id)}>Voir le détail</Link>
          </Button>
        </div>
      )}
      {!isOverlay && order.status === 'pending' && (
        <div className="mt-3 flex gap-1" onPointerDown={(e) => e.stopPropagation()}>
          <Button
            size="sm"
            className="h-7 flex-1 text-xs"
            onClick={() => onStatusChange(order.id, 'confirmed')}
          >
            Confirmer
          </Button>
          <Button size="sm" variant="ghost" className="h-7 text-xs text-red-500" asChild>
            <Link to={farmerOrderReject(order.id)}>Refuser</Link>
          </Button>
        </div>
      )}
      {!isOverlay && order.status === 'confirmed' && (
        <div className="mt-3" onPointerDown={(e) => e.stopPropagation()}>
          <Button
            size="sm"
            className="h-7 w-full text-xs"
            onClick={() => onStatusChange(order.id, 'ready')}
          >
            Marquer prête
          </Button>
        </div>
      )}
    </div>
  );
}

function DraggableOrderCard({
  order,
  onStatusChange,
}: {
  order: FarmerOrder;
  onStatusChange: (orderId: string, status: FarmerOrderStatus) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: order.id,
    data: { status: order.status },
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('touch-none', isDragging && 'opacity-40')}
    >
      <div className="relative">
        <button
          type="button"
          className="absolute -left-1 top-2 z-10 cursor-grab rounded p-0.5 text-muted hover:bg-elevated hover:text-primary active:cursor-grabbing"
          aria-label="Déplacer la commande"
          {...listeners}
          {...attributes}
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <div className="pl-4">
          <KanbanOrderCard order={order} onStatusChange={onStatusChange} />
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({
  column,
  orders,
  onStatusChange,
}: {
  column: (typeof COLUMNS)[number];
  orders: FarmerOrder[];
  onStatusChange: (orderId: string, status: FarmerOrderStatus) => void;
}) {
  const colOrders = orders.filter((o) => o.status === column.id);
  const total = colOrders.reduce((s, o) => s + o.totalAmount, 0);
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex min-h-[360px] min-w-[220px] flex-col rounded-2xl border-2 border-dashed p-3 transition-colors',
        column.color,
        isOver && 'border-emerald-500 bg-emerald-500/10',
      )}
    >
      <div className="mb-1 flex items-center justify-between px-1">
        <span className="text-sm font-semibold text-primary">{column.label}</span>
        <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-xs text-muted">
          {colOrders.length}
        </span>
      </div>
      <p className="mb-1 px-1 text-[10px] text-muted">{column.hint}</p>
      <p className="mb-3 px-1 font-mono text-xs text-muted">{formatFCFA(total)}</p>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {colOrders.map((order) => (
          <DraggableOrderCard key={order.id} order={order} onStatusChange={onStatusChange} />
        ))}
        {colOrders.length === 0 && (
          <p className="rounded-xl border border-dashed border-subtle px-3 py-6 text-center text-xs text-muted">
            Glissez une commande ici
          </p>
        )}
      </div>
    </div>
  );
}

export function OrdersKanban({ orders, onStatusChange }: OrdersKanbanProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeOrder = activeId ? orders.find((o) => o.id === activeId) : undefined;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const orderId = String(active.id);
    const newStatus = resolveColumnStatus(over.id, orders);
    const order = orders.find((o) => o.id === orderId);
    if (order && newStatus && order.status !== newStatus) {
      onStatusChange(orderId, newStatus);
    }
  };

  const handleDragCancel = () => setActiveId(null);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <p className="mb-3 flex items-center gap-2 text-xs text-muted">
        <GripVertical className="h-3.5 w-3.5" />
        Glissez-déposez les cartes entre les colonnes pour changer le statut
      </p>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {COLUMNS.map((col) => (
          <div key={col.id} className="w-[min(100%,240px)] shrink-0 sm:w-[240px]">
            <KanbanColumn column={col} orders={orders} onStatusChange={onStatusChange} />
          </div>
        ))}
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {activeOrder ? (
          <KanbanOrderCard order={activeOrder} isOverlay onStatusChange={onStatusChange} />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
