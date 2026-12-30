import type { ReactNode } from "react";

interface CallToActionProps {
  title: ReactNode;
  text: ReactNode;
  children: ReactNode;
}

/** Full-width closing band with the page's next step. */
export default function CallToAction({ title, text, children }: CallToActionProps) {
  return (
    <section className="bg-accent-dark text-white">
      <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <h2 className="text-h2 text-white">{title}</h2>
          <p className="max-w-[60ch] text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">{children}</div>
      </div>
    </section>
  );
}
