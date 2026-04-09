import MapImage from "../assets/images/map-page/map.png";
import MapOutlinePromenade from "../assets/images/map-page/map-outline-promenade.svg?react";
import MapOutlineUrbanWadi from "../assets/images/map-page/map-outline-urban-wadi.svg?react";
import MapOutlineWadiHanifa from "../assets/images/map-page/map-outline-wadi-hanifa.svg?react";
import MapOutlineWadiHanifa1 from "../assets/images/map-page/map-outline-wadi-hanifa-1.svg?react";
import MapOutlineWadiHanifa2 from "../assets/images/map-page/map-outline-wadi-hanifa-2.svg?react";
import MapOutlineWadiHanifa3 from "../assets/images/map-page/map-outline-wadi-hanifa-3.svg?react";
import AreaIconPromenade from "../assets/images/map-page/area-icon-promenade.png";
import AreaIconPromenade64p from "../assets/images/map-page/area-icon-promenade-64p.png";
import AreaIconUrbanWadi from "../assets/images/map-page/area-icon-urban-wadi.png";
import AreaIconUrbanWadi64p from "../assets/images/map-page/area-icon-urban-wadi-64p.png";
import AreaIconWadiHanifa from "../assets/images/map-page/area-icon-wadi-hanifa.png";
import AreaIconWadiHanifa64p from "../assets/images/map-page/area-icon-wadi-hanifa-64p.png";
import MarkerCoffee from "../assets/images/map-page/coffee-marker.svg";
import MarkerResturant from "../assets/images/map-page/resturant-marker.svg";
import MarkerRestroom from "../assets/images/map-page/restroom-marker.svg";
import PoICostaCoffee from "../assets/images/map-page/poi-costa-coffee.png";
import PoICostaCoffee64p from "../assets/images/map-page/poi-costa-coffee-64p.png";
import PoIAlromansiah from "../assets/images/map-page/poi-alromansiah.png";
import PoIAlromansiah64p from "../assets/images/map-page/poi-alromansiah-64p.png";
import PoIPublicToilet from "../assets/images/map-page/poi-public-toilet.png";
import PoIPublicToilet64p from "../assets/images/map-page/poi-public-toilet-64p.png";
import { MapContainer, ImageOverlay, Marker, Popup } from "react-leaflet";
import { useEffect, useMemo, useRef, useState } from "react";
import { IconButton, RatingGroup, useDisclosure } from "@chakra-ui/react";
import PoIDrawer from "../components/PoiDrawer";
import L, { type LatLngBoundsExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useImageSize } from "../utils/image-utils";
import { LeafletSVG } from "../components/LeafletSVG";
import { useNavigate, useParams } from "react-router-dom";
import { LuMinus, LuPlus } from "react-icons/lu";
import { PiHandSwipeRight, PiHandTap } from "react-icons/pi";
import DelayedRemove from "../components/DelayedRemove";
import useDeferredValueWithDelay from "../utils/hooks/useDelayedValue";
import { useUser } from "../context/UserContext";
import translations from "../locales";
import LoadingScreen from "../components/LoadingScreen";
import type { AreasType, PoIType } from "../model/map/Areas";
import { MdArrowBackIos } from "react-icons/md";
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

