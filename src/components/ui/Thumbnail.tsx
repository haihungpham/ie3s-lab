import Image from 'next/image';
import LogoMark from '@/components/ui/LogoMark';

/** Small picture beside a list entry. Entries without a picture show the lab's mark. */
export default function Thumbnail({ src }: { src?: string }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-md bg-brand sm:aspect-square sm:self-start">
      {src ? (
        <Image src={src} alt="" fill sizes="(max-width: 640px) 100vw, 160px" className="photo" />
      ) : (
        <span aria-hidden="true"><LogoMark className="size-full" /></span>
      )}
    </div>
  );
}
