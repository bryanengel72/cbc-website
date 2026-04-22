import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const navLinks = [
    { name: 'About', href: '#' },
    { name: 'Registration', href: '/registration' },
    { name: 'Programs', href: '#' },
    { name: 'Calendar', href: '#' },
    { name: 'Resources', href: '#' },
    { name: 'Donate', href: '#' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/80 backdrop-blur-xl supports-[backdrop-filter]:bg-black/60 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay pointer-events-none" />
      <div className="container relative mx-auto flex h-24 items-center justify-between px-6">
        {/* Logo Area */}
        <div className="flex flex-col items-center justify-center">
          <Link href="/" className="flex flex-col items-center group">
            {/* Minimalist Tech Logo Placeholder */}
            <div className="relative flex items-center justify-center w-14 h-14 mb-1">
              <div className="absolute w-1.5 h-10 bg-primary rotate-45 transform origin-center shadow-[0_0_15px_rgba(57,255,20,0.8)] group-hover:rotate-90 transition-all duration-500 ease-[cubic-bezier(0.87,0,0.13,1)]"></div>
              <div className="absolute w-1.5 h-10 bg-primary -rotate-45 transform origin-center shadow-[0_0_15px_rgba(57,255,20,0.8)] group-hover:rotate-0 transition-all duration-500 ease-[cubic-bezier(0.87,0,0.13,1)]"></div>
              <span className="relative z-10 font-black text-xl bg-black px-1 text-white tracking-widest">CBC</span>
            </div>
            <span className="text-[10px] font-black tracking-[0.3em] text-primary uppercase hidden sm:inline-block drop-shadow-[0_0_5px_rgba(57,255,20,0.5)]">
              Connecticut Boat Club
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-bold tracking-widest uppercase transition-colors text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary shadow-[0_0_10px_rgba(57,255,20,1)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden relative z-10">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-primary transition-colors">
            <Menu className="h-7 w-7" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
      </div>
      {/* Neon glowing bottom accent bar */}
      <div className="h-[2px] w-full bg-primary shadow-[0_0_20px_rgba(57,255,20,1)] relative z-20" />
    </header>
  );
}
