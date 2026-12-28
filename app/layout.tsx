import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"; 
import { ScreenProvider } from '@/contexts/ScreenContext'
import { UIProvider } from '@/contexts/UIContext'
import { SearchFilterProvider } from '@/contexts/SearchFilterContext';
import { AuthProvider } from '@/contexts/AuthContext'
import { UserProvider } from  '@/contexts/UserContext'
import { ShopsProvider } from '@/contexts/ShopsContext'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "飯どこ！",
  description: "なに食べたい？が迷わず、決めれる スワイプでパパッと候補を決めちゃおう！",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ShopsProvider>
          <SearchFilterProvider>   
            <ScreenProvider>
              <UIProvider>
                  <AuthProvider>
                    <UserProvider>
                        {children}
                    </UserProvider>
                  </AuthProvider>               
              </UIProvider>
            </ScreenProvider>
          </SearchFilterProvider>
        </ShopsProvider>
      </body>
    </html>
  );
}
