"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// ── Liquid Glass Button ──────────────────────────────────────────────────────

const liquidbuttonVariants = cva(
  "inline-flex items-center group transition-all justify-center cursor-pointer gap-2 whitespace-nowrap rounded-full text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 outline-none",
  {
    variants: {
      variant: {
        default: "bg-transparent hover:scale-105 duration-300 text-white",
        ghost:   "hover:bg-white/10 text-white/80 hover:text-white",
      },
      size: {
        default: "h-11 px-8 py-2",
        sm:      "h-8 text-xs px-5",
        lg:      "h-12 px-10",
        xl:      "h-14 px-12",
        icon:    "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

function GlassFilter() {
  return (
    <svg className="hidden" aria-hidden>
      <defs>
        <filter id="liquid-glass-filter" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}

function LiquidButton({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof liquidbuttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
  return (
    <>
      <Comp
        data-slot="button"
        className={cn("relative", liquidbuttonVariants({ variant, size, className }))}
        {...props}
      >
        {/* Glass backdrop distortion layer */}
        <div
          className="absolute inset-0 -z-10 h-full w-full overflow-hidden rounded-full"
          style={{ backdropFilter: 'url("#liquid-glass-filter")' }}
        />
        {/* Glass surface highlight */}
        <div className="absolute inset-0 z-0 h-full w-full rounded-full
          shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(255,255,255,0.18),inset_-3px_-3px_0.5px_-3px_rgba(255,255,255,0.08),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.25),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.12),inset_0_0_6px_6px_rgba(255,255,255,0.04),inset_0_0_2px_2px_rgba(255,255,255,0.04),0_0_12px_rgba(0,71,204,0.2)]
          border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300" />
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 w-full h-full rounded-full overflow-hidden z-[5] pointer-events-none">
           <div className="absolute top-0 -left-[150%] h-full w-2/3 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-[800ms] ease-in-out group-hover:left-[150%] group-hover:opacity-100" />
        </div>
        <span className="pointer-events-none relative z-10">{children}</span>
        <GlassFilter />
      </Comp>
    </>
  )
}

// ── Standard Button (kept for compatibility) ─────────────────────────────────
const buttonVariants = cva(
  "inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:     "bg-brand-blue text-white hover:bg-brand-blue/90 shadow-[0_10px_30px_rgba(0,71,204,0.3)]",
        ghost:       "bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white backdrop-blur-md",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        outline:     "border border-white/20 text-white hover:bg-white/10",
        link:        "text-brand-blue underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-8 py-2",
        sm:      "h-8 rounded-full px-5 text-xs",
        lg:      "h-12 px-10",
        icon:    "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> { asChild?: boolean }

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
  }
)
Button.displayName = "Button"

export { Button, buttonVariants, LiquidButton, liquidbuttonVariants }
