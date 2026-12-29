import Link from 'next/link';
import LogoMark from '@/components/ui/LogoMark';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { name: 'About the lab', href: '/about' },
      { name: 'Team', href: '/team' },
      { name: 'Projects', href: '/projects' },
      { name: 'Publications', href: '/publications' },
      { name: 'News', href: '/news' },
    ],
  },
  {
    title: 'Education',
    links: [
      { name: 'Courses', href: '/courses' },
      { name: 'Open positions', href: '/positions' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { name: 'Get involved', href: '/get-involved' },
      { name: 'Contact', href: '/connect' },
      { name: 'Portal', href: '/portal' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="container-page py-14 md:py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="col-span-2 space-y-5 md:col-span-6">
            <Link href="/" className="inline-flex items-center gap-3 text-h3 font-semibold">
              {/* Enlarged a little so the logo file's pale edge is cut off on navy */}
              <span className="size-10 overflow-hidden rounded-sm"><LogoMark className="size-full scale-110" /></span>
              <span>I&#x2011;E³S Lab</span>
            </Link>
            <p className="max-w-[44ch] text-small text-white/75">
              Integrated engineering for energy &amp; environmental systems.
              Bridging academic frontier with industrial implementation.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="md:col-span-2">
              <p className="mb-3 text-small font-semibold">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-small text-white/75 hover:text-white hover:underline">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-12 border-t border-white/15 pt-6 text-meta text-white/70">
          © {new Date().getFullYear()} I&#x2011;E³S Laboratory, VinUni Center for Environmental Intelligence
        </p>
      </div>
    </footer>
  );
}
