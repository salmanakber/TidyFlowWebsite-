"use client";

import React, { useEffect } from "react";
import { LOGIN_URL, NAV_AUTH_SCRIPT_URL } from "../config/appLinks";

const SCRIPT_ID = "tf-nav-auth-script";
const AUTH_SELECTOR = "#tf-login, #tf-login-mobile";

type AuthLoginLinkProps = {
  id?: string;
  loginLabel: string;
  dashboardLabel?: string;
  /** When set, logged-out state uses this href instead of the app login URL */
  loggedOutHref?: string;
  className?: string;
};

type NavAuthPayload = {
  source?: string;
  loggedIn?: boolean;
  portal?: string;
  label?: string;
  href?: string;
  workspaceHref?: string;
};

/**
 * Session-aware Login / Dashboard control.
 * Loads https://app.tidyflowapp.com/embed/nav-auth.js against #tf-login / #tf-login-mobile.
 * Optional loggedOutHref keeps a custom CTA (e.g. Get Started → subscribe) when logged out.
 */
export default function AuthLoginLink({
  id = "tf-login",
  loginLabel,
  dashboardLabel = "Go to dashboard",
  loggedOutHref,
  className = "",
}: AuthLoginLinkProps) {
  useEffect(() => {
    if (typeof document === "undefined") return;

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = NAV_AUTH_SCRIPT_URL;
      script.async = true;
      script.dataset.selector = AUTH_SELECTOR;
      script.dataset.loginLabel = loginLabel;
      script.dataset.dashboardLabel = dashboardLabel;
      document.body.appendChild(script);
    } else {
      script.dataset.selector = AUTH_SELECTOR;
      script.dataset.dashboardLabel = dashboardLabel;
      // Prefer the desktop login label on the shared script when both mounts exist;
      // mobile overrides its own node after each auth message.
      if (id === "tf-login") {
        script.dataset.loginLabel = loginLabel;
      }
      const w = window as Window & { TidyFlowNavAuth?: { refresh?: () => void } };
      w.TidyFlowNavAuth?.refresh?.();
    }

    if (!loggedOutHref) return;

    const applyLoggedOutOverride = (payload: NavAuthPayload) => {
      if (payload.loggedIn) return;
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = loginLabel;
      el.setAttribute("href", loggedOutHref);
      el.removeAttribute("data-tf-logged-in");
    };

    const onMessage = (event: MessageEvent) => {
      const data = event.data as NavAuthPayload | undefined;
      if (!data || data.source !== "tidyflow-nav-auth") return;
      // Run after nav-auth.js apply() so subscribe CTA wins when logged out
      window.setTimeout(() => applyLoggedOutOverride(data), 0);
    };

    window.addEventListener("message", onMessage);
    // Initial paint before iframe responds
    applyLoggedOutOverride({ loggedIn: false });

    return () => window.removeEventListener("message", onMessage);
  }, [id, loginLabel, dashboardLabel, loggedOutHref]);

  return (
    <a id={id} href={loggedOutHref || LOGIN_URL} className={className}>
      {loginLabel}
    </a>
  );
}
