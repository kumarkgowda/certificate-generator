import { forwardRef, useLayoutEffect, useRef, useState } from 'react';

const A4_WIDTH = 1123;
const A4_HEIGHT = 794;
const MAX_NAME_FONT_SIZE = 60;
const MIN_SINGLE_LINE_FONT_SIZE = 24;
const MAX_WRAP_HEIGHT_PX = 84;
const MIN_WRAP_FONT_SIZE = 18;

const SIGNATORIES = [
  {
    name: 'Dr. Pallavi H.V',
    role: 'Associate Professor',
    italicRole: false,
    signatureSrc: '/assets/sig-pallavi.png',
    signatureAlt: 'Signature of Dr. Pallavi H.V',
  },
  {
    name: 'Dr. Shanthala B',
    role: 'VTU – Yashassu Nodal Officer',
    italicRole: true,
    signatureSrc: '/assets/sig-shanthala.png',
    signatureAlt: 'Signature of Dr. Shanthala B',
  },
  {
    name: 'Prof. Bhagyalakshmi.R',
    role: 'Chief Guest',
    italicRole: false,
    signatureSrc: '/assets/sig-bhagyalakshmi.png',
    signatureAlt: 'Signature of Prof. Bhagyalakshmi.R',
  },
  {
    name: 'Dr. Neelappa',
    role: 'HOD, Dept. of ECE',
    italicRole: false,
    signatureSrc: '/assets/sig-neelappa.png',
    signatureAlt: 'Signature of Dr. Neelappa',
  },
  {
    name: 'Dr. Girish D P',
    role: 'Principal',
    italicRole: false,
    signatureSrc: '/assets/sig-girish.png',
    signatureAlt: 'Signature of Dr. Girish D P',
  },
];

/**
 * Reusable filigree scrollwork paths authored in 0..110 coordinates (corner at 2,2).
 */
function CornerFiligreeGroup({ transform }) {
  return (
    <g transform={transform} stroke="#144c49" fill="none">
      <path d="M2 104 L2 2 L104 2" strokeWidth="1.4" strokeOpacity="0.85" />
      <path
        d="M8 78 C8 54, 18 44, 30 48 C40 51, 42 63, 33 67 C25 70, 20 62, 24 56 C27 52, 33 54, 32 59"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M78 8 C54 8, 44 18, 48 30 C51 40, 63 42, 67 33 C70 25, 62 20, 56 24 C52 27, 54 33, 59 32"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M8 8 C14 26, 28 36, 44 36 C54 36, 60 28, 55 21 C51 16, 44 19, 46 25"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8 8 C26 14, 36 28, 36 44 C36 54, 28 60, 21 55 C16 51, 19 44, 25 46"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8 8 C10 18, 18 22, 24 18 C29 14, 26 8, 20 10"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M8 8 C18 10, 22 18, 18 24 C14 29, 8 26, 10 20"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="2.6" fill="#144c49" stroke="none" />
      <circle cx="51" cy="51" r="1.8" fill="#144c49" stroke="none" />
    </g>
  );
}

/**
 * Full-canvas 1:1 SVG overlay (1123x794) containing all 4 corner filigree ornaments
 * and minimalist teal/slate stepped circuit traces for 100% consistent html2canvas export.
 */
