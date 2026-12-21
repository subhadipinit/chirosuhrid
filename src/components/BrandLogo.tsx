import React from "react";
import {
  resolveBrandDisplayName,
  resolveCustomLogoOverride,
  splitBrandWordmark,
} from "@/lib/brand";

export type BrandLogoVariant = "dark" | "light";
export type BrandLogoSize = "sm" | "header" | "footer";

interface BrandLogoMarkProps {
  variant?: BrandLogoVariant;
  className?: string;
  animated?: boolean;
}

/**
 * Simplified vector emblem derived from the official Chirosuhrid Foundation seal,
 * engineered to stay crisp at header and favicon dimensions.
 */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  variant = "dark",
  className = "h-10 w-10",
  animated = false,
}) => {
  const ringStroke = variant === "light" ? "#F59E0B" : "#F28C18";
  const strokeCls = animated ? "suhrid-seal-stroke" : undefined;
  const fillCls = animated ? "suhrid-seal-fill" : undefined;
  const strokeProps = (delayMs: number, durationMs = 460) =>
    animated
      ? {
          pathLength: 1,
          className: strokeCls,
          style: {
            animationDelay: `${delayMs}ms`,
            animationDuration: `${durationMs}ms`,
          },
        }
      : {};
  const fillProps = (delayMs: number) =>
    animated
      ? {
          className: fillCls,
          style: { animationDelay: `${delayMs}ms` },
        }
      : {};

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="45.5"
        fill="#FFFFFF"
        stroke={animated ? "rgba(31, 27, 22, 0.08)" : ringStroke}
        strokeWidth={animated ? "1.5" : "4"}
      />
      {animated && (
        <circle
          cx="50"
          cy="50"
          r="45.5"
          stroke={ringStroke}
          strokeWidth="4"
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          {...strokeProps(0, 440)}
        />
      )}
      <g transform="translate(50 50) scale(0.95) translate(-50 -50)">
        <path
          d="M32 57.5 C31.8 49.5 32.8 43 35.2 38"
          stroke="#7C3AED"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(220, 340)}
        />
        <circle
          cx="37.2"
          cy="31.5"
          r="3.1"
          stroke="#7C3AED"
          strokeWidth="2.8"
          {...strokeProps(280, 300)}
        />
        <path
          d="M36 57.5 C36.2 48.5 39.2 41.5 43.2 39 C47 43.5 45.2 53 36.8 57.5 Z"
          stroke="#16A34A"
          strokeWidth="3.1"
          strokeLinejoin="round"
          strokeLinecap="round"
          {...strokeProps(240, 380)}
        />
        <path
          d="M17.5 55.5 C19.5 51.2 23 51.5 25 56 C27 60.5 29.8 60.5 32 57.5"
          stroke="#DC2626"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...strokeProps(260, 340)}
        />
        <path
          d="M38 64 C42.8 58 51.2 57 55 60.5 C57 63.8 53 67.5 47 66.8"
          stroke="#EAB308"
          strokeWidth="3.1"
          strokeLinecap="round"
          {...strokeProps(290, 340)}
        />
        <path
          d="M69.2 22.8 C66.2 15.8 56.5 15.8 53.2 22.3 C50 28.8 50.8 38.5 54.8 47.2 C56.2 50.2 57.2 52.8 57.6 54.8"
          stroke="#EC4899"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(140, 440)}
        />
        <path
          d="M57.6 54.8 C50 51 41.5 52 36.5 57.5"
          stroke="#EC4899"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(200, 360)}
        />
        <path
          d="M57.6 54.8 C64 58.8 64.5 68.5 56 72 C47.5 75.5 38.2 72.5 34.5 66.2"
          stroke="#EC4899"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(220, 400)}
        />
        <path
          d="M69.5 24.4 C67.2 26.4 64.8 26.8 63 24.8 C61 22.8 57.8 23.8 57 27.5 C55.8 33.8 58.2 43.2 63.2 51.2 C68.5 59.5 68.2 69 60.8 74 C52.2 79.5 37 79.2 26.2 72.5 C19.8 68 17 61.5 17.5 55.5"
          stroke="#0EA5E9"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(150, 480)}
        />
        <path
          d="M69.4 23.4 C71.2 24.8 72.5 26.4 72.8 27.8 L69.5 29"
          stroke="#BE185D"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...strokeProps(340, 260)}
        />
        <path
          d="M64.4 28.2 L69.8 34.6 L70.8 29.2 Z"
          stroke="#BE185D"
          strokeWidth="2.3"
          strokeLinejoin="round"
          fill={animated ? "none" : "#FCE7F3"}
          {...strokeProps(350, 260)}
        />
        {animated && (
          <path
            d="M64.4 28.2 L69.8 34.6 L70.8 29.2 Z"
            fill="#FCE7F3"
            {...fillProps(430)}
          />
        )}
        <circle cx="64.5" cy="21.6" r="1.9" fill="#2563EB" {...fillProps(390)} />
        <path
          d="M19.5 74.5 C28 71.8 37 79 49 79 C61 79 69 72.8 80.5 75.2"
          stroke="#2563EB"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(100, 400)}
        />
        <path
          d="M24 81.2 C33.5 83.6 42.5 79.8 52 81.8 C61 83.6 69 80 77 81.5"
          stroke="#2563EB"
          strokeWidth="3.2"
          strokeLinecap="round"
          {...strokeProps(170, 400)}
        />
      </g>
    </svg>
  );
};

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  siteName?: string | null;
  customLogoSrc?: string | null;
  subtitle?: string;
  className?: string;
}

