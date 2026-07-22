import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  FarmerFarmTab,
  FarmerNotificationsTab,
  FarmerPaymentTab,
  FarmerProfileTab,
  FarmerSecurityTab,
  FarmerSubscriptionTab,
} from '@/features/settings/farmer/FarmerSettingsTabs';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <SettingsPageHeader subtitle="Gérez votre compte et votre exploitation" />

      <Tabs defaultValue="profile">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="farm">Exploitation</TabsTrigger>
          <TabsTrigger value="payment">Paiement</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="subscription">Abonnement</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <FarmerProfileTab />
        </TabsContent>
        <TabsContent value="farm">
          <FarmerFarmTab />
        </TabsContent>
        <TabsContent value="payment">
          <FarmerPaymentTab />
        </TabsContent>
        <TabsContent value="security">
          <FarmerSecurityTab />
        </TabsContent>
        <TabsContent value="notifications">
          <FarmerNotificationsTab />
        </TabsContent>
        <TabsContent value="subscription">
          <FarmerSubscriptionTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
