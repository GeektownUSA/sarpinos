'use client';
import { useEffect } from 'react';
import Script from 'next/script';
import Footer from '@/app/components/Footer'
import Navigation from '@/app/components/Navigation'
import './styles/global.css'
import './styles/animate.css';
import { StoreProvider } from './context/useStoreProvider';
import { ThemeProvider } from './context/useThemeProvider';
import { NavLocatorProvider } from './context/useNavLocatorProvider';
import MobileOrderBtn from '@/app/components/MobileOrderBtn';

// Google Tag Manager container "Web site production". GA4 (G-GWW0B5H4YJ),
// Google Ads and the Seers consent banner (CMP) are all managed inside this
// container, so no Google tags are hard-coded here. Consent Mode defaults are
// set by the Seers tag on GTM's Consent Initialization trigger.
const GTM_ID = 'GTM-NKNFVW';

export default function RootLayout({ children }) {
  useEffect(() => {
    
    var s = document.createElement('script'); 
    var h = document.querySelector('head') || document.body; 
    s.src = 'https://acsbapp.com/apps/app/dist/js/app.js'; 
    s.async = true; 
    s.onload = function(){ 
      acsbJS.init({ statementLink : '', footerHtml : '', hideMobile : false, hideTrigger : false, disableBgProcess : false, language : 'en', position : 'right', leadColor : '#146FF8', triggerColor : '#146FF8', triggerRadius : '50%', triggerPositionX : 'left', triggerPositionY : 'bottom', triggerIcon : 'people', triggerSize : 'bottom', triggerOffsetX : 20, triggerOffsetY : 20, mobile : { triggerSize : 'small', triggerPositionX : 'left', triggerPositionY : 'bottom', triggerOffsetX : 10, triggerOffsetY : 10, triggerRadius : '20' } }); 
    }; 
    h.appendChild(s);

    // Clean up the script on component unmount
    return () => {
      document.head.removeChild(s);
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="true" />
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="true" />
        <script defer type="text/javascript" src="https://myaskai.com/api/1.1/wf/embed-v2?i=vo9hbXcKD7t1GipmWGoZzNfniNd5h5" id="vo9hbXcKD7t1GipmWGoZzNfniNd5h5" async={true}></script>
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <StoreProvider>
          <NavLocatorProvider>
            <ThemeProvider>
              <Navigation />
              {children}
            </ThemeProvider>
            <MobileOrderBtn />
            <Footer />
          </NavLocatorProvider>
        </StoreProvider>
      </body>
    </html>
  )
}
