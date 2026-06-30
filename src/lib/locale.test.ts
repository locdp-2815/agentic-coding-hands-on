import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, HOME_LOCALES, isSupportedLocale, LOGIN_LOCALES } from "@/src/lib/locale";

describe("locale config", () => {
  it("defaults to Vietnamese", () => {
    expect(DEFAULT_LOCALE).toBe("vi");
  });
  it("validates supported locales", () => {
    expect(isSupportedLocale("vi")).toBe(true);
    expect(isSupportedLocale("en")).toBe(true);
    expect(isSupportedLocale("ja")).toBe(true);
    expect(isSupportedLocale("fr")).toBe(false);
    expect(isSupportedLocale(undefined)).toBe(false);
  });
  it("offers VN/EN/JA on login, VN/EN on home (spec ID-58)", () => {
    expect(LOGIN_LOCALES).toEqual(["vi", "en", "ja"]);
    expect(HOME_LOCALES).toEqual(["vi", "en"]);
  });
});
