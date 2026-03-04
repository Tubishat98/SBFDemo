
import { useState } from "react";
import PanZoom from "../components/map-components/pan-zoom"
import MapImage from "../assets/map-page/map.png";
import MapOutlinePromenade from "../assets/map-page/map-outline-promenade.svg";
import MapOutlineUrbanWadi from "../assets/map-page/map-outline-urban-wadi.svg";
import MapOutlineWadiHanifa from "../assets/map-page/map-outline-wadi-hanifa.svg";
import MapPathWadiHanifa1 from "../assets/map-page/map-outline-wadi-hanifa-1.svg";
import MapPathWadiHanifa2 from "../assets/map-page/map-outline-wadi-hanifa-2.svg";
import MapPathWadiHanifa3 from "../assets/map-page/map-outline-wadi-hanifa-3.svg";

const MapPage = () => {
  const [zoomLevel, setZoomLevel] = useState(1);

  return (
    <div className="abc">
      <PanZoom onZoomChange={z => setZoomLevel(z)}>
        <div style={{ width: "100vw" }}></div>
        <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
          <img style={{ position: "absolute", width: "100%" }} src={MapImage} />
          <img style={{ position: "absolute", width: "100%" }} src={MapOutlinePromenade} />
          <img style={{ position: "absolute", width: "100%" }} src={MapOutlineUrbanWadi} />
          <img style={{ position: "absolute", width: "100%" }} src={MapOutlineWadiHanifa} />
          {zoomLevel > 2 && <>
            <img style={{ position: "absolute", width: "100%" }} src={MapPathWadiHanifa1} />
            <img style={{ position: "absolute", width: "100%" }} src={MapPathWadiHanifa2} />
            <img style={{ position: "absolute", width: "100%" }} src={MapPathWadiHanifa3} />
          </>}
        </div>
      </PanZoom>
    </div>
  )
}
export default MapPage