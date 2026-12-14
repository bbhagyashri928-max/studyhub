import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import pdfWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
import type { PDFDocumentProxy } from 'pdfjs-dist/types/src/display/api';
import { Loader2, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  url: string;
  title: string;
}

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoomScale: number;
  onVisible: (pageNumber: number) => void;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoomScale,
  onVisible,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
  const [renderedSize, setRenderedSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
            if (entry.intersectionRatio >= 0.35) {
              onVisible(pageNumber);
            }
          }
        }
      },
      {
        rootMargin: '500px 0px',
        threshold: [0.05, 0.35],
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [pageNumber, onVisible]);

  useEffect(() => {
    if (!shouldRender || containerWidth <= 0) return;

    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(containerWidth - 16, 240);
        const fitScale = (availableWidth / baseViewport.width) * zoomScale;
        const viewport = page.getViewport({ scale: fitScale });

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        setRenderedSize({
          width: Math.floor(viewport.width),
          height: Math.floor(viewport.height),
        });

        context.setTransform(dpr, 0, 0, dpr, 0, 0);

        renderTask = page.render({
          canvasContext: context,
          canvas,
          viewport,
        });

        await renderTask.promise;
      } catch (err: any) {
        if (err?.name !== 'RenderingCancelledException' && !cancelled) {
          console.error(`Failed rendering PDF page ${pageNumber}:`, err);
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore cancellation errors
        }
      }
    };
  }, [pdfDoc, pageNumber, containerWidth, zoomScale, shouldRender]);

  return (
    <div
      ref={wrapperRef}
      data-pdf-page={pageNumber}
      className="flex flex-col items-center w-full"
    >
      <div
        className="bg-white shadow-soft-md rounded-lg overflow-hidden border border-slate-200/80 dark:border-navy-700 flex items-center justify-center"
        style={
          renderedSize
            ? { width: renderedSize.width, minHeight: renderedSize.height }
            : { width: '100%', maxWidth: Math.max(containerWidth - 16, 240), minHeight: 360 }
        }
      >
        <canvas ref={canvasRef} className="block select-none" />
      </div>
      <span className="text-[11px] font-semibold text-slate-400 mt-1.5 mb-4">
        Page {pageNumber}
      </span>
    </div>
  );
};

const PDF_CACHE_NAME = 'codeviva-pdf-cache-v1';
const PDF_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

async function fetchPdfBytesWithDeviceCache(url: string, signal: AbortSignal): Promise<ArrayBuffer> {
  const canUseCacheApi = typeof window !== 'undefined' && 'caches' in window;

  if (canUseCacheApi) {
    try {
      const cache = await window.caches.open(PDF_CACHE_NAME);
      const cached = await cache.match(url);
      if (cached) {
        const cachedAt = Number(cached.headers.get('X-CodeViva-Cached-At') || '0');
        if (cachedAt > 0 && Date.now() - cachedAt < PDF_CACHE_TTL_MS) {
          return await cached.arrayBuffer();
        }
      }
    } catch {
      // ignore Cache API read restrictions and proceed with network fetch
    }
  }

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Unable to load study note (${res.status}).`);
  }
  const buffer = await res.arrayBuffer();

  if (canUseCacheApi && buffer.byteLength > 0) {
    try {
      const cache = await window.caches.open(PDF_CACHE_NAME);
      const headers = new Headers();
      headers.set('Content-Type', 'application/pdf');
      headers.set('X-CodeViva-Cached-At', String(Date.now()));
      await cache.put(url, new Response(buffer.slice(0), { status: 200, headers }));
    } catch {
      // ignore Cache API quota/storage errors
    }
  }

  return buffer;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({ url, title }) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomScale, setZoomScale] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.clientWidth);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const abortController = new AbortController();
    let loadingTask: ReturnType<typeof pdfjsLib.getDocument> | null = null;

    setLoading(true);
    setError(null);
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);

    const loadPdf = async () => {
      try {
        const buffer = await fetchPdfBytesWithDeviceCache(url, abortController.signal);
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
        });
        const doc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      } catch (err: any) {
        if (cancelled || err?.name === 'AbortError') return;
        console.error('Failed to open PDF note:', err);
        setError(err?.message || 'Unable to open this PDF note right now.');
        setLoading(false);
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      abortController.abort();
      if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [url]);

  const handleVisible = useCallback((pageNum: number) => {
    setCurrentPage(pageNum);
  }, []);

  const jumpToPage = (targetPage: number) => {
    const clamped = Math.max(1, Math.min(targetPage, numPages));
    setCurrentPage(clamped);
    const container = scrollContainerRef.current;
    if (!container) return;
    const pageEl = container.querySelector(`[data-pdf-page="${clamped}"]`) as HTMLElement | null;
    if (pageEl) {
      pageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="flex flex-col flex-1 min-h-0 bg-slate-100 dark:bg-navy-950 select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Clean Viewer Controls Bar (no download/save options) */}
      <div className="px-3 sm:px-5 py-2 border-b border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1 || numPages === 0}
            onClick={() => jumpToPage(currentPage - 1)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-navy-900 dark:text-white px-2 tabular-nums">
            {numPages > 0 ? `Page ${currentPage} of ${numPages}` : 'Loading...'}
          </span>
          <button
            type="button"
            disabled={currentPage >= numPages || numPages === 0}
            onClick={() => jumpToPage(currentPage + 1)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={zoomScale <= 0.7}
            onClick={() => setZoomScale((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 min-w-[44px] text-center">
            {Math.round(zoomScale * 100)}%
          </span>
          <button
            type="button"
            disabled={zoomScale >= 2.2}
            onClick={() => setZoomScale((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {zoomScale !== 1 && (
            <button
              type="button"
              onClick={() => setZoomScale(1)}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
              title="Reset Zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Canvas Page List */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto overflow-x-auto p-2 sm:p-5"
        aria-label={title}
      >
        {loading && (
          <div className="h-full min-h-[280px] flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-300">
            <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
            <p className="text-xs font-semibold">Loading note pages...</p>
          </div>
        )}

        {error && !loading && (
          <div className="h-full min-h-[280px] flex flex-col items-center justify-center gap-2 text-center p-6">
            <AlertCircle className="w-8 h-8 text-rose-500" />
            <p className="text-sm font-bold text-navy-900 dark:text-white">{error}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Please close and try opening this study note again.
            </p>
          </div>
        )}

        {!loading && !error && pdfDoc && (
          <div className="flex flex-col items-center">
            {Array.from({ length: numPages }, (_, idx) => (
              <PdfPageCanvas
                key={`${url}-page-${idx + 1}`}
                pdfDoc={pdfDoc}
                pageNumber={idx + 1}
                containerWidth={containerWidth}
                zoomScale={zoomScale}
                onVisible={handleVisible}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
