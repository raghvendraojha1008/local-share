import { useEffect, useRef } from "react";
import { App } from "@capacitor/app";
import { useUIBackStack } from "@/hooks/useUIBackStack";

export const useAndroidBackButton = (onNavigateBack: () => boolean) => {
  const lastBackPress = useRef(0);

  useEffect(() => {
    const isNative = !!(window as any).Capacitor?.isNativePlatform;
    if (!isNative) return;

    let listenerHandle: any;

    const setupListener = async () => {
      listenerHandle = await App.addListener("backButton", () => {
        const state = useUIBackStack.getState();

        // 1️⃣ IMAGE VIEWER
        if (state.imageViewerOpen) {
          state.closeImageViewer();
          return;
        }

        // 2️⃣ ANY OPEN DIALOG OR SHEET
        if (state.dialogStack.length > 0) {
          const last = state.dialogStack[state.dialogStack.length - 1];
          state.popDialog(last);
          return;
        }
        if (state.sheetStack.length > 0) {
          const last = state.sheetStack[state.sheetStack.length - 1];
          state.popSheet(last);
          return;
        }

        // 3️⃣ ROUTER BACK
        const handled = onNavigateBack();
        if (handled) return;

        // 4️⃣ DOUBLE BACK EXIT
        const now = Date.now();
        if (now - lastBackPress.current < 1500) {
          App.exitApp();
          return;
        }

        lastBackPress.current = now;

        // 5️⃣ CUSTOM TOAST
        const toast = document.createElement("div");
        toast.innerText = "Press back again to exit";
        toast.style.position = "fixed";
        toast.style.bottom = "80px";
        toast.style.left = "50%";
        toast.style.transform = "translateX(-50%)";
        toast.style.background = "rgba(0,0,0,0.8)";
        toast.style.color = "white";
        toast.style.padding = "12px 20px";
        toast.style.borderRadius = "8px";
        toast.style.zIndex = "9999";
        toast.style.fontSize = "14px";
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.3s";

        document.body.appendChild(toast);
        requestAnimationFrame(() => {
          toast.style.opacity = "1";
        });

        setTimeout(() => {
          toast.style.opacity = "0";
          setTimeout(() => document.body.removeChild(toast), 300);
        }, 1200);
      });
    };

    setupListener();

    return () => {
      if (listenerHandle) listenerHandle.remove();
    };
  }, [onNavigateBack]);
};
