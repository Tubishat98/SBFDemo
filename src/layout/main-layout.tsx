import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import chatIcon from "../assets/images/chatIcon.svg";

declare global {
  interface Window {
    Microsoft?: any;
  }
}

function MainLayout() {
  const [chatReady, setChatReady] = useState(false);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    const handleReady = () => {
      setChatReady(true);
      console.log("Live chat is ready");
    };

    window.addEventListener("lcw:ready", handleReady);

    if (!document.getElementById("Microsoft_Omnichannel_LCWidget")) {
      const script = document.createElement("script");
      script.id = "Microsoft_Omnichannel_LCWidget";
      script.src =
        "https://oc-cdn-ocprod.azureedge.net/livechatwidget/scripts/LiveChatBootstrapper.js";
      script.async = true;
      script.setAttribute(
        "data-app-id",
        "e2741fcc-cd2e-4f56-8b2e-940ae4531a6d",
      );
      script.setAttribute("data-lcw-version", "prod");
      script.setAttribute(
        "data-org-id",
        "f8268dc8-7027-f011-9aed-6045bd027c31",
      );
      script.setAttribute(
        "data-org-url",
        "https://m-f8268dc8-7027-f011-9aed-6045bd027c31.us.omnichannelengagementhub.com",
      );
      script.setAttribute("data-hide-chat-button", "true");

      document.body.appendChild(script);
      scriptLoadedRef.current = true;
    } else {
      scriptLoadedRef.current = true;
    }

    return () => {
      window.removeEventListener("lcw:ready", handleReady);
    };
  }, []);

  const openChat = () => {
    try {
      if (!chatReady) {
        console.log("Chat widget is not ready yet");
        return;
      }

      window.Microsoft?.Omnichannel?.LiveChatWidget?.SDK?.startChat();
    } catch (error) {
      console.error("Failed to open chat:", error);
    }
  };

  return (
    <div
      id="globalWrapper"
      style={{
        height: "100vh",
        maxHeight: "100vh",
        display: "grid",
        gridTemplateRows: "1fr auto",
        position: "relative",
      }}
    >
      <div id="pageViewport" style={{ overflowY: "auto" }}>
        <Outlet />
      </div>

      <button
        onClick={openChat}
        style={{
          position: "fixed",
          right: "20px",
          bottom: "100px",
          width: "80px",
          height: "80px",
          border: "none",
          background: "transparent",
          padding: 0,
          cursor: "pointer",
          zIndex: 9999,
        }}
      >
        <img
          src={chatIcon}
          alt="Open chat"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </button>

      <NavBar />
    </div>
  );
}

export default MainLayout;
