import Link from 'next/link';
import Image from 'next/image';
import { Person } from '@/types/person';

interface NewsCardProps {
  item: {
    id: string;
    title: string;
    summary: string;
    slug: string;
    date: string;
    category: string;
    image: string;
  };
  author?: Person;
}

export default function NewsCard({ item, author }: NewsCardProps) {
  const formattedDate = new Date(item.date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).toUpperCase();

  return (
    <Link 
      href={`/news/${item.slug}`} 
      className="tech-card group flex flex-col h-full hover:bg-surface-subtle transition-all duration-500"
    >
      {/* Top: Image Aspect */}
      <div className="relative aspect-video overflow-hidden border-b border-border-subtle grayscale group-hover:grayscale-0 transition-all duration-1000">
        <Image 
          src={item.image} 
          alt={item.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        {/* Category Floating Pill */}
        <div className="absolute top-4 left-4">
           <span className="tech-tag bg-white shadow-sm font-mono text-[9px]">
             {item.category}
           </span>
        </div>
      </div>

      {/* Bottom: Info Metadata */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex justify-between items-center mb-4">
             <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
               {formattedDate}
             </span>
             {author && (
               <div className="flex items-center gap-2">
                  <div className="relative w-5 h-5 rounded-full overflow-hidden border border-border-subtle shrink-0">
                     <Image 
                       src={author.cover_image}
                       alt={author.name}
                       fill
                       className="object-cover"
                     />
                  </div>
               </div>
             )}
          </div>
          <h3 className="text-[18px] font-bold text-brand leading-snug tracking-tight mb-4 group-hover:text-black transition-colors">
            {item.title}
          </h3>
          <p className="text-zinc-500 text-sm font-medium leading-relaxed line-clamp-3 ">
            {item.summary}
          </p>
        </div>

        <div className="pt-6 border-t border-border-subtle mt-6 flex justify-end">
           <span className="text-[10px] font-mono font-bold text-brand uppercase tracking-widest group-hover:translate-x-1 transition-transform">
             Read Full Entry →
           </span>
        </div>
      </div>
    </Link>
  );
}
