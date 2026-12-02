export type CanvaTemplateKey = 'b4Manuscript' | 'tankobonWrap' | 'assetContainer';

export interface CanvaTemplateSpec {
  id: string;
  label: string;
  dimensionsLabel: string;
  editUrl: string;
  viewUrl: string;
}

export const CANVA_TEMPLATES: Record<CanvaTemplateKey, CanvaTemplateSpec> = {
  b4Manuscript: {
    id: 'DAHciTfSPsg',
    label: 'MANGAI Studio · Manuscrito Canva B4 (2150×3035)',
    dimensionsLabel: '2150 × 3035 px · Sangrado 3.5 mm',
    editUrl: 'https://www.canva.com/d/TuUkPXV6KyWcerS',
    viewUrl: 'https://www.canva.com/d/Rd6pLp40R5pjywc',
  },
  tankobonWrap: {
    id: 'DAHciTmkkko',
    label: 'MANGAI Studio · Cubierta Tankōbon Full-Wrap',
    dimensionsLabel: '1600 × 900 px · Lomo + Faja Obi',
    editUrl: 'https://www.canva.com/d/se1-EPHZA37Fk7I',
    viewUrl: 'https://www.canva.com/d/Ooqb41UjaLHdXwM',
  },
  assetContainer: {
    id: 'DAHcidWPcWU',
    label: 'MANGAI · Lienzo Cuadrado KAI / Settei',
    dimensionsLabel: '1024 × 1024 px',
    editUrl: 'https://www.canva.com/d/4HF5fZGAwlXMuof',
    viewUrl: 'https://www.canva.com/d/l7DHRz0MBzdqND9',
  },
};

export interface ExportAndOpenCanvaOptions {
  dataUrl?: string;
  filename: string;
  template: 'b4Manuscript' | 'tankobonWrap';
}

/**
 * Triggers a clean local PNG download (when dataUrl is supplied) and opens the
 * matching official MANGAI template inside Canva in a safe new tab.
 */
export function exportImageAndOpenCanva(options: ExportAndOpenCanvaOptions): string {
  const spec = CANVA_TEMPLATES[options.template];
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return spec.editUrl;
  }

  if (options.dataUrl) {
    const link = document.createElement('a');
    link.href = options.dataUrl;
    link.download = options.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  window.open(spec.editUrl, '_blank', 'noopener,noreferrer');
  return spec.editUrl;
}

/**
 * Renders an existing page or illustration onto an exact 2150 × 3035 px
 * Canva B4 Pro sheet on warm Genko paper (#FAF8F4) with clean bleed margin.
 */
export async function renderCanvaB4SheetPng(imageSrc: string, title?: string): Promise<string> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('renderCanvaB4SheetPng requires a browser DOM.');
  }

  const width = 2150;
  const height = 3035;
  const margin = 120;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('No se pudo inicializar el lienzo 2D para Canva B4.');
  }

  ctx.fillStyle = '#FAF8F4';
  ctx.fillRect(0, 0, width, height);

  const img = await new Promise<HTMLImageElement | null>((resolve) => {
    const el = new Image();
    el.crossOrigin = 'anonymous';
    el.onload = () => resolve(el);
    el.onerror = () => resolve(null);
    el.src = imageSrc;
  });

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const innerW = width - margin * 2;
    const innerH = height - margin * 2;
    const scale = Math.min(innerW / img.naturalWidth, innerH / img.naturalHeight);
    const drawW = Math.round(img.naturalWidth * scale);
    const drawH = Math.round(img.naturalHeight * scale);
    const drawX = Math.round((width - drawW) / 2);
    const drawY = Math.round((height - drawH) / 2);

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.strokeStyle = '#141316';
    ctx.lineWidth = 4;
    ctx.strokeRect(drawX, drawY, drawW, drawH);
  }

  if (title?.trim()) {
    ctx.fillStyle = '#57534E';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`MANGAI · B4 PRO · ${title.trim().slice(0, 48).toUpperCase()}`, margin, 74);
  }

  return canvas.toDataURL('image/png');
}
