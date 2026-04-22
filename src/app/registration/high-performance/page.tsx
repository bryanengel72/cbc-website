import { ContactCard } from '@/components/ContactCard';

export default function HighPerformancePage() {
  return (
    <div className="flex flex-col w-full">
      {/* Header Banner */}
      <section className="w-full bg-slate-50 border-b py-12 md:py-20 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 uppercase">
          High Performance Athletes
        </h1>
        <p className="mt-4 text-sm md:text-base text-slate-500 max-w-2xl mx-auto uppercase tracking-wide">
          Open to Experienced Rowers and Coxswains (Athletes who have already been on a racing team: Novice, U16, Varsity, and have experience in small boats)
        </p>
        <div className="w-24 h-1 bg-primary mt-8 rounded-full" />
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 max-w-6xl mx-auto">
          {/* Content Column */}
          <div className="flex-1 space-y-10">
            <div className="prose prose-slate max-w-none">
              <p className="text-lg leading-relaxed text-slate-700">
                Welcome back champions! Ready for a great summer on the Norwalk River?! As experienced racers, summer training will provide an opportunity to hone your skills in <strong>smaller boats</strong> while focusing on maintaining and improving individual physical fitness.
              </p>
              <p className="text-slate-600 italic">
                *Athletes will train in sweep, sculling and land based fitness
              </p>
              <p className="text-slate-700">
                In the high performance group you will be training in small boats (athlete needs to have prior small boat experience *contact Coach Liz with questions)
              </p>
              <p className="text-slate-900 font-bold italic mt-6">
                *Athletes can transition into this group as skillset improves
              </p>

              <h2 className="text-2xl font-bold mt-10 mb-4 tracking-tight">SUMMER INFO:</h2>
              <p>
                <a href="#" className="text-blue-500 hover:text-blue-600 font-semibold hover:underline">
                  Register Now for Summer Rowing!
                </a>
              </p>
              <p className="font-semibold text-slate-900 mt-6">
                Boathouse Address: 23 Platt Street Norwalk, CT
              </p>
            </div>

            {/* Pricing / Info Cards */}
            <div className="space-y-4">
              <div className="bg-slate-100 p-6 md:p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg mb-2">DATES</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>Summer Rowing: June 15 – August 7</li>
                  <li>Pre Season: August 24 – August 29</li>
                </ul>
              </div>

              <div className="bg-slate-100 p-6 md:p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg mb-2">TIME</h3>
                <p className="text-slate-700">7am-10am</p>
              </div>

              <div className="bg-slate-100 p-6 md:p-8 rounded-xl border border-slate-200">
                <h3 className="font-bold text-lg mb-2">PRICING OPTIONS</h3>
                <ul className="space-y-1 text-slate-700">
                  <li>Full Summer: <strong>$2100</strong></li>
                  <li>Per Week: <strong>$420</strong></li>
                </ul>
              </div>
            </div>

            <div className="text-sm text-slate-600">
              For more information please e-mail <a href="mailto:info@ctboatclub.org" className="text-blue-500 hover:underline">info@ctboatclub.org</a> or call Head Coach Liz Trond, 203.843.8177
            </div>

            {/* FAQs */}
            <div className="bg-slate-100 p-6 md:p-8 rounded-xl border border-slate-200">
              <h3 className="font-bold text-lg mb-4">FAQ&apos;s:</h3>
              <p className="font-bold text-slate-800 mb-4">What do rowers need to do in order to be prepared for their rowing practice?</p>
              <ul className="space-y-3 text-slate-700">
                <li>– Arrive 5-10 minutes before practice starts.</li>
                <li>– Sun hat, refillable water bottle, sunglasses and sunscreen (are required at every practice)</li>
                <li>– Have a complete meal or healthy snack and be well hydrated before arriving at CBC.</li>
                <li>– Bring running shoes and water bottle for every practice.</li>
                <li>– Wear tight-fitting athletic clothing (to avoid loose clothing getting caught in equipment).</li>
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="sticky top-32">
              <ContactCard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
