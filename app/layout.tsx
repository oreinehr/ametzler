import "./globals.css"
import SmoothScroll from "./components/SmoothScroll"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-br">
      <head>
        <link
          rel="stylesheet"
          href="https://use.typekit.net/pxs4pro.css"
        />
      </head>

      <body className="bg-black text-white font-sans">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}