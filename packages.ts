/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface LogoProps {
  variant?: 'horizontal' | 'inverse' | 'monochrome' | 'icon-only';
  className?: string;
  iconSize?: 'sm' | 'md' | 'lg';
}

export default function Logo({
  variant = 'horizontal',
  className = '',
  iconSize = 'md'
}: LogoProps) {
  // Define dimensions
  const iconDimensions = {
    sm: 'w-7 h-7 p-1',
    md: 'w-9 h-9 p-1.5',
    lg: 'w-11 h-11 p-2',
  };

  // On dark bg (variant === 'inverse'), the icon container becomes black, icon is orange
  // On light bg, the container is transparent
  const iconBg = variant === 'inverse' ? 'bg-[#1A1A1A] rounded-lg' : 'bg-transparent';

  // Svg of a bag with a rounded handle, solid orange (#F59E0B), no gradients/shadows
  const SvgBag = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="none"
      className="w-full h-full"
    >
      <path
        d="M8 8V5.5C8 3.567 9.567 2 11.5 2C13.433 2 15 3.567 15 5.5V8"
        stroke="#F59E0B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="4.5"
        y="8"
        width="14"
        height="12"
        rx="2.5"
        fill="#F59E0B"
      />
    </svg>
  );

  // Wordmark class: negociokit in lowercase, weight 500, font Sora/Inter
  const wordmarkClass = variant === 'inverse' ? 'text-white' : 'text-[#1A1A1A]';

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  if (variant === 'icon-only') {
    return (
      <div className={`flex items-center justify-center ${iconBg} ${iconDimensions[iconSize]} ${className}`} id="logo-icon-only">
        <SvgBag />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 select-none ${className}`} id={`logo-wrapper-${variant}`}>
      <div className={`flex items-center justify-center ${iconBg} ${iconDimensions[iconSize]}`}>
        <SvgBag />
      </div>
      <span className={`font-sans font-medium tracking-tight ${textSizes[iconSize]} ${wordmarkClass}`}>
        negociokit
      </span>
    </div>
  );
}
