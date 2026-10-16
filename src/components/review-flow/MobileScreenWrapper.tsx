import React from "react";

interface MobileScreenWrapperProps {
  children: React.ReactNode;
}

export function MobileScreenWrapper({ children }: MobileScreenWrapperProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col items-center justify-start overflow-x-hidden relative">
      {/* Subtle architectural background texture */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-20" />

      {/* Main card viewport */}
      <div className="relative mx-auto w-full max-w-md px-5 py-5 sm:py-8 flex-1 flex flex-col z-10">
        {children}
      </div>
    </div>
  );
}
