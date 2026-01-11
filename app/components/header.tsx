import Link from 'next/link';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Sparkles className="h-6 w-6 text-sky-600" />
          <span>SparkleNest</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/services" className="text-sm hover:text-sky-600 transition-colors">
            Services
          </Link>
          <Link href="/pricing" className="text-sm hover:text-sky-600 transition-colors">
            Pricing
          </Link>
          <Link href="/faq" className="text-sm hover:text-sky-600 transition-colors">
            FAQ
          </Link>
          <Link href="/contact" className="text-sm hover:text-sky-600 transition-colors">
            Contact
          </Link>
          <Button asChild>
            <Link href="/book">Book Now</Link>
          </Button>
        </nav>

        <div className="md:hidden">
          <Button asChild variant="outline" size="sm">
            <Link href="/book">Book</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
