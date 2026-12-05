import { describe, expect, it } from "vitest";
import { splitImageReference } from "../src/setup.js";

describe("splitImageReference", () => {
  it("splits an image and tag", () => {
    expect(splitImageReference("ghcr.io/goauthentik/server:2026.8")).toEqual({
      image: "ghcr.io/goauthentik/server",
      tag: "2026.8",
    });
  });

  it("keeps a registry port in the image", () => {
    expect(splitImageReference("127.0.0.1:5000/server:e2e")).toEqual({
      image: "127.0.0.1:5000/server",
      tag: "e2e",
    });
  });

  it("keeps a digest with the tag", () => {
    const digest = "sha256:a95847e86f6ba4255129ec9a7e02e1a1eae766e3360a81e9ee3e29e9eec8372a";
    expect(
      splitImageReference(`ghcr.io/goauthentik/server:2026.11.0-distroless@${digest}`),
    ).toEqual({
      image: "ghcr.io/goauthentik/server",
      tag: `2026.11.0-distroless@${digest}`,
    });
  });
});
