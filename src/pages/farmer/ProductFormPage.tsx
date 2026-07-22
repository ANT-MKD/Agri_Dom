import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FARMER_ROUTES } from '@/app/routes/paths';
import { useFarmerData } from '@/features/farmer/context/FarmerDataProvider';
import { ProductForm } from '@/features/farmer/components/ProductForm';
import { EMPTY_PRODUCT_FORM, productToFormValues } from '@/features/farmer/utils/formDefaults';
import { computeProductStatus } from '@/features/farmer/utils/product';
import type { ProductFormValues } from '@/types/farmer';

export default function ProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProduct, addProduct, updateProduct } = useFarmerData();
  const isEdit = Boolean(id);
  const existing = id ? getProduct(id) : undefined;

  const [values, setValues] = useState<ProductFormValues>(() =>
    existing ? productToFormValues(existing) : { ...EMPTY_PRODUCT_FORM },
  );
  const [submitting, setSubmitting] = useState(false);

  if (isEdit && !existing) {
    return (
      <div className="card-surface py-12 text-center">
        <p className="text-secondary">Produit introuvable</p>
      </div>
    );
  }

  const previewStatus = computeProductStatus(
    values.stockKg,
    values.minStockKg,
    values.status ?? 'active',
  );

  const patch = (p: Partial<ProductFormValues>) => setValues((v) => ({ ...v, ...p }));

  const save = (asDraft: boolean) => {
    if (!values.name.trim()) return;
    setSubmitting(true);
    if (isEdit && id) {
      updateProduct(id, { ...values, status: asDraft ? 'draft' : previewStatus });
    } else {
      addProduct(values, asDraft);
    }
    setSubmitting(false);
    navigate(FARMER_ROUTES.products);
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-primary">
        {isEdit ? 'Modifier le produit' : 'Ajouter un produit'}
      </h1>
      <ProductForm
        mode={isEdit ? 'edit' : 'create'}
        values={values}
        previewStatus={previewStatus}
        onChange={patch}
        onSubmit={() => save(false)}
        onDraft={!isEdit ? () => save(true) : undefined}
        submitting={submitting}
      />
    </div>
  );
}
