import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[16rem] grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-[2rem] group/bento hover:shadow-2xl transition duration-500 shadow-input p-6 md:p-8 bg-white/[0.02] border border-white/5 justify-between flex flex-col space-y-4 hover:border-brand-blue/30 overflow-hidden",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-1 transition duration-500">
        {icon}
        <div className="font-display text-lg font-medium text-white mb-2 mt-2">
          {title}
        </div>
        <div className="font-light text-white/40 text-sm leading-relaxed line-clamp-3">
          {description}
        </div>
      </div>
    </div>
  );
};
