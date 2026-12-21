import "./globals.css";

export const metadata = {
  title: "The Times of MSME - MSME News, Trends & Insights",
  description:
    "The Times of MSME is one of the fastest-growing platforms dedicated to empowering the business community with MSME news, policy, finance, startups, and insights.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=PT+Serif:ital,wght@0,400;0,700;1,700&family=Roboto:wght@400;500;700&family=Work+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-white text-[#111111] antialiased">{children}</body>
    </html>
  );
}
