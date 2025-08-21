import { Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import StoreProvider from "@/lib/store-provider";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader } from "@/UIcomponent/Loader";
import ToastListener from "@/UIcomponent/ToastListener";
import Script from "next/script";
import AuthProvider from "@/components/AuthProvider";
import FloatingActionButton from "@/components/FloatingActionButton/FloatingActionButton";

const roboto_mono = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata = {
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      id="root"
      lang="en"
      className={roboto_mono.className}
      suppressHydrationWarning={true}
    >
      <head>
        <meta
          name="google-site-verification"
          content="RotTDWhfLaxd4VbgmH0JUwxJbojfqfbprCoGekYpOww"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />

        <Script id="ga4-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-F0LTWDHDDC');
          `}
        </Script>

        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KV25M8J');
          `}
        </Script>

        {/* Facebook Pixel Script */}
        <Script
          id="facebook-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1412397315940987');
              fbq('track', 'PageView');
            `,
          }}
        />
      </head>

      <body suppressHydrationWarning={true} className="bg-[#EDEDF3]">
        {/* <body suppressHydrationWarning={true} className="bg-white"> */}
        {typeof window !== "undefined" && (
          <>
            <noscript>
              <iframe
                src="https://www.googletagmanager.com/ns.html?id=GTM-KV25M8J"
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              ></iframe>
            </noscript>
            <noscript>
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src="https://www.facebook.com/tr?id=1412397315940987&ev=PageView&noscript=1"
              />
            </noscript>
          </>
        )}

        <StoreProvider>
          <AuthProvider>
            <Loader />
            <AppRouterCacheProvider>
              <ToastContainer />
              <ToastListener />

              <Navbar />
              {children}
              {/* <FloatingActionButton /> */}
              <Footer />
            </AppRouterCacheProvider>
          </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
