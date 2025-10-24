"use client";

import React from "react";
import { Settings as SettingsIcon } from "lucide-react";
import { ThemeProvider } from "next-themes"; // Import ThemeProvider
import { ThemeToggle } from "@/components/settings/ThemeToggle"; // Import ThemeToggle
import { UserProfileSettings } from "@/components/settings/UserProfileSettings"; // Import UserProfileSettings
import { NotificationSettings } from "@/components/settings/NotificationSettings"; // Import NotificationSettings

const Settings = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <SettingsIcon className="h-7 w-7 text-primary" />
            Settings
          </h2>
          <ThemeToggle />
        </div>

        <p className="text-muted-foreground">
          Manage your application preferences and account settings.
        </p>

        <div className="grid gap-6 lg:grid-cols-2">
          <UserProfileSettings />
          <NotificationSettings />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Settings;