function CertificateVectorOverlay() {
  const teal = '#4b9093';
  const slate = '#8b9298';

  return (
    <svg
      aria-hidden="true"
      width={A4_WIDTH}
      height={A4_HEIGHT}
      viewBox={`0 0 ${A4_WIDTH} ${A4_HEIGHT}`}
      className="pointer-events-none absolute top-0 left-0 z-10 h-full w-full"
      fill="none"
    >
      {/* 4 Symmetrical Corner Filigree Ornaments tucked inside the inner border (inset 23px) */}
      <CornerFiligreeGroup transform="translate(29, 29) scale(0.64)" />
      <CornerFiligreeGroup transform="translate(1094, 29) rotate(90) scale(0.64)" />
      <CornerFiligreeGroup transform="translate(1094, 765) rotate(180) scale(0.64)" />
      <CornerFiligreeGroup transform="translate(29, 765) rotate(-90) scale(0.64)" />
      {/* LEFT SIDE: Vertical stepped circuit traces inspired by PHOTO-2026-12-04-17-59-36.jpg */}
      <g strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Top-down vertical traces positioned clear of the top-left college logo */}
        <path d="M214 23 V108 L196 126 V204" stroke={teal} />
        <circle cx="196" cy="204" r="5.5" fill={teal} />

        <path d="M242 23 V82 L226 98 V162" stroke={slate} />
        <circle cx="226" cy="162" r="5.5" fill={slate} />

        {/* Stepped vertical traces along left outer band (clear of logos, filigree & signatories) */}
        <path d="M23 232 H48 L64 248 V338" stroke={teal} />
        <circle cx="64" cy="338" r="5.5" fill={teal} />

        <path d="M23 292 H40 L52 304 V422 L40 434 V496" stroke={slate} />
        <circle cx="40" cy="496" r="5.5" fill={slate} />

        <path d="M23 564 H56 L72 548 V414 L88 398 V292" stroke={teal} />
        <circle cx="88" cy="292" r="5.5" fill={teal} />

        <path d="M23 618 H76 L92 602 V498 L108 482 V382" stroke={slate} />
        <circle cx="108" cy="382" r="5.5" fill={slate} />

        <path d="M23 644 H96 L114 626 V542 L130 526 V462" stroke={teal} />
        <circle cx="130" cy="462" r="5.5" fill={teal} />
      </g>

      {/* RIGHT SIDE: Horizontal stepped circuit traces extending inward from right border */}
      <g strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Top-right traces positioned clear of the event logo */}
        <path d="M884 23 V74 L904 94 H928" stroke={teal} />
        <circle cx="928" cy="94" r="5.5" fill={teal} />

        <path d="M1100 242 H1044 L1026 260 H992" stroke={teal} />
        <circle cx="992" cy="260" r="5.5" fill={teal} />

        <path d="M1100 296 H1058 L1042 312 H1014" stroke={slate} />
        <circle cx="1014" cy="312" r="5.5" fill={slate} />

        <path d="M1100 356 H1036 L1018 374 H978" stroke={teal} />
        <circle cx="978" cy="374" r="5.5" fill={teal} />

        <path d="M1100 426 H996" stroke={slate} />
        <circle cx="996" cy="426" r="5.5" fill={slate} />

        <path d="M1100 486 H1038 L1020 504 H982" stroke={teal} />
        <circle cx="982" cy="504" r="5.5" fill={teal} />

        <path d="M1100 548 H1054 L1036 566 H1004" stroke={slate} />
        <circle cx="1004" cy="566" r="5.5" fill={slate} />

        <path d="M1100 612 H1048 L1032 628 H992" stroke={teal} />
        <circle cx="992" cy="628" r="5.5" fill={teal} />
      </g>
    </svg>
  );
}

/**
 * Pure CSS divider inspired by IMG_0017.JPG & PDF layout (renders consistently in html2canvas).
 */
function ClassicDivider({ widthClass = 'w-[540px]' }) {
  return (
    <div className={`flex items-center justify-center ${widthClass}`} aria-hidden="true">
      <div
        className="h-[1.5px] flex-1"
        style={{
          backgroundImage: 'linear-gradient(90deg, rgba(75, 144, 147, 0) 0%, #4b9093 65%, #134e4a 100%)',
        }}
      />
      <div className="mx-3 flex items-center gap-2">
        <span className="block h-1 w-1 rounded-full bg-[#4b9093]" />
        <span
          className="block h-2 w-2 bg-[#136f6c]"
          style={{ transform: 'rotate(45deg)' }}
        />
        <span className="block h-1 w-1 rounded-full bg-[#4b9093]" />
      </div>
      <div
        className="h-[1.5px] flex-1"
        style={{
          backgroundImage: 'linear-gradient(90deg, #134e4a 0%, #4b9093 35%, rgba(75, 144, 147, 0) 100%)',
        }}
      />
    </div>
  );
}

/**
 * A4 landscape HTML/CSS certificate component blending:
 * - IMG_0017.JPG: crisp white paper, classic double border, corner filigree, calligraphic title & highlighted underlined name
 * - PHOTO-2026-12-04-17-59-36.jpg: clean minimalist teal/slate circuit line elements & solid teal banner bar
 * - PDF reference: structured institutional header, faint central seal watermark & 5-column signatory layout
 */
