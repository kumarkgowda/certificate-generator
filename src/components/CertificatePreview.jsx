import { useRef, useState } from 'react';
import Certificate from './Certificate';

function CertificatePreview({
  generatedDetails,
  isGenerating,
  onReset,
}) {
  const certificateRef = useRef(null);
  const isDownloadingRef = useRef(false);
  const [downloadingType, setDownloadingType] = useState(null);
  const [exportError, setExportError] = useState('');

  const handleDownload = async (type) => {
    if (!certificateRef.current || !generatedDetails || isDownloadingRef.current) return;

    isDownloadingRef.current = true;
    setExportError('');
    setDownloadingType(type);
    try {
      const { downloadCertificatePdf, downloadCertificatePng } = await import(
        '../utils/generateCertificate'
      );
      if (type === 'pdf') {
        await downloadCertificatePdf(certificateRef.current, generatedDetails.usn);
      } else {
        await downloadCertificatePng(certificateRef.current, generatedDetails.usn);
      }
    } catch {
      setExportError(
        type === 'pdf'
          ? 'Could not generate the PDF right now. Please try again or use Download PNG.'
          : 'Could not generate the PNG right now. Please try again.'
      );
    } finally {
      isDownloadingRef.current = false;
      setDownloadingType(null);
    }
  };

  return (
    <section
      aria-label="Certificate preview"
      aria-live="polite"
      className="flex min-w-0 w-full flex-col rounded-2xl border border-white/85 bg-white/55 p-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_36px_-18px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:p-5"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-slate-700 uppercase shadow-2xs">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              generatedDetails ? 'bg-emerald-600' : 'bg-slate-500'
            }`}
            aria-hidden="true"
          />
          <span>02 · Live Preview</span>
        </div>

        <span className="rounded-full border border-slate-200/80 bg-white/75 px-3 py-1 text-[11px] font-medium tracking-wider text-slate-600 uppercase">
          A4 Landscape · High-Res
        </span>
      </div>

      {isGenerating ? (
        <div className="flex min-h-[240px] aspect-[1123/794] w-full flex-col items-center justify-center gap-3 rounded-xl border border-white/80 bg-white/65 p-6 text-center backdrop-blur-md sm:min-h-0">
          <div className="relative flex h-12 w-12 items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full bg-cyan-400/25"
            />
            <span
              aria-hidden="true"
              className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-800"
            />
          </div>
          <p className="text-sm font-medium text-slate-700">
            Generating your certificate...
          </p>
        </div>
      ) : generatedDetails ? (
        <div className="min-w-0 space-y-4 animate-[fadeIn_240ms_ease-out]">
          <Certificate
            ref={certificateRef}
            fullName={generatedDetails.fullName}
            usn={generatedDetails.usn}
          />

          {exportError && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/90 px-4 py-2.5 text-xs font-medium text-rose-700"
            >
              <span>{exportError}</span>
              <button
                type="button"
                onClick={() => setExportError('')}
                className="shrink-0 rounded-md px-2 py-0.5 text-rose-700 underline hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                disabled={Boolean(downloadingType)}
                onClick={() => handleDownload('pdf')}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-0.5 hover:bg-slate-800 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none sm:w-auto"
              >
                {downloadingType === 'pdf' ? (
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.614L6.295 8.235a.75.75 0 1 0-1.09 1.03l4.25 4.5a.75.75 0 0 0 1.09 0l4.25-4.5a.75.75 0 0 0-1.09-1.03l-2.955 3.129V2.75Z" />
                    <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
                  </svg>
                )}
                <span>{downloadingType === 'pdf' ? 'Exporting PDF...' : 'Download PDF'}</span>
              </button>

              <button
                type="button"
                disabled={Boolean(downloadingType)}
                onClick={() => handleDownload('png')}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white/85 px-6 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {downloadingType === 'png' ? (
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-800"
                  />
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-teal-700">
                    <path
                      fillRule="evenodd"
                      d="M1 5.25A2.25 2.25 0 0 1 3.25 3h13.5A2.25 2.25 0 0 1 19 5.25v9.5A2.25 2.25 0 0 1 16.75 17H3.25A2.25 2.25 0 0 1 1 14.75v-9.5Zm1.5 5.81v3.69c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75v-2.69l-2.22-2.219a.75.75 0 0 0-1.06 0l-1.91 1.909.47.47a.75.75 0 1 1-1.06 1.06L6.53 8.091a.75.75 0 0 0-1.06 0l-2.97 2.97ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
                <span>{downloadingType === 'png' ? 'Exporting PNG...' : 'Download PNG'}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={Boolean(downloadingType)}
              onClick={onReset}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full border border-transparent bg-slate-900/5 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path
                  fillRule="evenodd"
                  d="M15.312 11.424a5.5 5.5 0 0 1-9.201 2.466l-.312-.311h2.433a.75.75 0 0 0 0-1.5H3.989a.75.75 0 0 0-.75.75v4.242a.75.75 0 0 0 1.5 0v-2.43l.31.31a7 7 0 0 0 11.712-3.138.75.75 0 0 0-1.449-.39Zm1.23-3.723a.75.75 0 0 0 .219-.53V2.929a.75.75 0 0 0-1.5 0V5.36l-.31-.31A7 7 0 0 0 3.239 8.188a.75.75 0 1 0 1.448.389A5.5 5.5 0 0 1 13.89 6.11l.311.31h-2.432a.75.75 0 0 0 0 1.5h4.243a.75.75 0 0 0 .53-.219Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Generate another</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="relative flex min-h-[240px] aspect-[1123/794] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300/80 bg-white/50 p-6 text-center sm:min-h-0">
          {/* Concentric prismatic ripple rings echoing visual reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full border border-cyan-500/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-52 w-52 rounded-full border border-teal-500/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-32 w-32 rounded-full bg-gradient-to-tr from-cyan-100/50 via-white/80 to-amber-100/50 blur-sm"
          />

          <div className="relative z-10 flex flex-col items-center gap-2.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/90 bg-white/85 text-teal-700 shadow-sm backdrop-blur-md">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M7 9h10M7 13h6" strokeLinecap="round" />
                <circle cx="17.5" cy="14.5" r="2" />
              </svg>
            </div>
            <p className="text-sm font-medium text-slate-700">
              Your certificate preview will appear here
            </p>
            <p className="max-w-xs text-xs text-slate-600">
              Enter Full Name and USN to generate an instant high-resolution PDF &amp; PNG certificate.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default CertificatePreview;
