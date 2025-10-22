"use client";

import React from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useIsMobile } from "@/hooks/use-mobile";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {isMobile ? (
          <>
            <Sidebar /> {/* Sidebar for mobile (as a sheet, handled internally) */}
            <main className="flex-1 overflow-auto p-6 bg-muted/40">
              {children}
            </main>
          </>
        ) : (
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={15} minSize={10} maxSize={25} collapsible>
              <Sidebar />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={85}>
              <main className="flex-1 overflow-auto p-6 bg-muted/40">
                {children}
              </main>
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </div>
    </div>
  );
};