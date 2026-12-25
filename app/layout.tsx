import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ELORA — The Art of Scent", description: "Discover the world of Elora fragrances." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
