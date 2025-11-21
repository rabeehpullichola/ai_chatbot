import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "AI Chatbot - Powered by Advanced AI",
  description: "Experience intelligent conversations with our state-of-the-art AI chatbot",
  keywords: ["AI", "chatbot", "artificial intelligence", "conversation", "OpenAI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="animated-bg"></div>
        {children}
      </body>
    </html>
  );
}
