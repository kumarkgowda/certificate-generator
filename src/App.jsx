import { useMemo, useRef, useState } from 'react';
import Header from './components/Header';
import CertificateForm from './components/CertificateForm';
import CertificatePreview from './components/CertificatePreview';
import {
  normalizeFullName,
  normalizeUsn,
  validateCertificateInputs,
} from './utils/validation';

function App() {
  const [fullName, setFullName] = useState('');
  const [usn, setUsn] = useState('');
  const [touched, setTouched] = useState({ fullName: false, usn: false });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDetails, setGeneratedDetails] = useState(null);
  const isSubmittingRef = useRef(false);

  const validation = useMemo(
    () => validateCertificateInputs({ fullName, usn }),
    [fullName, usn]
  );

  const handleFullNameChange = (value) => {
    const cleaned = value.replace(/[\r\n\t]+/g, ' ');
    setFullName(cleaned);
    if (!touched.fullName && cleaned.length > 0) {
      setTouched((prev) => ({ ...prev, fullName: true }));
    }
  };

  const handleUsnChange = (value) => {
    const cleaned = normalizeUsn(value);
    setUsn(cleaned);
    if (!touched.usn && cleaned.length > 0) {
      setTouched((prev) => ({ ...prev, usn: true }));
    }
  };

  const handleBlurField = (field) => {
    if (field === 'fullName') {
      setFullName((prev) => normalizeFullName(prev));
    } else if (field === 'usn') {
      setUsn((prev) => normalizeUsn(prev));
    }
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ fullName: true, usn: true });

    const current = validateCertificateInputs({ fullName, usn });
    setFullName(current.normalized.fullName);
    setUsn(current.normalized.usn);

    if (!current.isValid || isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsGenerating(true);
    try {
      await Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise((resolve) => setTimeout(resolve, 250)),
      ]);
      setGeneratedDetails({
        fullName: current.normalized.fullName,
        usn: current.normalized.usn,
      });
    } finally {
      isSubmittingRef.current = false;
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    isSubmittingRef.current = false;
    setFullName('');
    setUsn('');
    setTouched({ fullName: false, usn: false });
    setIsGenerating(false);
    setGeneratedDetails(null);
  };

  return (
    <main className="iridescent-backdrop relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
      {/* Ambient prismatic light orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="animate-ambient absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl"
          style={{ animation: 'ambientDrift 16s ease-in-out infinite' }}
        />
        <div
          className="animate-ambient absolute top-1/4 -right-28 h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-3xl"
          style={{ animation: 'ambientDrift 20s ease-in-out infinite reverse' }}
        />
        <div
          className="animate-ambient absolute -bottom-28 left-1/3 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl"
          style={{ animation: 'ambientDrift 18s ease-in-out infinite' }}
        />
      </div>

      {/* Main Frosted Glass Stage */}
      <div className="prism-sheen relative z-10 w-full max-w-[1160px] rounded-2xl border border-white/85 p-3.5 shadow-[0_28px_80px_-24px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl sm:rounded-3xl sm:p-6 lg:p-7">
        {/* Top Minimal Editorial Bar */}
        <nav
          aria-label="Portal header"
          className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-3.5"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white bg-white/85 shadow-2xs">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-teal-600 via-cyan-500 to-indigo-500" />
            </div>
            <span className="text-xs font-bold tracking-[0.2em] text-slate-800 uppercase">
              GEC Hassan · ECE
            </span>
          </div>

          <div className="hidden items-center gap-6 text-[11px] font-medium tracking-[0.16em] text-slate-600 uppercase md:flex">
            <span>VTU Yashassu</span>
            <span>RTL Modeling &amp; Verification</span>
            <span>2026–27</span>
          </div>

          <span className="rounded-full border border-white/90 bg-white/75 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-slate-700 shadow-2xs backdrop-blur-md">
            Instant Portal
          </span>
        </nav>

        {/* Responsive Split Stage: Stacked on Mobile/Tablet, Side-by-Side on Desktop */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[336px_minmax(0,1fr)] lg:items-start lg:gap-7">
          <div className="min-w-0 rounded-2xl border border-white/85 bg-white/65 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_32px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-5">
            <Header />
            <CertificateForm
              fullName={fullName}
              usn={usn}
              errors={validation.errors}
              touched={touched}
              isValid={validation.isValid}
              isGenerating={isGenerating}
              onFullNameChange={handleFullNameChange}
              onUsnChange={handleUsnChange}
              onBlurField={handleBlurField}
              onSubmit={handleSubmit}
            />
          </div>

          <CertificatePreview
            generatedDetails={generatedDetails}
            isGenerating={isGenerating}
            onReset={handleReset}
          />
        </div>

        {/* Footer with College Attribution & Author */}
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 pt-3.5 text-[11px] font-medium tracking-wider text-slate-600">
          <span>
            Government Engineering College, Hassan · Dept. of ECE
          </span>
          <span>
            Built by Kushi K A
          </span>
        </footer>
      </div>
    </main>
  );
}

export default App;
