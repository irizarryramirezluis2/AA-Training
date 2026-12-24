import { createClient } from "@base44/sdk";
import { appParams } from "./lib/app-params.js";

const appId =
  appParams.appId ||
  import.meta.env.VITE_BASE44_APP_ID;

if (!appId) {
  console.error(
    "Base44 configuration is missing. Set VITE_BASE44_APP_ID."
  );
}

export const base44 = createClient({
  appId: appId || "MISSING_BASE44_APP_ID",
  token: appParams.token || undefined,
  appBaseUrl: appParams.appBaseUrl || undefined,
  functionsVersion: appParams.functionsVersion || undefined,
});

export default base44;