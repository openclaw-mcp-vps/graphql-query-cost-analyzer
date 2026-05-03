import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GraphQL Query Cost Analyzer',
  description: 'Analyze GraphQL query complexity, depth, and cost implications with optimization suggestions and budget alerts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2dcf3664-8b13-4852-a320-d51d503682e4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
