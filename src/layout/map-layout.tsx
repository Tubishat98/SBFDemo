import MapImage from "../assets/images/map-page/map.png";
import MapOutlinePromenade from "../assets/images/map-page/map-outline-promenade.svg?react";
import MapOutlineUrbanWadi from "../assets/images/map-page/map-outline-urban-wadi.svg?react";
import MapOutlineWadiHanifa from "../assets/images/map-page/map-outline-wadi-hanifa.svg?react";
import MapOutlineWadiHanifa1 from "../assets/images/map-page/map-outline-wadi-hanifa-1.svg?react";
import MapOutlineWadiHanifa2 from "../assets/images/map-page/map-outline-wadi-hanifa-2.svg?react";
import MapOutlineWadiHanifa3 from "../assets/images/map-page/map-outline-wadi-hanifa-3.svg?react";
import AreaIconPromenade from "../assets/images/map-page/area-icon-promenade.png";
import AreaIconUrbanWadi from "../assets/images/map-page/area-icon-urban-wadi.png";
import AreaIconWadiHanifa from "../assets/images/map-page/area-icon-wadi-hanifa.png";
import MarkerCoffee from "../assets/images/map-page/coffee-marker.svg";
import MarkerResturant from "../assets/images/map-page/resturant-marker.svg";
import MarkerRestroom from "../assets/images/map-page/restroom-marker.svg";
import PoICostaCoffee from "../assets/images/map-page/poi-costa-coffee.png";
import alromansiah from "../assets/images/map-page/alromansiah.png";
import publicToilet from "../assets/images/map-page/public-toilet.png";
import { MapContainer, ImageOverlay, Marker, Popup } from "react-leaflet";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDisclosure } from "@chakra-ui/react";
import PoIDrawer from "../components/PoiDrawer";
import L, { type LatLngBoundsExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useImageSize } from "../utils/image-utils";
import { LeafletSVG } from "../components/LeafletSVG";
import { useNavigate, useParams } from "react-router-dom";

const pointsOfInterests = {
  CoffeShop: {
    label: "Coffee Shop",
    icon: MarkerCoffee,
  },
  Resturant: {
    label: "Resturant",
    icon: MarkerResturant,
  },
  RestRoom: {
    label: "Public Toilet",
    icon: MarkerRestroom,
  },
} as const;

type PoIType = {
  x: number;
  y: number;
  icon: any;
  displayName?: string;
  displayImage?: string;
  stars: number;
  ratingCount?: string;
  type: string;
  price?: string;
  overview?: string;
  hours?: string;
  phone?: string;
};
type TrailType = {
  x: number;
  y: number;
  w: number;
  h: number;
  svg: any;
  zoomMult?: number;
};

type AreaType = {
  x: number;
  y: number;
  w: number;
  h: number;
  svg: any;
  zoomMult?: number;
  displayName?: string;
  displayImage?: string;
  pointsOfInterest?: PoIType[];
  trails?: TrailType[];
};
type AreasType = Record<string, AreaType>;

const AREAS: AreasType = {
  promenade: {
    displayName: "Promenade",
    displayImage: AreaIconPromenade,
    x: 82.126,
    y: 352.984,
    w: 538.363,
    h: 348.474,
    zoomMult: 1.2,
    svg: MapOutlinePromenade,
  },
  urbanWadi: {
    displayName: "Urban Wadi",
    displayImage: AreaIconUrbanWadi,
    x: -10.269,
    y: 126.381,
    w: 413.33,
    h: 294.466,
    zoomMult: 1.1,
    svg: MapOutlineUrbanWadi,
  },
  wadiHanifa: {
    displayName: "Wadi Hanifa",
    displayImage: AreaIconWadiHanifa,
    x: 283.015,
    y: 170.381,
    w: 525.135,
    h: 378.415,
    zoomMult: 1.1,
    svg: MapOutlineWadiHanifa,
    trails: [
      {
        x: 366.669,
        y: 267.076,
        w: 251.416,
        h: 89.138,
        svg: MapOutlineWadiHanifa1,
      },
      {
        x: 593.382,
        y: 341.109,
        w: 126.172,
        h: 85.155,
        svg: MapOutlineWadiHanifa2,
      },
      {
        x: 425.778,
        y: 299.158,
        w: 163.395,
        h: 99.488,
        svg: MapOutlineWadiHanifa3,
      },
    ],
    pointsOfInterest: [
      {
        x: 366.669,
        y: 267.076,
        icon: pointsOfInterests.CoffeShop.icon,
        displayName: "Costa Coffee",
        displayImage: PoICostaCoffee,
        stars: 5,
        ratingCount: "12",
        type: pointsOfInterests.CoffeShop.label,
        price: "SAR 20 - 40",
        overview:
          "Costa Coffee is a relaxing stop for drinks and light snacks with a comfortable seating area.",
        hours: "8:00 AM - 12:00 AM",
        phone: "+966 12 652 7923",
      },
      {
        x: 593.382,
        y: 341.109,
        icon: pointsOfInterests.RestRoom.icon,
        displayName: "Public Toilet",
        displayImage: publicToilet,
        stars: 3.5,
        ratingCount: "20",
        type: pointsOfInterests.RestRoom.label,
        price: "Free",
        overview:
          "Clean public restroom located near the main walking path for quick and convenient access.",
        hours: "Open 24 Hours",
        phone: "",
      },
      {
        x: 425.778,
        y: 299.158,
        icon: pointsOfInterests.Resturant.icon,
        displayName: "alRomansiah",
        displayImage: alromansiah,
        stars: 1,
        ratingCount: "32",
        type: pointsOfInterests.Resturant.label,
        price: "SAR 5 - 50",
        overview:
          "Traditional dining spot offering a local menu and indoor seating for families and groups.",
        hours: "10:30 AM - 1:30 AM",
        phone: "+966 56 910 2300",
      },
    ],
  },
};

