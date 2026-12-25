"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [markup, setMarkup] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        const response = await fetch("/legacy-body.html", { cache: "no-store" });
        if (!response.ok) throw new Error("Could not load the Elora page markup.");
        const body = await response.text();
        if (cancelled) return;
        setMarkup(body);
      } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : "Elora failed to load."); }
    }
    boot();
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (!markup) return;
    let disposed = false;
    const load = (src: string, type?: string) => new Promise<void>((resolve, reject) => {
      const script = document.createElement("script"); script.src = src; script.async = false;
      if (type) script.type = type;
      script.onload = () => resolve(); script.onerror = () => reject(new Error("Failed to load " + src));
      document.body.appendChild(script);
    });
    (async () => {
      try { await load("/app.js"); await load("/cabinet3d.js", "module"); }
      catch (e) { if (!disposed) setError(e instanceof Error ? e.message : "Elora scripts failed to load."); }
    })();
    return () => { disposed = true; };
  }, [markup]);
  if (error) return <main className="boot-error"><p>ELORA</p><span>{error}</span></main>;
  if (!markup) return <main className="boot-loading"><span className="boot-mark">✳</span><p>ELORA</p></main>;
  return <div id="elora-legacy-root" dangerouslySetInnerHTML={{ __html: markup }} />;
}