const Certificate = forwardRef(function Certificate({ fullName, usn }, ref) {
  const wrapperRef = useRef(null);
  const nameRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [nameFontSize, setNameFontSize] = useState(MAX_NAME_FONT_SIZE);
  const [allowWrap, setAllowWrap] = useState(false);

  // Scale the fixed A4 landscape canvas (1123x794) proportionally before paint so it never overflows or clips.
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const updateScale = (measuredWidth) => {
      const width = measuredWidth ?? wrapper.getBoundingClientRect().width;
      if (width > 0) {
        setScale(width / A4_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver((entries) => {
      const entryWidth = entries[0]?.contentRect?.width;
      updateScale(entryWidth);
    });
    observer.observe(wrapper);

    const handleResize = () => updateScale();
    window.addEventListener('resize', handleResize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Shrink recipient name font size dynamically; wrap cleanly to at most 2 lines for 50-char names.
  useLayoutEffect(() => {
    const fitName = () => {
      const el = nameRef.current;
      if (!el) return;

      el.style.whiteSpace = 'nowrap';
      let size = MAX_NAME_FONT_SIZE;
      el.style.fontSize = `${size}px`;

      while (el.scrollWidth > el.clientWidth && size > MIN_SINGLE_LINE_FONT_SIZE) {
        size -= 1;
        el.style.fontSize = `${size}px`;
      }

      const needsWrap = el.scrollWidth > el.clientWidth;
      setAllowWrap(needsWrap);
      if (needsWrap) {
        el.style.whiteSpace = 'normal';
        size = 30;
        el.style.fontSize = `${size}px`;
        while (
          (el.scrollHeight > MAX_WRAP_HEIGHT_PX || el.scrollWidth > el.clientWidth) &&
          size > MIN_WRAP_FONT_SIZE
        ) {
          size -= 1;
          el.style.fontSize = `${size}px`;
        }
      }
      setNameFontSize(size);
    };

    fitName();
    document.fonts?.ready.then(fitName);
  }, [fullName]);

  const displayName = fullName?.trim() || 'Recipient Name';
  const displayUsn = usn?.trim() || 'USN';

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden rounded-xl shadow-md ring-1 ring-slate-200/80"
      style={{ aspectRatio: `${A4_WIDTH} / ${A4_HEIGHT}` }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left select-none"
        style={{
          width: `${A4_WIDTH}px`,
          height: `${A4_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        {/* Crisp White Canvas (capture root for PDF/PNG export) */}
        <div
          ref={ref}
          style={{ width: `${A4_WIDTH}px`, height: `${A4_HEIGHT}px` }}
          className="relative overflow-hidden bg-[#ffffff] font-sans text-[#0f172a]"
        >
          {/* Very subtle center college watermark inspired by PDF hierarchy */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <img
              src="/assets/college-logo.png"
              alt=""
              className="mt-16 h-[320px] w-[320px] object-contain opacity-[0.04] grayscale"
            />
          </div>

          {/* Double Border Frame inspired by IMG_0017.JPG & PHOTO-2026-12-04-17-59-36.jpg */}
          <div className="pointer-events-none absolute inset-[14px] z-10 border-[3px] border-[#134e4a]" />
          <div className="pointer-events-none absolute inset-[23px] z-10 border-[1.25px] border-[#4b9093]" />

          {/* Corner Filigree Ornaments & Minimalist Stepped Circuit Traces (1:1 SVG for html2canvas) */}
          <CertificateVectorOverlay />

          {/* Main Foreground Content (100% same wording & layout structure) */}
          <div className="relative z-20 flex h-full flex-col px-24 pt-5 pb-12">
            {/* Top Header Row: Left Logo, Center Emblem + College Text, Right Logo */}
            <div className="grid grid-cols-[136px_1fr_136px] items-start gap-2 pt-1">
              <div className="flex justify-center pt-1">
                <img
                  src="/assets/college-logo.png"
                  alt="Government Engineering College, Hassan Logo"
                  className="h-[118px] w-[118px] object-contain"
                />
              </div>

              <div className="flex flex-col items-center text-center leading-[1.28]">
                <img
                  src="/assets/emblem.png"
                  alt="Government of Karnataka Emblem"
                  className="mb-1 h-[48px] w-[48px] object-contain"
                />
                <p className="font-serif text-[11.5px] font-bold tracking-[0.08em] text-[#1e293b] uppercase">
                  Government of Karnataka
                </p>
                <p className="mt-0.5 font-serif text-[12px] font-semibold tracking-[0.05em] text-[#334155] uppercase">
                  Department of Technical Education
                </p>
                <h2 className="mt-0.5 font-serif text-[21.5px] font-bold tracking-[-0.01em] text-[#0f3f3c] uppercase">
                  Government Engineering College, Hassan
                </h2>
                <p className="mt-0.5 font-serif text-[12px] italic text-[#475569]">
                  (Affiliated with Visvesvaraya Technological University, Belagavi, Karnataka)
                </p>
                <p className="mt-0.5 font-serif text-[12px] font-bold tracking-[0.03em] text-[#1e293b] uppercase">
                  Department of Electronics and Communication Engineering
                </p>
                <p className="mt-0.5 font-serif text-[13.5px] font-bold text-[#134e4a]">
                  VTU Yashassu Forum and Society 2026-27
                </p>
              </div>

              <div className="flex justify-center pt-1">
                <img
                  src="/assets/event-logo.png"
                  alt="E-VOLVE ECE Association Logo"
                  className="h-[132px] w-auto object-contain"
                />
              </div>
            </div>

            {/* Solid Teal Banner Bar (inspired by PHOTO-2026-12-04-17-59-36.jpg) & Calligraphy Title (IMG_0017.JPG) */}
            <div className="mt-2 flex flex-col items-center text-center">
              <div
                className="inline-block rounded-sm bg-[#136f6c] px-8 pt-[7px] pb-[10px]"
                style={{ boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)' }}
              >
                <span
                  className="block whitespace-nowrap font-sans text-[16px] font-medium leading-[1.25] tracking-normal text-[#ffffff]"
                  style={{ letterSpacing: '0px' }}
                >
                  RTL Modeling and Verification Of Digital Systems Using Verilog HDL
                </span>
              </div>

              <h1 className="mt-2 pb-2 font-script text-[52px] font-normal leading-[1.3] tracking-wide text-[#0f2f2e]">
                Certificate of Participation
              </h1>

              <ClassicDivider widthClass="mt-1.5 w-[540px]" />
            </div>

            {/* Certification Body: Intro, Prominent Highlighted Underlined Name, USN, Description */}
            <div className="mt-2 flex flex-col items-center text-center">
              <p className="font-sans text-[17.5px] font-normal tracking-wide text-[#475569]">
                This is to certify that
              </p>

              {/* Prominent Highlighted Recipient Name with Crisp Classic Underline */}
              <div className="mt-0.5 flex w-[760px] flex-col items-center">
                <div
                  ref={nameRef}
                  style={{
                    fontSize: `${nameFontSize}px`,
                    whiteSpace: allowWrap ? 'normal' : 'nowrap',
                    overflowWrap: 'anywhere',
                  }}
                  className="w-full px-6 pb-2.5 text-center font-serif font-bold italic leading-[1.34] tracking-wide text-[#0f4c49]"
                >
                  {displayName}
                </div>
                <div
                  className="mt-1.5 h-[2px] w-[580px]"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, rgba(19, 111, 108, 0) 0%, #136f6c 50%, rgba(19, 111, 108, 0) 100%)',
                  }}
                />
              </div>

              <p className="mt-3 font-sans text-[18px] font-semibold tracking-wider text-[#1e293b]">
                USN: {displayUsn}
              </p>

              <p className="mt-2 max-w-[840px] font-sans text-[17.5px] font-normal leading-[1.42] text-[#334155]">
                has actively participated in the RTL Modeling and Verification Program
                <br />
                held on 9<sup className="text-[11.5px]">th</sup> December 2026.
              </p>

              <p className="mt-1.5 font-serif text-[14.5px] italic text-[#475569]">
                We appreciate the enthusiasm and commitment shown by the participant.
              </p>
            </div>

            {/* Bottom 5-Column Signature Row */}
            <div className="mt-auto grid grid-cols-5 items-end gap-3 pt-3">
              {SIGNATORIES.map((signatory) => (
                <div key={signatory.name} className="flex flex-col items-center text-center">
                  <div className="flex h-11 w-full items-end justify-center pb-1">
                    {signatory.signatureSrc ? (
                      <img
                        src={signatory.signatureSrc}
                        alt={signatory.signatureAlt}
                        className="max-h-10 max-w-[150px] object-contain"
                      />
                    ) : null}
                  </div>
                  <div className="h-[1.5px] w-full bg-[#134e4a]" />
                  <p className="mt-1.5 whitespace-nowrap font-sans text-[12px] font-semibold leading-tight text-[#0f2f2e]">
                    {signatory.name}
                  </p>
                  <p
                    className={`mt-0.5 whitespace-nowrap font-sans text-[11px] leading-tight text-[#475569] ${
                      signatory.italicRole ? 'italic' : ''
                    }`}
                  >
                    {signatory.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Certificate;
