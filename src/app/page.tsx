import Link from 'next/link';
import { Target, Heart, MessageSquare, Newspaper, ArrowRight, Trophy, Users, Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  const stats = [
    { value: '1ST', label: 'ALL-GIRLS CLUB IN THE NORTHEAST', icon: <Star className="w-6 h-6 text-primary" /> },
    { value: 'ELITE', label: 'NATIONAL-LEVEL COMPETITION', icon: <Trophy className="w-6 h-6 text-primary" /> },
    { value: '100%', label: 'COMMITMENT TO EXCELLENCE', icon: <Users className="w-6 h-6 text-primary" /> },
  ];

  return (
    <div className="flex flex-col w-full bg-[#030303] text-white selection:bg-primary selection:text-black overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative w-full h-[850px] flex items-center justify-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#050505]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-[#030303] to-black opacity-90 animate-pulse" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay" />
          <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent -rotate-12 transform scale-150 opacity-20 animate-fadeInLeft" />
          <div className="absolute bottom-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent rotate-12 transform scale-150 opacity-20 animate-fadeInRight" />
        </div>

        <div className="relative z-10 container px-4 mx-auto text-center flex flex-col items-center mt-12">
          <span className="inline-flex items-center gap-3 py-1.5 px-5 border border-primary/50 bg-black/50 backdrop-blur-md text-xs font-black mb-10 tracking-[0.3em] uppercase text-primary shadow-[0_0_15px_rgba(57,255,20,0.3)] skew-x-[-10deg] animate-fadeInDown">
            <span className="relative flex h-2 w-2 skew-x-[10deg]">
              <span className="animate-ping absolute inline-flex h-full w-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 bg-primary"></span>
            </span>
            <span className="skew-x-[10deg]">Connecticut Boat Club</span>
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 tracking-tighter max-w-6xl leading-[0.9] mb-8 drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] uppercase animate-zoomIn">
            Forge Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Legacy.</span>
          </h1>
          <p className="text-lg md:text-2xl text-neutral-400 max-w-3xl mb-14 font-medium leading-relaxed tracking-wide animate-fadeInUp animate-delay-[300ms]">
            The Northeast&apos;s premier all-girls rowing club. We build absolute champions on the water and dominant leaders in life.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 animate-fadeInUp animate-delay-[600ms]">
            <Link href="/registration" className="group relative inline-flex items-center justify-center h-14 px-10 text-sm font-black tracking-widest uppercase bg-primary text-black transition-all hover:bg-white skew-x-[-10deg] overflow-hidden">
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative flex items-center skew-x-[10deg] z-10">
                Start Your Journey
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <Link href="/programs" className="group inline-flex items-center justify-center h-14 px-10 text-sm font-black tracking-widest uppercase bg-transparent text-white border border-white/20 hover:border-primary hover:text-primary transition-all skew-x-[-10deg]">
              <span className="skew-x-[10deg]">Discover Programs</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-20 border-b border-white/10 bg-black">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} variant="fade-up" delay={i * 150} className="py-16 px-8">
                <div className="flex flex-col items-center justify-center text-center group hover:bg-white/5 transition-colors">
                  <div className="mb-6 transform group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(57,255,20,0.8)] transition-all duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tighter">{stat.value}</div>
                  <div className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] group-hover:text-primary transition-colors">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Content Cards Section */}
      <section className="py-24 md:py-32 bg-[#050505] relative border-b border-white/10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
        <div className="container px-4 mx-auto relative z-10">

          <ScrollReveal variant="blur-in" className="max-w-4xl mx-auto text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-white uppercase">
              More Than A Team.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">A Sisterhood.</span>
            </h2>
            <p className="text-xl text-neutral-400 leading-relaxed font-medium tracking-wide">
              Designed to unite the region&apos;s most fiercely competitive athletes. Relentless competition on the water, unbreakable support on land.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">

            {/* Mission Card */}
            <ScrollReveal variant="fade-right" delay={0}>
              <Card className="bg-[#0a0a0b] border border-white/5 shadow-2xl rounded-none h-full">
                <div className="h-1 w-full bg-gradient-to-r from-primary to-emerald-400" />
                <CardContent className="p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-black/50 border border-white/5">
                      <Target className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-black text-xl tracking-widest uppercase text-white">Our Mission</h3>
                      <p className="text-xs text-neutral-500 tracking-widest uppercase mt-1">You are at the center of all we do</p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {[
                      'To empower YOU to be authentic, confident, resilient, and know your self-worth.',
                      'To feel a bond with a team that values, whole heartily supports, welcomes, embraces, and challenges YOU in all of your unique ways.',
                      'To challenge YOU to take a risk and come have fun with the girls that will most likely be your lifelong friends.',
                      'To impact you in a way where you ultimately learn at least one new thing about yourself as YOU continue your development into the best version of yourself.',
                      'To cheer YOU on as you develop a new skill in rowing, regardless of how big or small.',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-neutral-300 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>

            {/* Core Values Card */}
            <ScrollReveal variant="fade-left" delay={100}>
              <Card className="bg-[#0a0a0b] border border-white/5 shadow-2xl rounded-none h-full">
                <div className="h-1 w-full bg-gradient-to-r from-primary to-emerald-400" />
                <CardContent className="p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-black/50 border border-white/5">
                      <Heart className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-black text-xl tracking-widest uppercase text-white">Core Values</h3>
                      <p className="text-xs text-neutral-500 tracking-widest uppercase mt-1">What we stand for</p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    {[
                      { value: 'Excellence', desc: 'We hold ourselves to the highest standard — on the water, in the classroom, and in our community.' },
                      { value: 'Resilience', desc: 'We embrace adversity. Every setback is an opportunity to grow stronger and more determined.' },
                      { value: 'Sisterhood', desc: 'We show up for each other unconditionally. Our bond off the water is what makes us unstoppable on it.' },
                      { value: 'Inclusivity', desc: 'CBC was built to welcome every girl who wants to row — regardless of experience, background, or hometown.' },
                      { value: 'Integrity', desc: 'We compete with honesty and hold ourselves accountable to the values of sport and each other.' },
                    ].map(({ value, desc }) => (
                      <div key={value} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-primary flex-shrink-0" />
                        <div>
                          <span className="text-sm font-black text-primary uppercase tracking-wider">{value} </span>
                          <span className="text-sm text-neutral-400 leading-relaxed">— {desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            {/* Voices Card */}
            <ScrollReveal variant="fade-right" delay={150}>
              <Card className="bg-[#0a0a0b] border border-white/5 shadow-2xl rounded-none h-full">
                <div className="h-1 w-full bg-gradient-to-r from-primary to-emerald-400" />
                <CardContent className="p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-black/50 border border-white/5">
                      <MessageSquare className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-black text-xl tracking-widest uppercase text-white">Voices of CBC</h3>
                      <p className="text-xs text-neutral-500 tracking-widest uppercase mt-1">From our athletes &amp; families</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {[
                      { quote: "CBC didn't just teach me how to row — it taught me who I am. The friendships I made here will last a lifetime.", name: 'Sophie B.', role: 'Varsity Captain' },
                      { quote: "Coming in with zero experience, I was nervous. The girls made me feel like I belonged from day one. Now I can't imagine my life without this team.", name: 'Reagan W.', role: 'Athlete' },
                      { quote: "Watching my daughter grow in confidence, strength, and grace through CBC has been one of the most rewarding experiences of our family's life.", name: 'CBC Parent', role: '' },
                    ].map(({ quote, name, role }, i) => (
                      <blockquote key={i} className="border-l-2 border-primary/40 pl-4">
                        <Quote className="w-4 h-4 text-primary/50 mb-2" />
                        <p className="text-sm text-neutral-300 leading-relaxed italic">&ldquo;{quote}&rdquo;</p>
                        <footer className="mt-2 text-xs text-neutral-500 font-bold uppercase tracking-wider">
                          — {name}{role ? `, ${role}` : ''}
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            {/* News Card */}
            <ScrollReveal variant="fade-left" delay={200}>
              <Card className="bg-[#0a0a0b] border border-white/5 shadow-2xl rounded-none h-full">
                <div className="h-1 w-full bg-gradient-to-r from-primary to-emerald-400" />
                <CardContent className="p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-black/50 border border-white/5">
                      <Newspaper className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-black text-xl tracking-widest uppercase text-white">The Latest</h3>
                      <p className="text-xs text-neutral-500 tracking-widest uppercase mt-1">News &amp; updates</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="border border-white/5 p-5 hover:border-primary/30 transition-colors group">
                      <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">July 1, 2025</p>
                      <h4 className="text-white font-black text-base uppercase tracking-wide mb-3 group-hover:text-primary transition-colors">
                        Silver Medals at USRowing Nationals
                      </h4>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        CBC qualified 6 boats at USRowing Nationals 2025. The Varsity 4- earned silver in the A Final, with outstanding performances across all six events.
                      </p>
                      <Link href="/news" className="inline-flex items-center gap-2 mt-4 text-xs font-black uppercase tracking-widest text-primary hover:text-white transition-colors">
                        Read Full Story <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="border border-white/5 p-5 hover:border-primary/30 transition-colors">
                      <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">Spring 2026</p>
                      <h4 className="text-white font-black text-base uppercase tracking-wide mb-3">
                        Spring &amp; Summer Registration Now Open
                      </h4>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        CBC is welcoming new athletes! Open to all girls grades 6–12 with no prior experience required. Join us on the water this season.
                      </p>
                      <Link href="/registration" className="inline-flex items-center gap-2 mt-4 text-xs font-black uppercase tracking-widest text-primary hover:text-white transition-colors">
                        Register Now <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none" />
        <div className="container px-4 mx-auto text-center relative z-10">
          <ScrollReveal variant="scale-in">
            <h2 className="text-5xl md:text-8xl font-black text-black mb-8 tracking-tighter uppercase drop-shadow-md">
              Ready To Dominate?
            </h2>
            <p className="text-xl md:text-2xl text-black/80 font-bold max-w-3xl mx-auto mb-14 leading-relaxed tracking-wide">
              Registration is now open for athletes in grades 6-12. Claim your seat in the fastest boats in the Northeast.
            </p>
            <Link href="/registration" className="group relative inline-flex items-center justify-center h-16 px-12 text-lg font-black tracking-widest uppercase bg-black text-white hover:text-black shadow-2xl transition-all skew-x-[-10deg] overflow-hidden border border-black hover:border-transparent">
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative flex items-center skew-x-[10deg] z-10">
                Join The Legacy
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
