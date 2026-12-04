const CERTIFICATE_WIDTH = 1123;
const CERTIFICATE_HEIGHT = 794;
const EXPORT_SCALE = 3;
const A4_LANDSCAPE_WIDTH_MM = 297;
const A4_LANDSCAPE_HEIGHT_MM = 210;

const UNSUPPORTED_COLOR_PATTERN = /oklch|oklab|color-mix/i;

function createColorConverter() {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');

  return (cssColor) => {
    if (!ctx || !cssColor || !UNSUPPORTED_COLOR_PATTERN.test(cssColor)) {
      return cssColor;
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000000';
    ctx.fillStyle = cssColor;
    return ctx.fillStyle;
  };
}

function sanitizeClonedNodeColors(clonedDoc, rootEl) {
  const view = clonedDoc.defaultView;
  if (!view) return;

  const toRgb = createColorConverter();
  const colorProps = [
    ['color', 'color'],
    ['backgroundColor', 'backgroundColor'],
    ['borderTopColor', 'borderTopColor'],
    ['borderRightColor', 'borderRightColor'],
    ['borderBottomColor', 'borderBottomColor'],
    ['borderLeftColor', 'borderLeftColor'],
    ['outlineColor', 'outlineColor'],
    ['textDecorationColor', 'textDecorationColor'],
  ];

  const nodes = [rootEl, ...rootEl.querySelectorAll('*')];
  for (const node of nodes) {
    const computed = view.getComputedStyle(node);
    for (const [cssKey, styleProp] of colorProps) {
      const value = computed[cssKey];
      if (value && UNSUPPORTED_COLOR_PATTERN.test(value)) {
        node.style[styleProp] = toRgb(value);
      }
    }
    if (computed.boxShadow && UNSUPPORTED_COLOR_PATTERN.test(computed.boxShadow)) {
      node.style.boxShadow = 'none';
    }
    if (computed.backgroundImage && UNSUPPORTED_COLOR_PATTERN.test(computed.backgroundImage)) {
      node.style.backgroundImage = 'none';
    }
  }
}

async function waitForAssetsReady(element) {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      if (!img.complete) {
        await new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
    })
  );

  // Wait two frames so layout and auto-fit text sizing have painted.
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function sanitizeFileUsn(usn) {
  const clean = String(usn ?? '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, '');
  return clean || 'CERTIFICATE';
}

function triggerDownload(href, filename) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Captures the unscaled 1123x794 certificate DOM node at high resolution (scale 3).
 */
export async function captureCertificateCanvas(element) {
  if (!element) {
    throw new Error('Certificate element is not ready for export.');
  }

  await waitForAssetsReady(element);
  const { default: html2canvas } = await import('html2canvas');

  return html2canvas(element, {
    scale: EXPORT_SCALE,
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#ffffff',
    width: CERTIFICATE_WIDTH,
    height: CERTIFICATE_HEIGHT,
    windowWidth: CERTIFICATE_WIDTH,
    windowHeight: CERTIFICATE_HEIGHT,
    x: 0,
    y: 0,
    scrollX: 0,
    scrollY: 0,
    onclone: (clonedDoc, clonedEl) => {
      // Ensure root & body never expose Tailwind v4 oklch colors to html2canvas.
      clonedDoc.documentElement.style.backgroundColor = '#ffffff';
      clonedDoc.body.style.backgroundColor = '#ffffff';
      clonedDoc.body.style.color = '#0f172a';
      clonedDoc.body.style.margin = '0';
      clonedDoc.body.style.padding = '0';

      // Isolate the cloned certificate at 1:1 scale without preview wrapper transform or UI.
      clonedEl.style.position = 'fixed';
      clonedEl.style.top = '0';
      clonedEl.style.left = '0';
      clonedEl.style.width = `${CERTIFICATE_WIDTH}px`;
      clonedEl.style.height = `${CERTIFICATE_HEIGHT}px`;
      clonedEl.style.transform = 'none';
      clonedEl.style.margin = '0';
      clonedEl.style.zIndex = '99999';
      clonedDoc.body.appendChild(clonedEl);

      sanitizeClonedNodeColors(clonedDoc, clonedEl);
    },
  });
}

export async function downloadCertificatePng(element, usn) {
  const canvas = await captureCertificateCanvas(element);
  const filename = `Certificate_${sanitizeFileUsn(usn)}.png`;

  await new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        triggerDownload(url, filename);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        triggerDownload(canvas.toDataURL('image/png'), filename);
      }
      resolve();
    }, 'image/png');
  });
}

export async function downloadCertificatePdf(element, usn) {
  const [canvas, { jsPDF }] = await Promise.all([
    captureCertificateCanvas(element),
    import('jspdf'),
  ]);
  const imgData = canvas.toDataURL('image/png');
  const filename = `Certificate_${sanitizeFileUsn(usn)}.pdf`;

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'PNG', 0, 0, A4_LANDSCAPE_WIDTH_MM, A4_LANDSCAPE_HEIGHT_MM);
  pdf.save(filename);
}
