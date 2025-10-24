"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LayoutDashboard, Settings, Package, Users } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile"; // Corrected: Added import for useIsMobile

interface NavLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavLink = ({ to, icon, label }: NavLinkProps) => (
  <Button
    asChild
    variant="ghost"
    className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
  >
    <Link to={to}>
      {icon}
      <span className="ml-2">{label}</span>
    </Link>
  </Button>
);

export const Sidebar = () => {
  const isMobile = useIsMobile();

  const navLinks = (
    <>
      <NavLink to="/dashboard" icon={<LayoutDashboard className="h-4 w-4" />} label="Dashboard" />
      <NavLink to="/dashboard#recent-shipments" icon={<Package className="h-4 w-4" />} label="Recent Shipments" />
      <NavLink to="/clients" icon={<Users className="h-4 w-4" />} label="Clients" />
      <NavLink to="/settings" icon={<Settings className="h-4 w-4" />} label="Settings" />
    </>
  );

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="mr-2">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <div className="flex flex-col h-full p-4 bg-sidebar">
            <h2 className="text-lg font-bold mb-6 text-sidebar-primary-foreground">Navigation</h2>
            <nav className="flex flex-col space-y-1">
              {navLinks}
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <aside className="w-64 border-r bg-sidebar p-4 flex flex-col h-full">
      <h2 className="text-lg font-bold mb-6 text-sidebar-primary-foreground">Navigation</h2>
      <nav className="flex flex-col space-y-1">
        {navLinks}
      </nav>
    </aside>
  );
};