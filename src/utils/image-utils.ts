import { useState, useEffect } from "react";

type ImgSize = { w: number; h: number };
export function useImageSize(url: string) {
  const [size, setSize] = useState<ImgSize | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (cancelled) return;
      setSize({ w: img.naturalWidth, h: img.naturalHeight });
    };

    img.onerror = () => {
      if (cancelled) return;
      setError(`Failed to load image: ${url}`);
    };

    // If the image is hosted elsewhere, CORS can block reading size in some setups.
    // img.crossOrigin = "anonymous";

    img.src = url;

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { size, error };
}
