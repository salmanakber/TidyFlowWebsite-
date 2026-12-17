/**
 * Desktop installer downloads for /download.
 * When the Windows build is ready, drop the .exe in /public/downloads/
 * and set windows.available = true (update filename/version if needed).
 */
export const DESKTOP_VERSION = "0.1.0";

export type DesktopPlatformRelease = {
  id: "mac" | "windows";
  available: boolean;
  href: string;
  filename: string;
  sizeLabel: string | null;
  requirements: string;
  label: string;
  shortLabel: string;
};

export const DESKTOP_DOWNLOADS: Record<"mac" | "windows", DesktopPlatformRelease> = {
  mac: {
    id: "mac",
    available: true,
    href: "/downloads/TidyFlow-mac-0.1.0.dmg",
    filename: "TidyFlow-mac-0.1.0.dmg",
    sizeLabel: "6.7 MB",
    requirements: "macOS 12 Monterey or later · Apple silicon & Intel",
    label: "macOS",
    shortLabel: "Mac",
  },
  windows: {
    id: "windows",
    available: false,
    // Upload TidyFlow-win-0.1.0.exe here, then flip available to true.
    href: "/downloads/TidyFlow-win-0.1.0.exe",
    filename: "TidyFlow-win-0.1.0.exe",
    sizeLabel: null,
    requirements: "Windows 10 or later · 64-bit",
    label: "Windows",
    shortLabel: "Windows",
  },
};
