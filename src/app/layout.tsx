import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "STILL HERE — Depression Companion", description: "You don't have to be OK. You just have to be here." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col font-sans text-[20px]">{children}</body></html>; }
