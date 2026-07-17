import Image from 'next/image';
import { Partner } from '@/types/partner';

interface PartnerCloudProps {
  partners: Partner[];
}

export default function PartnerCloud({ partners }: PartnerCloudProps) {
  return (
    <div className="mt-20 pt-16 w-full animate-fade-in-up">
      <div className="flex flex-col items-center">
        {/* Compact Logo Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 mb-10 overflow-hidden">
          {partners.map((partner) => (
            <a
              key={partner.id}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-16 w-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 ease-in-out"
              title={partner.name}
            >
              <div className="relative w-full h-full flex items-center justify-center group-hover:scale-110 transition-transform duration-700 ease-in-out">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                />
              </div>
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}
