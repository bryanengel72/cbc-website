import Link from 'next/link';
import { ContactCard } from '@/components/ContactCard';
import { Sun, Flower2, Trophy, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function RegistrationPage() {
  const programs = [
    {
      title: 'Summer Rowing',
      description: 'Stay on the water all summer. Perfect for maintaining fitness and honing skills in smaller boats during the off-season.',
      icon: <Sun className="w-8 h-8 text-white" />,
      href: '/registration/summer',
      color: 'from-neutral-800 to-neutral-900',
      border: 'hover:border-white/30',
      features: ['June – August Schedule', 'Small Boat Training', 'Open to all skill levels']
    },
    {
      title: 'Spring Rowing',
      description: 'The premier racing season. Join the team as we prepare for regional and national championships.',
      icon: <Flower2 className="w-8 h-8 text-white" />,
      href: '/registration/spring',
      color: 'from-neutral-800 to-neutral-900',
      border: 'hover:border-white/30',
      features: ['Competitive Racing', 'Travel to Regattas', 'Daily Practice Schedule']
    },
    {
      title: 'High Performance Athletes',
      description: 'Designed for experienced racers looking to train intensely in sweep and sculling boats to prepare for elite competition.',
      icon: <Trophy className="w-8 h-8 text-black" />,
      href: '/registration/high-performance',
      color: 'from-primary to-emerald-500',
      border: 'hover:border-primary shadow-[0_0_15px_rgba(57,255,20,0.2)]',
      features: ['Varsity Level Training', 'Focus on Technique', 'Invitation/Experience Required']
    }
  ];

  return (
    <div className="flex flex-col w-full bg-[#030303] text-white overflow-x-hidden">
      {/* Header Banner */}
      <section className="relative w-full bg-black py-20 md:py-32 flex flex-col items-center justify-center text-center px-4 overflow-hidden border-b border-white/5 animate-fadeIn">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-0" />
        
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-white uppercase mb-6 drop-shadow-lg animate-fadeInDown">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">Path</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 font-medium tracking-wide leading-relaxed max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '200ms' }}>
            Whether you&apos;re brand new to the sport or preparing for collegiate recruiting, we have a seat for you. Select your program below to view details and register.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative z-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-7xl mx-auto">
          {/* Options Column */}
          <div className="flex-1 space-y-8">
            <div className="grid grid-cols-1 gap-6">
              {programs.map((program, index) => (
                <div key={program.title} className="animate-fadeInLeft" style={{ animationDelay: `${index * 150 + 300}ms` }}>
                  <Link href={program.href} className="group block">
                    <Card className={`relative overflow-hidden bg-[#0a0a0b] shadow-2xl transition-all duration-500 transform group-hover:-translate-x-2 border border-white/5 ${program.border} rounded-none h-full`}>
                      <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-primary to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(57,255,20,0.8)]" />
                      
                      <CardContent className="p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-8 border-l-2 border-transparent group-hover:border-primary transition-colors">
                        <div className={`shrink-0 p-5 bg-gradient-to-br ${program.color} shadow-inner skew-x-[-10deg]`}>
                          <div className="skew-x-[10deg]">
                            {program.icon}
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <h2 className="text-2xl md:text-3xl font-black tracking-widest uppercase text-white mb-3 group-hover:text-primary transition-colors drop-shadow-md">
                            {program.title}
                          </h2>
                          <p className="text-neutral-400 leading-relaxed mb-6 font-medium">
                            {program.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-4">
                            {program.features.map((feature, i) => (
                              <div key={i} className="flex items-center text-sm font-bold tracking-wide uppercase text-neutral-500">
                                <CheckCircle2 className="w-4 h-4 mr-2 text-primary" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="shrink-0 mt-6 md:mt-0">
                          <div className="inline-flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 text-neutral-500 group-hover:bg-primary group-hover:border-primary group-hover:text-black transition-all duration-300 shadow-sm group-hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] group-hover:scale-110 skew-x-[-10deg]">
                            <ArrowRight className="w-6 h-6 skew-x-[10deg]" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-[350px] shrink-0 animate-fadeInRight" style={{ animationDelay: '800ms' }}>
            <div className="sticky top-32">
              <ContactCard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
