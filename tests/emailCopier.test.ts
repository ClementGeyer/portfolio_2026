import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createEmailCopier } from "@/lib/emailCopier";

const EMAIL = "cge.devpro@gmail.com";

function setup(writeText?: (text: string) => Promise<void>) {
  vi.stubGlobal("navigator", writeText ? { clipboard: { writeText } } : {});
  const onCopied = vi.fn();
  return { onCopied, copier: createEmailCopier(EMAIL, onCopied) };
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("createEmailCopier", () => {
  it("copies the address and shows the copied state for 1800 ms", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const { copier, onCopied } = setup(writeText);
    await copier.copy();
    expect(writeText).toHaveBeenCalledWith(EMAIL);
    expect(onCopied.mock.calls).toEqual([[true]]);
    vi.advanceTimersByTime(1799);
    expect(onCopied.mock.calls).toEqual([[true]]);
    vi.advanceTimersByTime(1);
    expect(onCopied.mock.calls).toEqual([[true], [false]]);
  });

  it("restarts the delay when the address is copied again", async () => {
    const { copier, onCopied } = setup(vi.fn().mockResolvedValue(undefined));
    await copier.copy();
    vi.advanceTimersByTime(1000);
    await copier.copy();
    vi.advanceTimersByTime(1799);
    expect(onCopied).not.toHaveBeenCalledWith(false);
    vi.advanceTimersByTime(1);
    expect(onCopied).toHaveBeenLastCalledWith(false);
  });

  it("stays silent when the browser refuses the write", async () => {
    const { copier, onCopied } = setup(vi.fn().mockRejectedValue(new Error("denied")));
    await expect(copier.copy()).resolves.toBeUndefined();
    expect(onCopied).not.toHaveBeenCalled();
  });

  it("stays silent when the clipboard API is missing", async () => {
    const { copier, onCopied } = setup();
    await expect(copier.copy()).resolves.toBeUndefined();
    expect(onCopied).not.toHaveBeenCalled();
  });

  it("does not report anything after being disposed", async () => {
    const { copier, onCopied } = setup(vi.fn().mockResolvedValue(undefined));
    await copier.copy();
    copier.dispose();
    vi.runAllTimers();
    expect(onCopied.mock.calls).toEqual([[true]]);
  });
});
