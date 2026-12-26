"use client";

import { Check, Copy, Globe2, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";

const indiaTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(indiaTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <span className="local-time">
      <Globe2 size={17} /> India{time && <span>·&nbsp; {time} IST</span>}
    </span>
  );
}

export function CopyEmail() {
  const [message, setMessage] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setMessage("Copied!");
    } catch {
      setMessage("Select the address to copy it");
    }
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setMessage(""), 2800);
  }
  return (
    <span className="copy">
      <button className="icon-button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {message === "Copied!" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="copy-message" role="status">{message}</span>
    </span>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.71 1.26 3.38.96.1-.75.41-1.26.74-1.55-2.57-.3-5.28-1.3-5.28-5.73 0-1.27.45-2.3 1.2-3.12-.12-.3-.52-1.48.12-3.07 0 0 .98-.31 3.2 1.19a11 11 0 0 1 5.8 0c2.21-1.5 3.19-1.19 3.19-1.19.64 1.59.24 2.77.12 3.07.75.82 1.2 1.85 1.2 3.12 0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2Q0 0 2 0Zm3.45 3.1a2.12 2.12 0 1 0 0 4.24 2.12 2.12 0 1 0 0-4.24ZM3.6 9h3.7v11.4H3.6V9Zm6 0h3.5v1.55c.5-.99 1.8-1.85 3.6-1.85 3.8 0 4.1 2.6 4.1 5.8v5.9h-3.65v-5.6c0-1.45-.02-3.1-1.95-3.1-1.95 0-2.05 1.48-2.05 3v5.7H9.6Z" />
        </svg>
      </a>
      <a href={`mailto:${siteConfig.email}`} aria-label="Email Abhishek" title="Email Abhishek"><Mail size={22} /></a>
    </div>
  );
}
