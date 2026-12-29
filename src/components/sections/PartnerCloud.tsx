import Image from 'next/image';
import { Partner } from '@/types/partner';

interface PartnerCloudProps {
  partners: Partner[];
}

export default function PartnerCloud({ partners }: PartnerCloudProps) {
  return (
    <section className="border-b border-border-subtle bg-white">
      <div className="container-page grid items-center gap-x-12 gap-y-6 py-10 lg:grid-cols-12">
        <h2 className="text-h3 lg:col-span-2">Partners</h2>
        <ul className="grid grid-cols-3 items-center gap-x-8 gap-y-6 md:grid-cols-6 lg:col-span-10">
          {partners.map((partner) => (
            <li key={partner.id}>
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-14 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
              >
                <Image src={partner.logo} alt={partner.name} fill sizes="180px" className="object-contain" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
