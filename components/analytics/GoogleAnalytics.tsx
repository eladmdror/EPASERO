import Script from 'next/script'

/**
 * Google Analytics 4. The property belongs to the team's own Google account
 * (media@epaserocontracting.com), set up 2026-11-27 so they can follow traffic
 * themselves.
 *
 * Page views on client-side navigation are not sent from here: GA4's enhanced
 * measurement ("page changes based on browser history events", on by default)
 * picks up App Router navigations on its own. Sending them here as well would
 * count every page twice.
 *
 * Rendered from SiteChrome, so it never loads inside /studio — editors working
 * in the dashboard would otherwise show up as visitors. Skipped in development
 * so local work does not pollute the numbers.
 */
const GA_MEASUREMENT_ID = 'G-W0CG2PSSS9'

const GoogleAnalytics = () => {
  if (process.env.NODE_ENV !== 'production') return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  )
}

export default GoogleAnalytics
