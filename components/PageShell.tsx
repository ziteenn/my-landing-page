import React from "react";

interface PageShellProps {
  title: string;
  description: string;
}

export function PageShell({ title, description }: PageShellProps) {
  return (
    <div className="identity-viewport relative w-full flex flex-col justify-center items-center overflow-x-hidden bg-transparent text-[#F3EFE6]">
      <main className="relative z-20 w-full max-w-lg mx-auto py-4 flex flex-col items-center justify-center text-center">
        <h1 className="text-[clamp(2rem,2.2vw+1.5rem,2.75rem)] font-bold tracking-[-0.03em] text-[#FAF7F0] leading-tight text-balance">
          {title}
        </h1>
        <p className="mt-3 max-w-md text-[clamp(0.9375rem,0.2vw+0.875rem,1rem)] font-normal text-[#B5AFA3] leading-relaxed tracking-wide">
          {description}
        </p>
      </main>
    </div>
  );
}
