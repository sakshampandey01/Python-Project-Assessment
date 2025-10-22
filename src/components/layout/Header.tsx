"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { LogOut } from "lucide-react";

export const Header = () => {
  const { logout } = useAuth();

  return (
    <header className="flex items-center justify-between p-4 border-b bg-background">
      <h1 className="text-xl font-semibold">Transportation Portal</h1>
      <Button variant="ghost" size="icon" onClick={logout}>
        <LogOut className="h-5 w-5" />
        <span className="sr-only">Logout</span>
      </Button>
    </header>
  );
};