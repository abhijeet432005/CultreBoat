import { Big_Shoulders, Hanken_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Cursor from "@/components/Cursor";
import "./globals.css";
import Preloader from "@/components/Preloader";
import ShaderBackground from "@/components/ShaderBackground";
import PageTransition from "@/components/PageTransition";

const display = Big_Shoulders({ subsets: ["latin"], variable: "--f-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-body" });

export const metadata = {
  title: "Cultreboat",
  description: "A creative studio for brand strategy and digital creation.",
};
const themeInit = `try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;if(sessionStorage.getItem('seen'))document.documentElement.classList.add('seen')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        {/* <ShaderBackground /> */}
        <Preloader />
        <PageTransition />
        <SmoothScroll>
          <Cursor />
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
