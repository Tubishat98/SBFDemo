import { useEffect, useMemo, useRef } from "react";
import { SVGOverlay } from "react-leaflet";
import type { LatLngBoundsExpression, SVGOverlay as LeafletSVGOverlay } from "leaflet";

type UrbanWadiShapeProps = {
  x: number,
  y: number,
  w: number,
  h: number,
  canvasH: number,
  svg: any,
  onClick?: (e: any) => void,
  className?: string,
};

export function LeafletSVG(props: UrbanWadiShapeProps) {
  const { x, y, w, h, canvasH, svg: SVG, className, onClick } = props;
  const overlayRef = useRef<LeafletSVGOverlay | null>(null);
  const defaultClassRef = useRef<string | null>(null);

  const svgBounds: LatLngBoundsExpression = useMemo(() => {
    const yval = canvasH - y - h;
    return [
      [yval, x],
      [yval + h, x + w],
    ];
  }, [canvasH, x, y, w, h]);

  useEffect(() => {
    const element = overlayRef.current?.getElement?.();
    if (!element) return;

    // Capture Leaflet's original classes once so we don't remove them.
    if (defaultClassRef.current == null) {
      defaultClassRef.current = element.getAttribute("class") ?? "";
    }

    const base = defaultClassRef.current.trim();
    const extra = (className ?? "").trim();
    const nextClassName = [base, extra].filter(Boolean).join(" ");

    if (element.getAttribute("class") !== nextClassName) {
      element.setAttribute("class", nextClassName);
    }
  }, [className]);

  return (
    <SVGOverlay
      ref={overlayRef}
      bounds={svgBounds}
      interactive
    >
      <g>
        <SVG
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          style={{ display: "block", overflow: "visible" }}
          onClick={onClick}
        />
      </g>
    </SVGOverlay>
  );
}