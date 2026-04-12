import { useRef } from "react";
import { cn } from "@/lib/utils";

export const BackgroundBeams = ({ className }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={cn(
        "absolute inset-0 z-[-1] overflow-hidden [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]",
        className
      )}
    >
      <svg
        className="absolute h-full w-full opacity-[0.4]"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="beams-pattern"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M.5 80V.5H80"
              fill="none"
              stroke="white"
              strokeOpacity="0.05"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#beams-pattern)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
      
      {/* Animated Beams */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "absolute h-[1px] w-full bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-20",
              "animate-beam"
            )}
            style={{
              top: `${20 * i + 10}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${10 + i * 2}s`,
            }}
          />
        ))}
      </div>
      
      <style>{`
        @keyframes beam {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 0.3; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        .animate-beam {
          animation: beam linear infinite;
        }
      `}</style>
    </div>
  );
};
