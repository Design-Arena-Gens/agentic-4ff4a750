import './globals.css'

export const metadata = {
  title: 'OrbisLinks FAQ Chatbot',
  description: 'Get answers to your OrbisLinks questions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
