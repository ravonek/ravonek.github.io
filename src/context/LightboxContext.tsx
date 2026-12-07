import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
}

interface LightboxContextValue {
  items: LightboxImageItem[];
  activeIndex: number | null;
  openLightbox: (items: LightboxImageItem[], startIndex?: number) => void;
  closeLightbox: () => void;
  nextImage: () => void;
  prevImage: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LightboxImageItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = useCallback((nextItems: LightboxImageItem[], startIndex = 0) => {
    if (nextItems.length === 0) return;
    setItems(nextItems);
    setActiveIndex(Math.max(0, Math.min(startIndex, nextItems.length - 1)));
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    setActiveIndex((prev) => (prev === null || items.length === 0 ? null : (prev + 1) % items.length));
  }, [items.length]);

  const prevImage = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null || items.length === 0 ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  return (
    <LightboxContext.Provider
      value={{ items, activeIndex, openLightbox, closeLightbox, nextImage, prevImage }}
    >
      {children}
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox must be used within LightboxProvider');
  return ctx;
}
