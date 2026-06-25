import './globals.css'
import { Navbar } from '@/components/navbar'

export const metadata = {
  title: 'Ghitaa Portfolio',
  description: 'Portfolio website of Brigitha - Web Junior Developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}