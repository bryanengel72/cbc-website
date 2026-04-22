import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-[#030303] border-t border-white/5 mt-auto relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      <div className="container mx-auto py-16 px-4 flex flex-col items-center justify-center text-center space-y-8">
        <div className="relative flex items-center justify-center w-14 h-14">
          <div className="absolute w-1.5 h-10 bg-primary rotate-45 transform origin-center shadow-[0_0_15px_rgba(57,255,20,0.5)]"></div>
          <div className="absolute w-1.5 h-10 bg-primary -rotate-45 transform origin-center shadow-[0_0_15px_rgba(57,255,20,0.5)]"></div>
          <span className="relative z-10 font-black text-xl bg-[#030303] px-1 text-white tracking-widest">CBC</span>
        </div>
        
        <div className="text-xs tracking-[0.2em] font-medium text-slate-400 space-y-3 uppercase">
          <p className="hover:text-white transition-colors cursor-default">23 PLATT STREET, NORWALK, CT 06855 <span className="mx-2 text-primary">|</span> 203.843.8177</p>
          <p>© {new Date().getFullYear()} CONNECTICUT BOAT CLUB. ALL RIGHTS RESERVED.</p>
        </div>
        
        <div className="flex gap-8 mt-4">
          <Link href="/privacy" className="text-[10px] tracking-widest font-bold uppercase text-slate-500 hover:text-primary transition-colors hover:drop-shadow-[0_0_5px_rgba(57,255,20,0.5)]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-[10px] tracking-widest font-bold uppercase text-slate-500 hover:text-primary transition-colors hover:drop-shadow-[0_0_5px_rgba(57,255,20,0.5)]">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
