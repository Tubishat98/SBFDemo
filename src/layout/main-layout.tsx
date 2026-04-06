import { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import NavBar from "../components/NavBar";
import LoadingScreen from "../components/LoadingScreen";
import chatIcon from "../assets/images/chatIcon.svg";
import { useUser } from "../context/UserContext";

declare global {
  interface Window {
    Microsoft?: any;
  }
}

function MainLayout() {
  const [chatReady, setChatReady] = useState(false);
  const location = useLocation();
  const { data: user } = useUser();

  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  useEffect(() => {
    document.body.style.background = "#F5F5F5";
  }, []);

  const chatbotIconPosition = useMemo(() => {
    const isFullscreen = window.matchMedia('(display-mode: fullscreen)').matches;
    const isIOS = true;
    const vMod = isFullscreen && isIOS ? 30 : 0;
    if (location.pathname.startsWith("/map/")) {
      return { hidden: false, bottom: `calc(30% + ${55+vMod}px)` };
    } else if (location.pathname.startsWith("/map")) {
      return { hidden: false, bottom: `${213+vMod}px` };
    } else {
      return { hidden: false, bottom: `${75+vMod}px` };
    }
  }, [location.pathname])

  useEffect(() => {
    const handleReady = () => {
      setChatReady(true);
      console.log("Live chat is ready");
    };

    window.addEventListener("lcw:ready", handleReady);

    if (!document.getElementById("Microsoft_Omnichannel_LCWidget")) {
      const script = document.createElement("script");
      script.id = "Microsoft_Omnichannel_LCWidget";
      script.src = "https://oc-cdn-ocprod.azureedge.net/livechatwidget/scripts/LiveChatBootstrapper.js";
      script.async = true;
      script.setAttribute("data-app-id", "e2741fcc-cd2e-4f56-8b2e-940ae4531a6d");
      script.setAttribute("data-lcw-version", "prod");
      script.setAttribute("data-org-id", "f8268dc8-7027-f011-9aed-6045bd027c31");
      script.setAttribute("data-org-url", "https://m-f8268dc8-7027-f011-9aed-6045bd027c31.us.omnichannelengagementhub.com");
      script.setAttribute("data-hide-chat-button", "true");
      script.setAttribute("data-color-override", "#00b6c9");

      document.body.appendChild(script);
    } else {
      setChatReady(true);
    }

    return () => {
      window.removeEventListener("lcw:ready", handleReady);
    };
  }, []);

  const openChat = () => {
    try {
      console.log("chatReady:", chatReady);
      console.log("Microsoft:", window.Microsoft);

      if (!window.Microsoft?.Omnichannel?.LiveChatWidget?.SDK) {
        console.log("Chat SDK is not available yet");
        return;
      }

      if (user) {
        window.Microsoft.Omnichannel.LiveChatWidget.SDK.setContextProvider(() => {
          return {
            fullName: `${user.firstName} ${user.lastName}`,
            emailAddress: user.email,
          };
        });
      }

      setTimeout(() => {
        window.Microsoft.Omnichannel.LiveChatWidget.SDK.startChat();
      }, 50);
    } catch (error) {
      console.error("Failed to open chat:", error);
    }
  };

  return (
    <div
      id="globalWrapper"
      style={{
        height: "100dvh",
        maxHeight: "100dvh",
        display: "grid",
        gridTemplateRows: "1fr auto",
        position: "relative",
      }}
    >
      <div id="pageViewport" style={{ overflowY: "auto" }}>
        {isLoading ? <LoadingScreen /> : <Outlet />}
      </div>

      {!chatbotIconPosition.hidden && (
        <button
          id="chatbotButton"
          type="button"
          onClick={openChat}
          style={{
            position: "fixed",
            right: "15px",
            bottom: chatbotIconPosition.bottom,
            width: "60px",
            height: "60px",
            border: "none",
            background: "transparent",
            padding: 0,
            cursor: "pointer",
            zIndex: 1400,
            pointerEvents: "auto",
          }}
        >
          <img
            src={chatIcon}
            alt="Open chat"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              pointerEvents: "none",
            }}
          />
        </button>
      )}

      <NavBar />
    </div>
  );
}

export default MainLayout;