export default function MapLayout() {
  const { open, onOpen, onClose } = useDisclosure();
  const [selectedPoi, setSelectedPoi] = useState<PoIType | null>(null);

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
  const widerBounds: LatLngBoundsExpression | null = useMemo(() => {
    if (!size) return null;
    return [
      [-size.h * 0.9, -size.w * 0.9],
      [size.h * 1.9, size.w * 1.9], // [y, x]
    ];
  }, [size]);

  useEffect(() => {
    if (area) {
      const a = AREAS[area];
      const zoomMult = a.zoomMult ?? 1;
      mapRef.current?.flyToBounds([
        [(size?.h ?? 0) - a.y * zoomMult, a.x * zoomMult],
        [(size?.h ?? 0) - (a.y + a.h) / zoomMult, (a.x + a.w) / zoomMult],
      ]);
    } else if (bounds) {
      mapRef.current?.flyToBounds(bounds);
    }
  }, [area, bounds]);

  if (error) return <div>{error}</div>;
  if (!bounds || !widerBounds) return <div>Loading map…</div>;

  return (
    <div id="interactiveMap" style={{ height: "100%", width: "100%" }}>
      <MapContainer
        ref={mapRef}
        crs={L.CRS.Simple}
        bounds={bounds}
        style={{ height: "100%", width: "100%" }}
        maxBounds={widerBounds}
        attributionControl={false}
        maxBoundsViscosity={1.0}
        minZoom={-2}
        maxZoom={2}
        zoom={0}
        scrollWheelZoom
      >
        <ImageOverlay url={MapImage} bounds={bounds} />

        {!area ? (
          <>
            {Object.entries(AREAS).map(([area, value]) => {
              return (
                <LeafletSVG
                  {...value}
                  key={`${area}-outline`}
                  canvasH={size?.h ?? 0}
                  onClick={() => navigate(`/map/${area}`)}
                />
              );
            })}
            {Object.entries(AREAS).map(([area, value]) => {
              return (
                <Marker
                  key={`${area}-marker`}
                  position={[
                    (size?.h ?? 0) - (value.y + value.h / 2),
                    value.x + value.w / 2,
                  ]} // [y, x]
                  icon={L.divIcon({
                    className: "poi-divicon",
                    html: `
                  <div class="poi-chip">
                    <img class="poi-avatar" src="${value.displayImage}" />
                    <span class="poi-text">${value.displayName}</span>
                  </div>`,
                    iconAnchor: [100, 40], // adjust to position the chip relative to the coordinate
                  })}
                  interactive={false}
                />
              );
            })}
          </>
        ) : (
          <>
            <LeafletSVG {...AREAS[area]} key={area} canvasH={size?.h ?? 0} />
            {AREAS[area]?.trails?.map((subValue, i) => {
              return (
                <LeafletSVG {...subValue} key={i} canvasH={size?.h ?? 0} />
              );
            })}
            {AREAS[area]?.pointsOfInterest?.map((subValue, i) => {
              return (
                <Marker
                  key={i}
                  position={[(size?.h ?? 0) - subValue.y, subValue.x]}
                  icon={L.icon({
                    iconUrl: subValue.icon,
                    iconSize: [30, 30],
                    popupAnchor: [0, -15],
                  })}
                >
                  <Popup>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "nowrap",
                        alignItems: "center",
                        gap: "1em",
                        width: "12em",
                      }}
                      onClick={() => {
                        setSelectedPoi(subValue);
                        onOpen();
                      }}
                    >
                      <img
                        src={subValue.displayImage}
                        style={{
                          width: "3em",
                          height: "3em",
                          borderRadius: "8px",
                        }}
                      />
                      <div>
                        <span style={{ whiteSpace: "nowrap" }}>
                          {subValue.displayName}
                        </span>
                        <br />
                        <span style={{ whiteSpace: "nowrap" }}>
                          Stars: {subValue.stars}
                        </span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </>
        )}
      </MapContainer>
      <PoIDrawer open={open} onClose={onClose} poi={selectedPoi} />
    </div>
  );
}
