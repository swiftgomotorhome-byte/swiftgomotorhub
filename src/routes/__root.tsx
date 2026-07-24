import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: 'SwiftGo Motorhub | Buy, Sell, Finance, Trade & Hire Cars',
      },
      {
        name: 'description',
        content:
          'SwiftGo Motorhub delivers excellence in car sales, financing, trade-ins, car hire, and vehicle sales on your behalf for only 1% commission.',
      },
      { name: 'theme-color', content: '#0b0b0c' },
      {
        property: 'og:title',
        content: 'SwiftGo Motorhub — We Deliver Excellence',
      },
      {
        property: 'og:description',
        content:
          'Your trusted partner for car sales, financing, trade-ins, car hire, and 1% commission vehicle sales.',
      },
      { property: 'og:image', content: '/assets/swiftgo-logo.png' },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/assets/swiftgo-logo.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;0,800;1,600;1,700&family=Manrope:wght@400;500;600;700&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
