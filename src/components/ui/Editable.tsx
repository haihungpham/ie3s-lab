import Image from 'next/image';

/* The marks for editing on the page. `at` says where a text or picture comes from, such as
   "people/ahmad-hajjar/role": folder, file, then the way to the field. For signed-in users
   public/admin/live.js makes these places editable; for visitors the marks do nothing.
   The key gives each place its own element, so the text of one item never lands in another. */

export function Text({ at, children }: { at: string; children?: string | number }) {
  return <span key={at} data-e={at}>{children === undefined ? '' : String(children)}</span>;
}

interface PictureProps {
  at: string;
  src?: string;
  alt?: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Fills the box around it. Without a picture it shows the lab's mark. */
export function Picture({ at, src, alt = '', sizes, className = 'photo', priority }: PictureProps) {
  if (src) return <Image key={at} data-e={at} src={src} alt={alt} fill sizes={sizes} className={className} priority={priority} />;
  return (
    <span key={at} data-e={at} className="absolute inset-0 block bg-brand">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ie3s-logo.svg" alt="" className="size-full object-contain" />
    </span>
  );
}