const SIZE_STYLES: Record<
  BrandLogoSize,
  { gap: string; mark: string; primary: string; secondary: string }
> = {
  sm: {
    gap: "gap-2.5",
    mark: "h-9 w-9",
    primary: "text-base font-poppins font-semibold tracking-tight leading-none",
    secondary: "text-[9px] font-sans font-semibold uppercase tracking-[0.22em] mt-1 leading-none",
  },
  header: {
    gap: "gap-2.5 md:gap-3",
    mark: "h-10 w-10 md:h-11 md:w-11",
    primary: "text-[18px] md:text-[21px] font-poppins font-semibold tracking-[-0.02em] leading-none",
    secondary: "text-[8.5px] md:text-[9.5px] font-sans font-semibold uppercase tracking-[0.26em] mt-1 leading-none",
  },
  footer: {
    gap: "gap-3",
    mark: "h-10 w-10 md:h-11 md:w-11",
    primary: "text-lg md:text-xl font-poppins font-semibold tracking-[-0.02em] leading-none",
    secondary: "text-[9px] font-sans font-semibold uppercase tracking-[0.26em] mt-1 leading-none",
  },
};

/**
 * Horizontal brand lockup for header, footer, and staff portal surfaces.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "dark",
  size = "header",
  siteName,
  customLogoSrc,
  subtitle,
  className = "",
}) => {
  const displayName = resolveBrandDisplayName(siteName);
  const customSrc = resolveCustomLogoOverride(customLogoSrc);
  const { primary, secondary } = splitBrandWordmark(displayName, subtitle);
  const s = SIZE_STYLES[size];

  const primaryColor = variant === "light" ? "text-white" : "text-secondary";
  const secondaryColor = variant === "light" ? "text-primary-light" : "text-primary-dark";

  return (
    <span className={`inline-flex items-center ${s.gap} shrink-0 ${className}`}>
      {customSrc ? (
        <img
          src={customSrc}
          alt={displayName}
          className={`${s.mark} object-contain shrink-0`}
        />
      ) : (
        <BrandLogoMark variant={variant} className={`${s.mark} shrink-0`} />
      )}
      <span className="flex flex-col">
        <span className={`${s.primary} ${primaryColor} transition-colors duration-200`}>
          {primary}
        </span>
        {secondary && (
          <span className={`${s.secondary} ${secondaryColor} transition-colors duration-200`}>
            {secondary}
          </span>
        )}
      </span>
    </span>
  );
};
