import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  RestaurantDeliveryTab,
  RestaurantNotificationsTab,
  RestaurantPaymentTab,
  RestaurantProfileTab,
  RestaurantSecurityTab,
} from '@/features/settings/restaurant/RestaurantSettingsTabs';

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <SettingsPageHeader subtitle="Gérez votre établissement et vos préférences" />

      <Tabs defaultValue="profile">
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="profile">Établissement</TabsTrigger>
          <TabsTrigger value="delivery">Livraison</TabsTrigger>
          <TabsTrigger value="payment">Paiement</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <RestaurantProfileTab />
        </TabsContent>
        <TabsContent value="delivery">
          <RestaurantDeliveryTab />
        </TabsContent>
        <TabsContent value="payment">
          <RestaurantPaymentTab />
        </TabsContent>
        <TabsContent value="security">
          <RestaurantSecurityTab />
        </TabsContent>
        <TabsContent value="notifications">
          <RestaurantNotificationsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
