import { useState, type ReactNode } from "react";

import {
  TransformWrapper,
  TransformComponent,
  useControls,
  useTransformEffect,
} from "react-zoom-pan-pinch";

type PanZoomProps = {
  onZoomChange: (zoomLevel: number) => void;
  children: ReactNode; // Explicitly defining the children prop
};

const Controls = () => {
  const { zoomIn, zoomOut, resetTransform } = useControls();

  return (
    <div className="tools">
      <button onClick={() => zoomIn()}>+</button>
      <button onClick={() => zoomOut()}>-</button>
      <button onClick={() => resetTransform()}>x</button>
    </div>
  );
};

const PanZoom = (props: PanZoomProps) => {
  const [zoomLevel, setZoomLevel] = useState(1);

  return (
    <TransformWrapper
      initialScale={1}
      initialPositionX={200}
      initialPositionY={500}
      limitToBounds={true}
      onTransformed={(_, state) => {
        setZoomLevel(prev => {
          if (state.scale !== prev) {
            props.onZoomChange(state.scale);
          }
          return state.scale;
        })
      }}
    >
      {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
        <>
          <Controls />
          <TransformComponent
            wrapperStyle={{ width: "100vw"}}
          >
            {props.children}
          </TransformComponent>
        </>
      )}
    </TransformWrapper>
  );
};
export default PanZoom;