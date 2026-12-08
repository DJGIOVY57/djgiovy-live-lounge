import { afterEach, describe, expect, it } from "vitest";
import { GOOGLE_TAG_MANAGER_SCRIPT } from "./google-tag-manager";

describe("Google Tag Manager", () => {
  afterEach(() => {
    document.head.innerHTML = "";
    Reflect.deleteProperty(window, "dataLayer");
  });

  it("loads GTM-5TZBXPKV once and queues one startup event", () => {
    document.head.innerHTML = "<script></script>";
    const initialize = new Function("window", "document", GOOGLE_TAG_MANAGER_SCRIPT);
    initialize(window, document);
    initialize(window, document);

    const scripts = document.querySelectorAll<HTMLScriptElement>("#google-tag-manager");
    expect(scripts).toHaveLength(1);
    expect(scripts[0]?.src).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-5TZBXPKV");
    expect(scripts[0]?.async).toBe(true);
    const dataLayer = Reflect.get(window, "dataLayer") as Array<{ event: string; "gtm.start": number }>;
    expect(dataLayer).toHaveLength(1);
    expect(dataLayer[0]?.event).toBe("gtm.js");
    expect(dataLayer[0]?.["gtm.start"]).toBeGreaterThan(0);
  });
});