const AREAS: AreasType = {
  promenade: {
    displayName: "Promenade",
    displayImage: AreaIconPromenade,
    displayImage64p: AreaIconPromenade64p,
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
    displayImage64p: AreaIconUrbanWadi64p,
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
    displayImage64p: AreaIconWadiHanifa64p,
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
        displayName: "Cycling Trail",
        displayColor: "#FF5231",
        lengthInM: 3500,
        facilities: [0, 1, 2],
      },
      {
        x: 593.382,
        y: 341.109,
        w: 126.172,
        h: 85.155,
        svg: MapOutlineWadiHanifa2,
        displayName: "Riding Trail",
        displayColor: "#00B6C9",
        lengthInM: 3500,
        facilities: [1],
      },
      {
        x: 425.778,
        y: 299.158,
        w: 163.395,
        h: 99.488,
        svg: MapOutlineWadiHanifa3,
        displayName: "Cycling Trail",
        displayColor: "#CFBA52",
        lengthInM: 3500,
        facilities: [2],
      },
    ],
    pointsOfInterest: [
      {
        x: 366.669,
        y: 267.076,
        icon: pointsOfInterests.CoffeShop.icon,
        displayName: "Costa Coffee",
        displayImage: PoICostaCoffee,
        displayImage64p: PoICostaCoffee64p,
        mapsTarget: "Costa Coffee, Britich Council, Al Safarat, Riyadh 12512",
        stars: 4.5,
        ratingCount: "12",
        type: pointsOfInterests.CoffeShop.label,
        price: "SAR 20 - 40",
        overview: "Costa Coffee is a relaxing stop for drinks and light snacks with a comfortable seating area.",
        hours: "8:00 AM - 12:00 AM",
        phone: "+966 12 652 7923",
      },
      {
        x: 593.382,
        y: 341.109,
        icon: pointsOfInterests.RestRoom.icon,
        displayName: "Public Toilet",
        displayImage: PoIPublicToilet,
        displayImage64p: PoIPublicToilet64p,
        mapsTarget: "Wadi Hanifah Park W.C",
        stars: 4,
        ratingCount: "20",
        type: pointsOfInterests.RestRoom.label,
        price: "Free",
        overview: "Clean public restroom located near the main walking path for quick and convenient access.",
        hours: "Open 24 Hours",
        phone: "",
      },
      {
        x: 425.778,
        y: 299.158,
        icon: pointsOfInterests.Resturant.icon,
        displayName: "Al Romansiah",
        displayImage: PoIAlromansiah,
        displayImage64p: PoIAlromansiah64p,
        mapsTarget: "Al Romansiah, مخرج 33, Dhahrat Laban, Riyadh 13782",
        stars: 5,
        ratingCount: "32",
        type: pointsOfInterests.Resturant.label,
        price: "SAR 5 - 50",
        overview: "Traditional dining spot offering a local menu and indoor seating for families and groups.",
        hours: "10:30 AM - 1:30 AM",
        phone: "+966 56 910 2300",
      },
    ],
  },
};

