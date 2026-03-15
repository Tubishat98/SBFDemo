import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

function MainLayout() {
  return (
    <div
      id="globalWrapper"
      style={{
        height: "100vh",
        maxHeight: "100vh",
        display: "grid",
        gridTemplateRows: "1fr auto",
      }}
    >
      <div id="pageViewport" style={{ overflowY: "auto" }}>
        <Outlet />
      </div>
      <NavBar />
    </div>
  );
}

export default MainLayout;
