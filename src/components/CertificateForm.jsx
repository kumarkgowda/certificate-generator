function CertificateForm({
  fullName,
  usn,
  errors,
  touched,
  isValid,
  isGenerating,
  onFullNameChange,
  onUsnChange,
  onBlurField,
  onSubmit,
}) {
  const showNameError = Boolean(touched.fullName && errors.fullName);
  const showUsnError = Boolean(touched.usn && errors.usn);
  const isSubmitDisabled = !isValid || isGenerating;

  return (
    <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5" noValidate>
      <div>
        <label
          htmlFor="full-name"
          className="mb-1.5 flex items-center justify-between text-xs font-semibold tracking-wider text-slate-800 uppercase"
        >
          <span>Full Name</span>
          <span className="font-medium normal-case tracking-normal text-slate-600">
            3–50 chars
          </span>
        </label>
        <input
          id="full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          placeholder="e.g. Rahul Sharma"
          value={fullName}
          onChange={(e) => onFullNameChange(e.target.value)}
          onBlur={() => onBlurField('fullName')}
          aria-invalid={showNameError}
          aria-describedby={showNameError ? 'full-name-error' : undefined}
          className={`block min-h-[48px] w-full rounded-2xl border bg-white/90 px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md transition focus:bg-white focus:outline-none focus:ring-4 sm:text-sm ${
            showNameError
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
              : 'border-white/90 ring-1 ring-slate-200/70 focus:border-teal-600/60 focus:ring-cyan-500/15'
          }`}
        />
        {showNameError && (
          <p id="full-name-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
            <span className="h-1 w-1 rounded-full bg-rose-500" aria-hidden="true" />
            <span>{errors.fullName}</span>
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="usn"
          className="mb-1.5 flex items-center justify-between text-xs font-semibold tracking-wider text-slate-800 uppercase"
        >
          <span>USN</span>
          <span className="font-medium normal-case tracking-normal text-slate-600">
            Auto-uppercase
          </span>
        </label>
        <input
          id="usn"
          name="usn"
          type="text"
          autoComplete="off"
          autoCapitalize="characters"
          enterKeyHint="done"
          placeholder="e.g. 1AB21CS001"
          value={usn}
          onChange={(e) => onUsnChange(e.target.value)}
          onBlur={() => onBlurField('usn')}
          aria-invalid={showUsnError}
          aria-describedby={showUsnError ? 'usn-error' : undefined}
          className={`block min-h-[48px] w-full rounded-2xl border bg-white/90 px-4 py-3 text-base uppercase text-slate-900 placeholder:normal-case placeholder:text-slate-500 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] backdrop-blur-md transition focus:bg-white focus:outline-none focus:ring-4 sm:text-sm ${
            showUsnError
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
              : 'border-white/90 ring-1 ring-slate-200/70 focus:border-teal-600/60 focus:ring-cyan-500/15'
          }`}
        />
        {showUsnError && (
          <p id="usn-error" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
            <span className="h-1 w-1 rounded-full bg-rose-500" aria-hidden="true" />
            <span>{errors.usn}</span>
          </p>
        )}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="group relative flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_12px_28px_-8px_rgba(15,23,42,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-[0_16px_32px_-8px_rgba(15,23,42,0.5)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:shadow-none"
        >
          {isGenerating ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              <span>Generating Certificate...</span>
            </>
          ) : (
            <>
              <span>Generate Certificate</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-disabled:translate-x-0"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                  clipRule="evenodd"
                />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default CertificateForm;
