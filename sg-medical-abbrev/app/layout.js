import './globals.css'

export const metadata = {
  title: 'AbbrevLah - Singapore Medical Abbreviations Database',
  description: 'Comprehensive database of Singapore medical abbreviations, hospital names, healthcare terms, and clinical abbreviations used in Singapore healthcare system.',
  keywords: 'Singapore medical abbreviations, SGH, TTSH, NUH, KKH, medical terms Singapore, healthcare abbreviations, MOH, Medisave, MediShield Life',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <nav className="bg-red-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <a href="/" className="text-2xl font-bold">
                AbbrevLah! 🏥
              </a>
              <div className="flex gap-4">
                <a href="/" className="hover:text-red-200 transition">Home</a>
                <a href="/admin" className="hover:text-red-200 transition">Admin</a>
              </div>
            </div>
          </div>
        </nav>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-gray-100 border-t mt-16">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-gray-600">
              <p className="mb-2">AbbrevLah - Your go-to Singapore medical abbreviations database</p>
              <p className="text-sm">Understanding Singapore healthcare, one abbreviation at a time lah! 🇸🇬</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
