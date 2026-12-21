"use client";

import { PageHeader } from "@/components/data/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApiKeys } from "./api-keys";
import { DangerZone } from "./danger-zone";
import { GeneralSettings } from "./general-settings";

export function SettingsView() {
  return (
    <>
      <PageHeader title="Settings" description="How the workspace behaves" />
      <Tabs defaultValue="general" className="gap-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="keys">API keys</TabsTrigger>
          <TabsTrigger value="danger">Danger zone</TabsTrigger>
        </TabsList>
        <TabsContent value="general">
          <GeneralSettings />
        </TabsContent>
        <TabsContent value="keys">
          <ApiKeys />
        </TabsContent>
        <TabsContent value="danger">
          <DangerZone />
        </TabsContent>
      </Tabs>
    </>
  );
}
