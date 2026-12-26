import type { Metadata } from "next";
import { Toaster } from 'react-hot-toast';
import "./globals.css";

export const metadata: Metadata = {
  title: "My movie archive",
  description: "Your own archive for documenting watched movies and TV series",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: { background: '#211c1c', color: '#f1ecea', border: '1px solid #342c2c' },
              success: { iconTheme: { primary: '#b3262b', secondary: '#fff' } },
              error: { iconTheme: { primary: '#f26a6a', secondary: '#211c1c' } },
            }}
          />
      </body>
    </html>
  );
}
