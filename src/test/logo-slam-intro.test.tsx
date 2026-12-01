import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const complete = vi.hoisted(() => vi.fn());
vi.mock("@/components/site", () => ({ signalIntroComplete: complete }));

beforeEach(() => { vi.resetModules(); complete.mockClear(); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("logo opening playback", () => {
  it("plays on a fresh page load even after an earlier visit this session", async () => {
    sessionStorage.setItem("mw-logo-slam-played", "1");
    const { LogoSlamIntro } = await import("@/components/logo-slam-intro");
    const first = render(<LogoSlamIntro />);
    expect(first.container.childElementCount).toBe(1);
    first.unmount();
    const second = render(<LogoSlamIntro />);
    expect(second.container.childElementCount).toBe(0);
  });

  it("skips playback when reduced motion is requested", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener() {}, removeEventListener() {} } as unknown as MediaQueryList);
    const { LogoSlamIntro } = await import("@/components/logo-slam-intro");
    const opening = render(<LogoSlamIntro />);
    expect(opening.container.childElementCount).toBe(0);
    expect(complete).toHaveBeenCalledOnce();
  });
});
