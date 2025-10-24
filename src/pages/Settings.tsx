"use client";

import React from "react";
import { Settings as SettingsIcon } from "lucide-react"; // Renamed to avoid conflict with page name

const Settings = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold flex items-center gap-2">
        <SettingsIcon className="h-7 w-7 text-primary" />
        Settings
      </h2>
      <p className="text-muted-foreground">
        This page will contain application settings and configurations.
      </p>
      {/* Settings components will go here */}
    </div>
  );
};

export default Settings;