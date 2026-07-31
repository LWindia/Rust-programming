import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rust.lwindia.com'),
  title: {
    default: 'Rust Programming Training | LinuxWorld | Mentored by Vimal Daga Sir',
    template: '%s | Rust Programming Training',
  },
  description:
    'Master memory-safe, high-performance Rust programming from scratch. 12-module, 100% hands-on training covering ownership, borrow checker, concurrency, cargo & real projects. Mentored by Vimal Daga Sir. Enroll at ₹1,900.',
  icons: {
    icon: '/WHITE LW.png',
    shortcut: '/WHITE LW.png',
    apple: '/WHITE LW.png',
  },
  keywords: [
    'Rust programming course',
    'Rust training India',
    'learn Rust programming',
    'Rust course online',
    'Vimal Daga Rust',
    'LinuxWorld Rust',
    'Rust programming for beginners',
    'systems programming course',
    'memory safety Rust',
    'ownership borrow checker',
    'Rust cargo tutorial',
    'Rust concurrency',
    'Rust language training',
    'Rust certification',
    'high performance programming',
    'Rust hands-on training',
    'best Rust course',
    'Rust programming 2024',
    'Rust developer training',
    'learn Rust from scratch',
  ],
  authors: [{ name: 'Vimal Daga' }, { name: 'LinuxWorld' }],
  creator: 'LinuxWorld',
  publisher: 'LinuxWorld',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Rust Programming Training | Mentored by Vimal Daga Sir',
    description:
      'Master memory-safe, high-performance Rust programming from scratch. 12 modules, 50+ practical examples, 100% hands-on. Only ₹1,900.',
    type: 'website',
    siteName: 'LinuxWorld - Rust Programming Training',
    locale: 'en_IN',
    url: 'https://rust.lwindia.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rust Programming Training | Mentored by Vimal Daga Sir',
    description:
      'Master Rust from scratch with 12 hands-on modules. Mentored by Vimal Daga Sir. Only ₹1,900.',
    creator: '@linaboraoffice',
  },
  alternates: {
    canonical: 'https://rust.lwindia.com',
  },
  category: 'Education',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','535707234203661');fbq('track','PageView');`,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=535707234203661&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Course',
              name: 'Rust Programming Training',
              description: 'Master memory-safe, high-performance Rust programming from scratch. 12-module, 100% hands-on training program.',
              provider: {
                '@type': 'Organization',
                name: 'LinuxWorld',
                url: 'https://www.lwindia.com',
              },
              instructor: {
                '@type': 'Person',
                name: 'Vimal Daga',
                jobTitle: 'Cloud & AI Mentor',
              },
              offers: {
                '@type': 'Offer',
                price: '1900',
                priceCurrency: 'INR',
                availability: 'https://schema.org/InStock',
                url: 'https://rzp.io/rzp/rust-programming26',
              },
              courseMode: 'Online',
              numberOfCredits: 12,
              hasCourseInstance: {
                '@type': 'CourseInstance',
                courseMode: 'Online',
                startDate: '2026-08-08',
                endDate: '2026-08-09',
                courseSchedule: {
                  '@type': 'Schedule',
                  repeatCount: 2,
                  duration: 'PT6H',
                },
                instructor: {
                  '@type': 'Person',
                  name: 'Vimal Daga',
                },
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                bestRating: '5',
                ratingCount: '1000',
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
