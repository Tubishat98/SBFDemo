
import MapImage from "../assets/images/map-page/map.png";
import MapOutlinePromenade from "../assets/images/map-page/map-outline-promenade.svg?react";
import MapOutlineUrbanWadi from "../assets/images/map-page/map-outline-urban-wadi.svg?react";
import MapOutlineWadiHanifa from "../assets/images/map-page/map-outline-wadi-hanifa.svg?react";
import MapOutlineWadiHanifa1 from "../assets/images/map-page/map-outline-wadi-hanifa-1.svg?react";
import MapOutlineWadiHanifa2 from "../assets/images/map-page/map-outline-wadi-hanifa-2.svg?react";
import MapOutlineWadiHanifa3 from "../assets/images/map-page/map-outline-wadi-hanifa-3.svg?react";
import { MapContainer, ImageOverlay } from 'react-leaflet';
import { useEffect, useMemo, useRef } from 'react';
import L, { type LatLngBoundsExpression } from 'leaflet';
import "leaflet/dist/leaflet.css";
import { useImageSize } from '../utils/image-utils';
import { LeafletSVG } from '../components/LeafletSVG';
import { useNavigate, useParams } from "react-router-dom";

type AreaType = {
  x: number,
  y: number,
  w: number,
  h: number,
  svg: any,
  displayName?: string,
  children?: AreasType
}
type AreasType = Record<string, AreaType>

const AREAS: AreasType = {
  promenade: { displayName: "Promenade", x: 82.126, y: 352.984, w: 538.363, h: 348.474, svg: MapOutlinePromenade },
  urbanWadi: { displayName: "Urban Wadi", x: -10.269, y: 126.381, w: 413.330, h: 294.466, svg: MapOutlineUrbanWadi },
  wadiHanifa: {
    displayName: "Wadi Hanifa", x: 283.015, y: 170.381, w: 525.135, h: 378.415, svg: MapOutlineWadiHanifa,
    children: {
      path1: { x: 366.669, y: 267.076, w: 251.416, h: 89.138, svg: MapOutlineWadiHanifa1 },
      path2: { x: 593.382, y: 341.109, w: 126.172, h: 85.155, svg: MapOutlineWadiHanifa2 },
      path3: { x: 425.778, y: 299.158, w: 163.395, h: 99.488, svg: MapOutlineWadiHanifa3 },
    },
  },
}

export default function MapLayout() {
  const navigate = useNavigate();
  const { area } = useParams();

  const mapRef = useRef<L.Map>(null);

  const imageUrl = MapImage;
  const { size, error } = useImageSize(imageUrl);

  // Bounds for the whole image in CRS.Simple coordinates
  const bounds: LatLngBoundsExpression | null = useMemo(() => {
    if (!size) return null;
    return [
      [0, 0],
      [size.h, size.w], // [y, x]
    ];
  }, [size]);

  useEffect(() => {
    if (area) {
      const details = AREAS[area];
      mapRef.current?.flyToBounds([
        [details.y * 1.1, details.x * 1.1],
        [(details.y + details.h) * 0.9, (details.x + details.w) * 0.9],
      ]);
    } else if (bounds) {
      mapRef.current?.flyToBounds(bounds);
    }
  }, [area, bounds]);

  if (error) return <div>{error}</div>;
  if (!bounds) return <div>Loading map…</div>;

  return (
    <MapContainer
      ref={mapRef}
      crs={L.CRS.Simple}
      bounds={bounds}
      style={{ height: "100vh", width: "100%" }}
      maxBounds={bounds}
      maxBoundsViscosity={1.0}
      minZoom={-2}
      maxZoom={2}
      zoom={0}
      scrollWheelZoom
    >
      <ImageOverlay url={MapImage} bounds={bounds} />

      {!area ? (
        Object.entries(AREAS).map(([area, value]) => {
          return <LeafletSVG {...value} key={area} canvasH={size?.h ?? 0} onClick={() => navigate(`/map/${area}`)} />
        })
      ) : <>
        <LeafletSVG {...AREAS[area]} key={area} canvasH={size?.h ?? 0} />
        {AREAS[area]?.children && (
          Object.entries(AREAS[area].children).map(([subarea, subvalue]) => {
            return <LeafletSVG {...subvalue} key={subarea} canvasH={size?.h ?? 0} />
          })
        )}
      </>}

    </MapContainer>
  );
}

