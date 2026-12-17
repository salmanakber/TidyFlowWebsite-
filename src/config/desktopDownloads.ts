/**
 * Desktop downloads for /download.
 * Swap files under /public/downloads/ and update href/filename/sizeLabel as needed.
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
  /** Optional tip shown under the download button (e.g. Windows SmartScreen). */
  installNote?: string;
};

export const DESKTOP_DOWNLOADS: Record<"mac" | "windows", DesktopPlatformRelease> = {
  mac: {
    id: "mac",
    available: true,
    href: "/downloads/TidyFlow-mac-0.1.0.dmg",
    filename: "TidyFlow-mac-0.1.0.dmg",
    sizeLabel: "6.7 MB",
    requirements: "Works on Mac computers running macOS 12 or newer",
    label: "Mac",
    shortLabel: "Mac",
  },
  windows: {
    id: "windows",
    available: true,
    href: "/downloads/TidyFlow-win-0.1.0-setup.exe",
    filename: "TidyFlow-win-0.1.0-setup.exe",
    sizeLabel: "3.1 MB",
    requirements: "Works on Windows 10 and 11 (64-bit)",
    label: "Windows",
    shortLabel: "Windows",
    installNote:
      "Tip: right-click the downloaded file → Run as administrator. If Windows shows an unknown publisher warning, choose More info → Run anyway to finish setup.",
  },
};
