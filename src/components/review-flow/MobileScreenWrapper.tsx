import React from "react";
import { FloatingParticles } from "./FloatingParticles";

interface MobileScreenWrapperProps {
  children: React.ReactNode;
}

export function MobileScreenWrapper({ children }: MobileScreenWrapperProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col items-center justify-start overflow-x-hidden relative">
      {/* Premium background grid */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-45 dark:opacity-30" />
      
      {/* Radiant glow effect at the top */}
      <div 
        className="absolute inset-x-0 top-0 h-80 pointer-events-none transition-all duration-700" 
        style={{ background: "var(--gradient-glow)" }} 
      />
      
      {/* Floating particles background */}
      <FloatingParticles />

      {/* Main card viewport */}
      <div className="relative mx-auto w-full max-w-md px-5 py-6 md:py-8 flex-1 flex flex-col z-10">
        {children}
      </div>
    </div>
  );
}
