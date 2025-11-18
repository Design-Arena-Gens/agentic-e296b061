import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Strong Parents, Strong Miracles",
  description: "A short emotional storyboard celebrating the strength of parents and their newborn miracle.",
  openGraph: {
    title: "Strong Parents, Strong Miracles",
    description: "A short emotional storyboard celebrating the strength of parents and their newborn miracle.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Parents holding their newborn in a gentle embrace"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Strong Parents, Strong Miracles",
    description: "A short emotional storyboard celebrating the strength of parents and their newborn miracle.",
    images: ["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"]
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
