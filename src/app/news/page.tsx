import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewsPage() {
  return (
    <article className="w-full bg-white">
      {/* Article Header */}
      <header className="container mx-auto px-4 py-16 md:py-24 max-w-4xl text-center">
        <Link href="/news" className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to News
        </Link>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
          SILVER MEDALS AT USROWING NATIONALS!
        </h1>
        <div className="flex items-center justify-center gap-2 text-sm text-slate-500 font-medium">
          <time dateTime="2025-07-01">July 1, 2025</time>
          <span>&bull;</span>
          <span className="text-primary">News</span>
        </div>
      </header>

      {/* Featured Image */}
      <div className="container mx-auto px-4 max-w-5xl mb-16">
        <div className="w-full aspect-video bg-slate-100 rounded-3xl overflow-hidden relative shadow-lg border border-slate-200">
          <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
            <span className="text-sm text-slate-400 font-medium">Image Placeholder (USRowing Nationals Team Photo)</span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div className="container mx-auto px-4 max-w-3xl pb-24">
        <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80 leading-relaxed">
          <p>
            USRowing Nationals 2025 wrapped up on Sunday June 15th with an outstanding performance across the board by the River Rats! While the weather was spotty the Nationals organizers did an incredible job finding a way to continue the big stage racing.
          </p>

          <p>
            CBC qualified 6 boats, each in a different event. The 4- was a completely new crew of girls with the exception of Sophie Bell (whom was in the 4- boat in 2024 where the boat won gold medals). With captain Bell (returning champion, familiar with the event) leading the crew from the bow the crew had great races across the board. Reagan Weneck stroked the boat fearlessly, followed by Layla Sisca, and Camilla Calderwood in 2 seat. The straight four finished in second place at the A Final and were all smiles, super proud of all of their hard work!
          </p>

          <p>
            The teams youngest gals were the U16 4x+ led by coxswain, Mishi Khamish from Staples High School. Stern pair was a returning duo from last years event, LeeLee Alix and Emily Goertel. With bow pair being Catherine Parent and Kate Surette (whom finished her novice season in the spring!). Khamish&apos;s boat finished 5th in the country on the grand stage of the A final. It sure was a nail biter at the finish line as a photo finish took place with both CBC and Parati&apos;s boats within a second of finishing in 3rd place.
          </p>

          <p>
            It was a great 6th in the nation finish for the U17 4x! The boat was led by Westport&apos;s Skye Coats, New Canaan&apos;s Leighton Busby in 3 seat, in 2 seat Darien&apos;s Brooke LeBaron, and bowed by Noelle Basta of Stamford. This diverse Fairfield County representation was exciting to see blend together and perform as outstanding as they did. The girls worked so hard all season and deserved to be top 10 in the country.
          </p>

          <p>
            Under primarily coach Steve Baranoski&apos;s leadership, the club&apos;s V4x also had a great nationals experience! The crew finished 8th in the country, 2 seconds behind 7th place finisher. It was a tight race as 9th place finisher, Nereid finished with a time difference of .8 behind the CBC boat led by Captain, Iso McCoy in bow seat. Christina Charnin rowed in 2 seat, Charlotte Mickelborough (3 seat), and stroked by Sophia Dranchak.
          </p>

          <p>
            A crew primarily of rising seniors earned their seats in the 2V4x event. Sophia Kearns sat in stroke seat, followed by Alex Maniatty in 3 seat, Holly Hulme in 2 seat and Tanaya Dixit in bow seat. Their finals race didn&apos;t require a photo finish but that doesn&apos;t mean that it wasn&apos;t a strong race/battle down the course. Baranoski&apos;s boat fought off the start line and hung in the race, pushing themselves to new limits and learning new skills in racing at the Nationals level.
          </p>

          <p>
            The Varsity 4+ event is one of the toughest events to race in at Nationals (in my opinion). Head Coach Liz Trond and Steve Baranoski put together an incredible 4+ to race this challenging event. Coxswain, Allison Murray steered and instructed the boat down the course. Murray had her close friend, Kam Morgenstern in bow, Katie Estabrook in 2 seat, Ohio State commit Avril MacHale in 3 seat, and stroking the boat was Norah Surette. The crew finished 22nd in the country, ahead of local competitor, Row America Rye.
          </p>

          <p>
            The club is so proud of all of the girls that raced at Nationals and the girls that stayed home and continued training. Summer Camps are running all summer long so don&apos;t forget to sign up!
          </p>

          <p className="font-bold text-slate-900 mt-8">
            Congrats to the River Rats and to all crews at USRowing Nationals 2025!
          </p>
        </div>
        
        <hr className="my-12 border-slate-200" />
      </div>
    </article>
  );
}
