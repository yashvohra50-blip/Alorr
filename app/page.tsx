"use client";
import { useEffect, useState } from "react";
import CabinetScene from "./CabinetScene";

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
        if (!cancelled) setMarkup(body);
      } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : "Elora failed to load."); }
    }
    boot();
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (!markup) return;
    let disposed = false;
    const script = document.createElement("script");
    script.src = "/app.js";
    script.onload = () => { if (disposed) script.remove(); };
    script.onerror = () => { if (!disposed) setError("Elora interactions failed to load."); };
    document.body.appendChild(script);
    return () => { disposed = true; script.remove(); };
  }, [markup]);
  if (error) return <main className="boot-error"><p>ELORA</p><span>{error}</span></main>;
  if (!markup) return <main className="boot-loading"><span className="boot-mark">✳</span><p>ELORA</p></main>;
  return <><div id="elora-legacy-root" dangerouslySetInnerHTML={{ __html: markup }} /><CabinetScene /></>;
}
