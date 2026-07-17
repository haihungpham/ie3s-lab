import Link from 'next/link';
import Image from 'next/image';
import { Person } from '@/types/person';

interface NewsRowProps {
  item: {
    id: string;
    title: string;
    slug: string;
    date: string;
    category: string;
    authorId?: string;
  };
  author?: Person;
}

export default function NewsRow({ item, author }: NewsRowProps) {
  const formattedDate = new Date(item.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).toUpperCase();

  return (
    <Link 
      href={`/news/${item.slug}`} 
      className="group flex flex-col md:flex-row items-center justify-between py-6 border-b border-border-subtle hover:bg-surface-subtle px-6 transition-all duration-300"
    >
      {/* Left: Title */}
      <div className="flex-grow min-w-0 pr-8">
        <h3 className="text-[18px] font-bold text-brand group-hover:text-black transition-colors truncate tracking-tight">
          {item.title}
        </h3>
      </div>

      {/* Middle/Right: Metadata */}
      <div className="flex items-center gap-8 mt-4 md:mt-0 shrink-0">
        {/* Author Avatar & Name (Aligned) */}
        <div className="hidden sm:flex items-center gap-3 w-40 shrink-0">
           {author && (
             <>
               <div className="relative w-6 h-6 rounded-full overflow-hidden border border-border-subtle grayscale group-hover:grayscale-0 transition-all shrink-0">
                  <Image 
                    src={author.cover_image}
                    alt={author.name}
                    fill
                    className="object-cover"
                  />
               </div>
               <span className="text-[10px] font-mono font-bold text-zinc-400 group-hover:text-brand transition-colors truncate">
                 {author.name.split(' ').pop()}
               </span>
             </>
           )}
        </div>

        {/* Category Pill */}
        <div className="w-28 flex justify-center shrink-0">
          <span className="px-3 py-1 border border-border-subtle rounded-full text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest group-hover:border-brand/40 group-hover:text-brand transition-all">
            {item.category}
          </span>
        </div>

        {/* Monospace Date */}
        <span className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-widest w-28 text-right shrink-0">
          {formattedDate}
        </span>
      </div>
    </Link>
  );
}
