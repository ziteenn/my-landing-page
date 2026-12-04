"use client";

import React, { memo } from "react";
import { ProfileConfig } from "@/lib/profile";
import { BackgroundMedia } from "./BackgroundMedia";
import { TVGridOverlay } from "./TVGridOverlay";
import { ProfileImage } from "./ProfileImage";
import { SocialLinks } from "./SocialLinks";

interface IdentitySceneProps {
  profile: ProfileConfig;
}

export const IdentityScene = memo(function IdentityScene({
  profile,
}: IdentitySceneProps) {
  return (
    <div className="identity-viewport relative w-full flex flex-col justify-center items-center overflow-x-hidden bg-[#12110F] text-[#F3EFE6] selection:bg-[#56685B] selection:text-white">
      {/* 1. BACKGROUND MEDIA LAYER */}
      <BackgroundMedia />

      {/* 2. SEPARATE TV GRID & SCANLINE OVERLAY LAYER */}
      <TVGridOverlay />

      {/* 3. OPTICALLY CENTERED FOREGROUND IDENTITY CLUSTER */}
      <main className="relative z-20 w-full max-w-lg mx-auto py-2 flex flex-col items-center justify-center text-center">
        {/* Profile Avatar Portrait */}
        <div className="animate-enter-profile flex items-center justify-center w-full">
          <ProfileImage
            src={profile.profileImage}
            name={profile.name}
            accent={profile.accent}
          />
        </div>

        {/* Identity Typography & Socials */}
        <div className="mt-[var(--identity-gap-lg)] flex flex-col items-center justify-center text-center w-full max-w-md mx-auto animate-enter-content">
          {/* Name */}
          <h1 className="text-[clamp(2.125rem,2.2vw+1.65rem,3rem)] font-bold tracking-[-0.03em] text-[#FAF7F0] leading-tight text-balance drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] text-center w-full">
            {profile.name}
          </h1>

          {/* Bio / Description */}
          <p className="mt-[var(--identity-gap-sm)] max-w-sm text-[clamp(0.9375rem,0.2vw+0.875rem,1rem)] font-normal text-[#B5AFA3] leading-relaxed tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] text-center mx-auto">
            {profile.bio}
          </p>

          {/* Refined Social Link Capsules */}
          <div className="mt-[var(--identity-gap-cta)] w-full flex justify-center items-center">
            <SocialLinks socials={profile.socials} accent={profile.accent} />
          </div>
        </div>
      </main>
    </div>
  );
});


