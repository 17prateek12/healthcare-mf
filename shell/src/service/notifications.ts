import useStore from "../store/useStore";
export async function ensureNotificationPermission(): Promise<NotificationPermission> {
  if (!("Notification" in window)) return "denied";

  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";

  return await Notification.requestPermission();
}

export async function notifyPatientAdded(args: {
  patientId: string;
  condition: string;
  totalPatients: number;
}) {
  try {
    const permission = await ensureNotificationPermission();

    if (permission !== "granted") {
      console.warn("❌ Notification permission not granted");
      return;
    }

    const title = "✅ Patient Added";
    const body = `ID: ${args.patientId} • ${args.condition} • Total: ${args.totalPatients}`;

    useStore.getState().addNotification({
      id: `patient-${args.patientId}-${Date.now()}`,
      title,
      body,
      read: false,
      createdAt: Date.now(),
    });

    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();

      if (reg) {
        await reg.showNotification(title, {
          body,
          tag: `patient-${args.patientId}`,
          data: { url: "/patients" },
        });

        console.log("🔔 Notification via SW");
        return;
      }
    }

    // 🔥 fallback
    new Notification(title, { body });
    console.log("🔔 Notification via fallback");

  } catch (err) {
    console.error("❌ Notification error:", err);
  }
}