"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
] as const;

export function Header() {
  const pathname = usePathname();
  // Store the pathname where the menu was opened so route changes close it without a sync effect.
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const isOpen = openPathname === pathname;

  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenPathname(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setOpenPathname((prev) => (prev === pathname ? null : pathname));
  };

  const closeMenu = () => {
    setOpenPathname(null);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none pt-[max(0.75rem,env(safe-area-inset-top))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="relative flex items-center justify-end md:justify-center max-w-5xl mx-auto"
      >
        {/* Desktop & wide-tablet horizontal glass navigation */}
        <div className="hidden md:inline-flex pointer-events-auto items-center gap-1 p-1 rounded-full bg-[rgba(20,20,20,0.28)] border border-white/[0.14] backdrop-blur-[12px] shadow-[0_4px_16px_rgba(0,0,0,0.2),_inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center justify-center min-h-9 px-4 rounded-full text-[clamp(0.8125rem,0.15vw+0.775rem,0.875rem)] font-medium tracking-tight leading-none border transition-[background-color,border-color,color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 select-none ${
                  isActive
                    ? "bg-white/[0.12] border-white/[0.22] text-white"
                    : "bg-transparent border-transparent text-[#E5DFD3] hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile disclosure navigation */}
        <div className="relative md:hidden pointer-events-auto">
          <button
            ref={buttonRef}
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center min-w-11 min-h-11 w-11 h-11 rounded-full bg-[rgba(20,20,20,0.28)] hover:bg-[rgba(20,20,20,0.42)] border border-white/[0.14] hover:border-white/[0.28] text-[#F3EFE6] hover:text-white transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97] shadow-[0_4px_16px_rgba(0,0,0,0.2),_inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 touch-manipulation select-none"
          >
            {isOpen ? (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>

          <div
            id="mobile-navigation-panel"
            aria-hidden={!isOpen}
            className={`absolute right-0 mt-2.5 w-48 max-w-[calc(100vw-2rem)] p-1.5 rounded-2xl bg-[rgba(16,14,12,0.88)] border border-white/[0.14] backdrop-blur-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.45),_inset_0_1px_0_0_rgba(255,255,255,0.08)] origin-top-right transition-[opacity,transform,visibility] duration-200 ease-out ${
              isOpen
                ? "visible opacity-100 translate-y-0 scale-100 pointer-events-auto"
                : "invisible opacity-0 -translate-y-1.5 scale-[0.98] pointer-events-none"
            }`}
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center min-h-11 px-3.5 rounded-xl text-[0.9375rem] font-medium tracking-tight border transition-[background-color,border-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 touch-manipulation select-none ${
                        isActive
                          ? "bg-white/[0.12] border-white/[0.2] text-white"
                          : "bg-transparent border-transparent text-[#E5DFD3] hover:text-white hover:bg-white/[0.06]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
