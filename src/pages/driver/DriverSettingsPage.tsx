import { useSearchParams } from 'react-router-dom';
import { SettingsPageHeader } from '@/components/settings/SettingsPageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DriverNotificationsPrefsTab,
  DriverProfileTab,
  DriverSecurityTab,
  DriverVehicleTab,
  DriverWalletTab,
} from '@/features/settings/driver/DriverSettingsTabs';

const TABS = ['profile', 'vehicle', 'wallet', 'security', 'notifications'] as const;

export default function DriverSettingsPage() {
  const [params, setParams] = useSearchParams();
  const tabParam = params.get('tab');
  const activeTab = TABS.includes(tabParam as (typeof TABS)[number])
    ? (tabParam as string)
    : 'profile';

  return (
    <div className="space-y-6">
      <SettingsPageHeader subtitle="Profil, véhicule, mobile money et sécurité" />

      <Tabs
        value={activeTab}
        accent="sky"
        onValueChange={(v) => setParams({ tab: v }, { replace: true })}
      >
        <TabsList className="h-auto flex-wrap">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="vehicle">Véhicule</TabsTrigger>
          <TabsTrigger value="wallet">Paiement</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <DriverProfileTab />
        </TabsContent>
        <TabsContent value="vehicle">
          <DriverVehicleTab />
        </TabsContent>
        <TabsContent value="wallet">
          <DriverWalletTab />
        </TabsContent>
        <TabsContent value="security">
          <DriverSecurityTab />
        </TabsContent>
        <TabsContent value="notifications">
          <DriverNotificationsPrefsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
