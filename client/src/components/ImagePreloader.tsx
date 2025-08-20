import { useState, useEffect } from 'react';

interface ImagePreloaderProps {
  images: string[];
  onComplete?: () => void;
  children: React.ReactNode;
}

export default function ImagePreloader({ images, onComplete, children }: ImagePreloaderProps) {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (images.length === 0) {
      setImagesLoaded(true);
      onComplete?.();
      return;
    }

    let loaded = 0;
    const imageElements: HTMLImageElement[] = [];

    images.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        loaded += 1;
        setLoadedCount(loaded);
        if (loaded === images.length) {
          setImagesLoaded(true);
          onComplete?.();
        }
      };
      img.onerror = () => {
        loaded += 1;
        setLoadedCount(loaded);
        if (loaded === images.length) {
          setImagesLoaded(true);
          onComplete?.();
        }
      };
      img.src = src;
      imageElements.push(img);
    });

    return () => {
      imageElements.forEach(img => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [images, onComplete]);

  if (!imagesLoaded) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin mb-4 mx-auto"></div>
          <p className="text-slate-300">Carregando experiência...</p>
          <div className="w-64 bg-slate-700 rounded-full h-2 mt-4">
            <div 
              className="bg-gradient-to-r from-primary-500 to-primary-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(loadedCount / images.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}