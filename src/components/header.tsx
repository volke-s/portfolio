
import Link from 'next/link';
import { Code2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Code2 className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold">Portfolio</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/#portfolio" className="transition-colors hover:text-primary">
            Portfolio
          </Link>
          <Link href="/#skills" className="transition-colors hover:text-primary">
            Skills
          </Link>
          <Link href="/cv" className="transition-colors hover:text-primary">
            CV
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
