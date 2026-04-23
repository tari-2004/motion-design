import './globals.css'
import CustomCursor from '@/components/CustomCursor'

export const metadata = {
  title: 'Motion Studio — Premium Production',
  description: 'Design-forward motion studio for ambitious brands.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          const theme = localStorage.getItem('theme') || 'dark';
          document.documentElement.setAttribute('data-theme', theme);
        `}} />
      </head>
      <body className="antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}