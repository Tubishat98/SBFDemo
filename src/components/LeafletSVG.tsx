import { useMemo } from "react";
import { SVGOverlay } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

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
  const { x, y, w, h, canvasH, svg: SVG } = props;

  const svgBounds: LatLngBoundsExpression | null = useMemo(() => {
    const yval = canvasH - y - h;
    return [
      [yval, x],
      [yval + h, x + w],
    ];
  }, [canvasH]);

  return (
    <SVGOverlay className={props.className} bounds={svgBounds} interactive>
      <g>
        <SVG
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          style={{ display: "block", overflow: "visible" }}
          onClick={props.onClick}
        />
      </g>
    </SVGOverlay>
  );
}