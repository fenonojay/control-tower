import type { ReactNode } from "react";

type DashboardWindowProps = {
  title: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function DashboardWindow({ title, eyebrow, action, children, className = "" }: DashboardWindowProps) {
  return (
    <section className={`window-frame h-full ${className}`} aria-labelledby={`${title.toLowerCase().replaceAll(" ", "-")}-title`}>
      <header className="flex min-h-11 items-center border-b border-[#304054] bg-[#172333] px-3">
        <div className="mr-3 flex gap-1.5" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-[#466078]" /><span className="h-1.5 w-1.5 rounded-full bg-[#466078]" /></div>
        <div className="min-w-0 flex-1">
          {eyebrow && <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8093a8]">{eyebrow}</p>}
          <h2 id={`${title.toLowerCase().replaceAll(" ", "-")}-title`} className="truncate text-sm font-semibold tracking-tight text-[#e5e8e9]">{title}</h2>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