export default function MapLayout() {
  document.body.style.background = "#F5F5F5";

  const { open, onOpen, onClose } = useDisclosure();
  const [selectedPoi, setSelectedPoi] = useState<PoIType | null>(null);
  const [firstEnter, setFirstEnter] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => setFirstEnter(false), 600);
  }, []);

  const navigate = useNavigate();
  const { area } = useParams();
  const { language, isRTL } = useUser();
  const t = translations[language];

  const deferredArea = useDeferredValueWithDelay(area, 50);
  const zoomedInElementsState = useMemo(() => {
    if (area) {
      return deferredArea ? "entered" : "entering";
    } else {
      return deferredArea ? "exiting" : "exited";
    }
  }, [area, deferredArea]);
  const zoomedOutElementsState = useMemo(() => {
    if (area) {
      return deferredArea ? "exited" : "exiting";
    } else {
      return deferredArea ? "entering" : "entered";
    }
  }, [area, deferredArea]);

  const mapRef = useRef<L.Map>(null);
  const markerById = useRef(new Map<string, L.Marker<any>>());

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
      const verticalAdjust = (a.trails?.length ?? 0) * 30;
      setTimeout(() => mapRef.current?.flyToBounds([
        [(size?.h ?? 0) - (a.y * zoomMult) - verticalAdjust, a.x * zoomMult],
        [(size?.h ?? 0) - ((a.y + a.h) / zoomMult) - verticalAdjust, (a.x + a.w) / zoomMult],
      ], { duration: 0.6 }), 100);
    } else if (bounds) {
      onClose();
      markerById.current.forEach(m => m.closePopup());
      setTimeout(() => mapRef.current?.flyToBounds(bounds, { duration: 0.6 }), 100);
    }
  }, [area, bounds]);

  if (error) return <div>{error}</div>;
  if (!bounds || !widerBounds) {
    return <LoadingScreen />;
  }

  const zoomIn = 10;
  const translX = 1000;
  const translY = -2000;
  return (
    <div
      id="interactiveMap"
      style={{ height: "100%", width: "100%", position: "relative" }}
    >
      <MapContainer
        ref={mapRef}
        crs={L.CRS.Simple}
        bounds={[
          [0 - zoomIn + translY, 0 - zoomIn + translX],
          [850 + zoomIn + translY, 786 + zoomIn + translX],
        ]}
        style={{ height: "100%", width: "100%", background: "#F5F5F5" }}
        maxBounds={widerBounds}
        attributionControl={false}
        maxBoundsViscosity={1.0}
        minZoom={-2}
        maxZoom={2}
        zoom={0}
        scrollWheelZoom
        zoomControl={false}
      >
        {/* BACKGROUND MAP */}
        <ImageOverlay url={MapImage} bounds={bounds} />

        {/* AREA OUTLINES (all when zoomed out, or 1 when zoomed in) */}
        {Object.entries(AREAS).filter(([a]) => !area || a === area).map(([a, value]) => {
          return (
            <LeafletSVG {...value} key={`${a}-outline`} canvasH={size?.h ?? 0} onClick={() => { if (a !== area) navigate(`/map/${a}`) }} />
          );
        })}

        {/* AREA MARKERS (when zoomed out) */}
        <DelayedRemove visible={zoomedOutElementsState !== "exited"} delayTimeMS={600}>
          {Object.entries(AREAS).map(([area, areaData]) => {
            return (
              <Marker
                key={`${area}-marker`}
                position={[
                  (size?.h ?? 0) - (areaData.y + areaData.h / 2),
                  areaData.x + areaData.w / 2,
                ]} // [y, x]
                icon={L.divIcon({
                  className: `area-marker ${zoomedOutElementsState}`,
                  html: `
                  <div class="poi-chip">
                    <img class="poi-avatar" src="${areaData.displayImage64p}" />
                    <span class="poi-text">${areaData.displayName}</span>
                  </div>`,
                  iconAnchor: [100, 40], // adjust to position the chip relative to the coordinate
                })}
                interactive={false}
              />
            );
          })}
        </DelayedRemove>

        {/* AREA DETAILS (when zoomed in) */}
        {Object.entries(AREAS).map(([a, areaData]) => (
          <DelayedRemove key={`area-${a}`} visible={(area === a || deferredArea === a) && zoomedInElementsState !== "exited"} delayTimeMS={600}>
            {areaData.trails?.map((subValue, i) => (
              <LeafletSVG {...subValue} key={`trail-path-${a}-${i}`} className={`trail-path ${zoomedInElementsState}`} canvasH={size?.h ?? 0} />
            ))}
            {areaData.pointsOfInterest?.map((poi, i) => {
              // create a unique ID for showing the popup when clicked
              const markerId = `${poi.displayName}-${poi.x}-${poi.y}`;
              return (
                <Marker
                  key={`area-poi-${a}-${i}`}
                  ref={(m) => { m ? markerById.current.set(markerId, m) : markerById.current.delete(markerId) }}
                  position={[(size?.h ?? 0) - poi.y, poi.x]}
                  icon={L.icon({
                    iconUrl: poi.icon,
                    iconSize: [30, 30],
                    popupAnchor: [0, -15],
                    className: `point-of-interest ${zoomedInElementsState}`
                  })}
                >
                  <Popup>
                    <div
                      style={{ display: "flex", flexWrap: "nowrap", alignItems: "center", gap: "1em", width: "12em" }}
                      onClick={() => {
                        setSelectedPoi(poi);
                        onOpen();
                      }}
                    >
                      <img src={poi.displayImage64p} style={{ width: "3em", height: "3em", borderRadius: "8px" }} />
                      <div>
                        <span style={{ whiteSpace: "nowrap" }}>{poi.displayName}</span>
                        <br />
                        <span style={{ whiteSpace: "nowrap" }}>
                          <RatingGroup.Root
                            readOnly
                            count={5}
                            value={poi?.stars}
                            size="sm"
                            colorPalette={"yellow"}
                          >
                            <RatingGroup.HiddenInput />
                            <RatingGroup.Control />
                          </RatingGroup.Root>
                        </span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </DelayedRemove>
        ))}
      </MapContainer>

      {/* OVERLAY (when zoomed out) */}
      <DelayedRemove visible={zoomedOutElementsState !== "exited"} delayTimeMS={600}>
        <div className={`zoom-button-wrapper ${firstEnter ? "first-enter" : ""} ${zoomedOutElementsState}`}>
          <div className="tutorial-section" style={{ background: "white", borderRadius: "1em", flexGrow: 1, padding: "1em", boxShadow: "0px 6px 20px 0px #0000001F" }}>
            <p style={{ fontSize: "1.1em" }}>Welcome to the interactive map</p>
            <p><PiHandSwipeRight style={{ display: "inline-block" }} /> Use gestures to navigate </p>
            <p><PiHandTap style={{ display: "inline-block" }} /> Tap on any POI for more info</p>
          </div>
          <div className="zoom-buttons" style={{ background: "white", borderRadius: "1em", boxShadow: "0px 6px 20px 0px #0000001F" }}>
            <button
              type="button"
              style={{ pointerEvents: "auto", padding: "10px" }}
              onClick={() => mapRef.current?.zoomIn()}
              disabled={!mapRef.current || mapRef.current.getZoom() >= mapRef.current.getMaxZoom()}
            ><LuPlus size="2.5em" /></button>
            <br />
            <button
              type="button"
              style={{ pointerEvents: "auto", padding: "10px" }}
              onClick={() => mapRef.current?.zoomOut()}
              disabled={!mapRef.current || mapRef.current.getZoom() <= mapRef.current.getMinZoom()}
            ><LuMinus size="2.5em" /></button>
          </div>
        </div>
      </DelayedRemove>

      {/* OVERLAY (when zoomed in) */}
      <IconButton
        key="overlay-back-button"
        display={zoomedInElementsState === "entered" ? undefined : "none"}
        top={1}
        left={3}
        position={"absolute"}
        variant="ghost"
        zIndex={1100}
        onClick={() => navigate(-1)}
      >
        <MdArrowBackIos />
      </IconButton>
      {Object.entries(AREAS).map(([a, areaData]) => (
        <DelayedRemove key={`overlay-${a}`} visible={(area === a || deferredArea === a) && zoomedInElementsState !== "exited"} delayTimeMS={1000}>
          <div key="trails-list-wrapper" className={`trails-list-wrapper ${zoomedInElementsState}`}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "0.5em", margin: "1em" }}>
              {areaData.trails?.map((trail, i) => {
                const pointsOfInterest = areaData.pointsOfInterest;
                const facilities = trail.facilities ?? [];
                return (
                  <div key={i} style={{ display: "flex", gap: "1em", pointerEvents: "auto", background: "white", padding: "1em", borderRadius: "1.5em", boxShadow: "0 6px 20px rgba(0,0,0,0.15)" }}>
                    <div style={{ color: "white", backgroundColor: trail.displayColor, width: "1.5em", height: "1.5em", borderRadius: "100em", textAlign: "center", alignSelf: "flex-start" }}>{i + 1}</div>
                    <div style={{ flexGrow: 1 }}>
                      <div>{trail.displayName}</div>
                      <div style={{ fontSize: "14px" }}>{(trail.lengthInM ?? 0) / 1000} KM</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "14px" }}>Facilities on trail</div>
                      <div style={{ display: "flex", height: "2em" }}>
                        {facilities.map(fi => {
                          const poi = pointsOfInterest?.[fi];
                          if (!poi) return null;
                          return (
                            <img key={fi} src={pointsOfInterest[fi].icon} onClick={() => {
                              const markerId = `${poi.displayName}-${poi.x}-${poi.y}`;
                              markerById.current.get(markerId)?.openPopup();
                            }} />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </DelayedRemove>
      ))}

      <PoIDrawer
        open={open}
        onClose={onClose}
        poi={selectedPoi}
        dir={isRTL ? "rtl" : "ltr"}
        translations={t.poiDrawer}
      />{" "}
    </div>
  );
}
