function Header() {
  return (
    <header className="mb-6 text-left">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-slate-600 uppercase shadow-2xs backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
        <span>01 · Participant Details</span>
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[30px] sm:leading-[1.15]">
        Certificate Generator
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Enter your details to get your certificate
      </p>
    </header>
  );
}

export default Header;
