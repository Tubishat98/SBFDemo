
export function addChatbot() {
    if (!document.getElementById("Microsoft_Omnichannel_LCWidget")) {
      const script = document.createElement("script");
      script.id = "Microsoft_Omnichannel_LCWidget";
      script.src = "https://oc-cdn-ocprod.azureedge.net/livechatwidget/scripts/LiveChatBootstrapper.js";
      script.async = true;
      script.setAttribute("v2", "");
      script.setAttribute("data-app-id", "e2741fcc-cd2e-4f56-8b2e-940ae4531a6d");
      script.setAttribute("data-lcw-version", "prod");
      script.setAttribute("data-org-id", "f8268dc8-7027-f011-9aed-6045bd027c31");
      script.setAttribute("data-org-url", "https://m-f8268dc8-7027-f011-9aed-6045bd027c31.us.omnichannelengagementhub.com");
      script.setAttribute("data-hide-chat-button", "true");
      script.setAttribute("data-color-override", "#00b6c9");
      script.setAttribute("data-customization-callback", "sbfLcwCustomization");

      document.body.appendChild(script);
    }
}

export function removeChatbot() {
    document.getElementById("Microsoft_Omnichannel_LCWidget_Chat_Iframe_Window")?.remove();
    document.getElementById("Microsoft_Omnichannel_LCWidget")?.remove();
    delete window.Microsoft;
}

export function setChatbotVisibility(visible: boolean) {
  const iframe = document.getElementById("Microsoft_Omnichannel_LCWidget_Chat_Iframe_Window");
  if (iframe) {
    iframe.style.display = visible ? "" : "none";
  }
}

export async function waitForChatbotClose() {
    return new Promise<void>(resolve => {
      const interval = setInterval(() => {
        const iframe = document.getElementById("Microsoft_Omnichannel_LCWidget_Chat_Iframe_Window");
        if (!iframe?.offsetWidth && !iframe?.offsetHeight) {
            clearInterval(interval);
          resolve();
        }
      }, 100);
    });
}