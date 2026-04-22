export function ContactCard() {
  return (
    <div className="bg-slate-50 rounded-2xl p-6 border shadow-sm flex flex-col items-center text-center space-y-6">
      <h3 className="text-xl font-bold tracking-tight">CONTACT US</h3>
      <p className="text-sm text-slate-600 leading-relaxed">
        We invite you to come visit the boathouse and meet the team! Please email{' '}
        <a href="mailto:info@ctboatclub.org" className="text-blue-500 font-medium hover:underline">
          info@ctboatclub.org
        </a>{' '}
        to schedule a visit and to ask any questions you may have.
      </p>
      <p className="text-sm font-semibold text-slate-800">
        We look forward to rowing with you!
      </p>
      
      {/* Oval Image Container */}
      <div className="w-full max-w-[280px] aspect-[4/3] rounded-[50%] overflow-hidden relative shadow-inner mt-4 border-4 border-white">
        <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
          <span className="text-xs text-slate-400">Image Placeholder</span>
        </div>
        {/* We would use next/image here if we had the actual image */}
        {/* <Image src="/images/team.jpg" alt="Team" fill className="object-cover" /> */}
      </div>
    </div>
  );
}
