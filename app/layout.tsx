import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AttentionLab — How transformers actually work, computed live",
  description:
    "Type a sentence and watch real scaled dot-product self-attention -- the mechanism behind every modern LLM -- compute live in your browser. Real matrix math, no pre-canned examples.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
