import type { ReactNode } from "react";

interface PageHeaderProps {
  title: ReactNode;
  children?: ReactNode;
}

/** The opening band of every inner page: title on the left, introduction beside it on wide screens. */
export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <section className="border-b border-border-subtle bg-surface-subtle">
      <div className="container-page grid gap-x-12 gap-y-5 py-12 md:py-16 lg:grid-cols-12 lg:items-baseline">
        <h1 className="text-h1 lg:col-span-5">{title}</h1>
        {children && <p className="max-w-[60ch] text-lead text-text-muted lg:col-span-7">{children}</p>}
      </div>
    </section>
  );
}
