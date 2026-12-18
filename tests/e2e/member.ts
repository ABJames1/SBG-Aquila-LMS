import { createHmac } from "node:crypto";
import { test as base, expect } from "@playwright/test";

// Existing participant tests start with memberships, but no completed work.
export const test = base.extend({
  storageState: async ({ baseURL }, provide) => {
    const keys = { cloud: "CLOUD-2026", web: "WEB-2026", ai: "ML-2026" };
    const cookies = Object.entries(keys).map(([id, key]) => ({
      name: "aquila-" + id,
      value: createHmac("sha256", key)
        .update("aquila:" + id)
        .digest("hex"),
      domain: new URL(baseURL!).hostname,
      path: "/",
      httpOnly: true,
      sameSite: "Lax" as const,
      secure: false,
      expires: -1,
    }));
    await provide({ cookies, origins: [] });
  },
});
export { expect };
