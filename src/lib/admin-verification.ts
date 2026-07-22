import type {
  AdminDriverUser,
  AdminFarmerUser,
  AdminRestaurantUser,
  VerificationDocument,
} from '@/types/admin';

function farmerDocs(verified: boolean): VerificationDocument[] {
  const status = verified ? 'approved' : ('pending' as const);
  return [
    {
      id: 'id_card',
      label: "Carte d'identité (CNI)",
      category: 'identity',
      status,
      uploadedAt: '2025-05-10T09:00:00',
      fileName: 'cni_mamadou.pdf',
      previewUrl:
        'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=280&fit=crop',
    },
    {
      id: 'farm_proof',
      label: "Preuve d'exploitation / ferme",
      category: 'business',
      status,
      uploadedAt: '2025-05-10T09:05:00',
      fileName: 'attestation_ferme.jpg',
      previewUrl:
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=280&fit=crop',
    },
    {
      id: 'profile_photo',
      label: 'Photo de profil',
      category: 'profile',
      status: verified ? 'approved' : 'pending',
      uploadedAt: '2025-05-10T09:10:00',
      fileName: 'portrait.jpg',
    },
  ];
}

function restaurantDocs(verified: boolean): VerificationDocument[] {
  const status = verified ? 'approved' : ('pending' as const);
  return [
    {
      id: 'manager_id',
      label: 'CNI du responsable',
      category: 'identity',
      status,
      uploadedAt: '2025-05-12T11:00:00',
      fileName: 'cni_responsable.pdf',
    },
    {
      id: 'logo',
      label: 'Logo établissement',
      category: 'profile',
      status,
      uploadedAt: '2025-05-12T11:05:00',
      fileName: 'logo.png',
    },
    {
      id: 'ninea',
      label: 'NINEA / registre commerce',
      category: 'business',
      status,
      uploadedAt: '2025-05-12T11:10:00',
      fileName: 'ninea.pdf',
    },
  ];
}

function driverDocs(license: boolean, idCard: boolean): VerificationDocument[] {
  return [
    {
      id: 'license',
      label: 'Permis de conduire',
      category: 'vehicle',
      status: license ? 'approved' : 'pending',
      uploadedAt: '2025-05-15T08:00:00',
      fileName: 'permis.pdf',
      previewUrl:
        'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=280&fit=crop',
    },
    {
      id: 'id_card',
      label: "Carte d'identité",
      category: 'identity',
      status: idCard ? 'approved' : 'pending',
      uploadedAt: '2025-05-15T08:05:00',
      fileName: 'cni.pdf',
    },
    {
      id: 'vehicle_photo',
      label: 'Photo du véhicule',
      category: 'vehicle',
      status: license && idCard ? 'approved' : 'pending',
      uploadedAt: '2025-05-15T08:10:00',
      fileName: 'vehicule.jpg',
      previewUrl:
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
    },
  ];
}

export function enrichFarmer(f: AdminFarmerUser): AdminFarmerUser {
  return {
    ...f,
    productTypes: f.productTypes ?? ['Légumes', 'Céréales'],
    documents: f.documents?.length ? f.documents : farmerDocs(f.verified),
    adminNotes: f.adminNotes ?? '',
    waveNumber: f.waveNumber ?? '77 123 45 67',
    orangeNumber: f.orangeNumber ?? '78 200 33 44',
    bio: f.bio ?? 'Producteur certifié sur la plateforme.',
  };
}

export function enrichRestaurant(r: AdminRestaurantUser): AdminRestaurantUser {
  const verified = r.status === 'active' && r.ordersCount > 0;
  return {
    ...r,
    contactName: r.contactName ?? 'Responsable',
    documents: r.documents?.length ? r.documents : restaurantDocs(verified),
    adminNotes: r.adminNotes ?? '',
    billingEmail: r.billingEmail ?? r.email,
    deliveryZones: r.deliveryZones ?? ['Dakar'],
  };
}

export function enrichDriver(d: AdminDriverUser): AdminDriverUser {
  return {
    ...d,
    documents: d.documents?.length
      ? d.documents
      : driverDocs(d.documentsVerified.license, d.documentsVerified.idCard),
    adminNotes: d.adminNotes ?? '',
    waveNumber: d.waveNumber ?? '77 456 78 90',
  };
}

export function allDocumentsApproved(docs: VerificationDocument[] | undefined): boolean {
  if (!docs?.length) return false;
  return docs.every((d) => d.status === 'approved');
}

export function syncDriverVerifiedFlags(docs: VerificationDocument[]): {
  license: boolean;
  idCard: boolean;
} {
  const license = docs.find((d) => d.id === 'license')?.status === 'approved';
  const idCard = docs.find((d) => d.id === 'id_card')?.status === 'approved';
  return { license: !!license, idCard: !!idCard };
}
