import abbreviations from '../../data/abbreviations.json'
import { notFound } from 'next/navigation'

// Generate static paths for all abbreviations (for SEO)
export async function generateStaticParams() {
  return abbreviations.map((item) => ({
    slug: item.id,
  }))
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const item = abbreviations.find(a => a.id === params.slug)

  if (!item) {
    return {
      title: 'Not Found - AbbrevLah',
    }
  }

  return {
    title: `${item.abbreviation} - ${item.full_name} | AbbrevLah`,
    description: `${item.description} - Singapore medical abbreviation database.`,
    keywords: `${item.abbreviation}, ${item.full_name}, Singapore medical abbreviations, ${item.category}`,
  }
}

export default function AbbreviationPage({ params }) {
  const item = abbreviations.find(a => a.id === params.slug)

  if (!item) {
    notFound()
  }

  // Get related abbreviations
  const relatedItems = item.related
    ? abbreviations.filter(a =>
        (Array.isArray(item.related)
          ? item.related.includes(a.abbreviation)
          : item.related === a.abbreviation
        )
      )
    : []

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6">
          <a href="/" className="text-red-600 hover:text-red-700">← Back to Search</a>
        </div>

        {/* Main Content */}
        <div className="bg-white border-2 border-gray-200 rounded-lg p-8 shadow-lg mb-8">
          <div className="mb-4">
            <span className="bg-red-100 text-red-700 text-sm px-3 py-1 rounded-full">
              {item.category}
            </span>
          </div>

          <h1 className="text-5xl font-bold text-red-600 mb-4">
            {item.abbreviation}
          </h1>

          <h2 className="text-2xl text-gray-700 font-medium mb-6">
            {item.full_name}
          </h2>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 text-lg leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>

        {/* Related Terms */}
        {relatedItems.length > 0 && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Related Terms</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {relatedItems.map(related => (
                <a
                  key={related.id}
                  href={`/${related.id}`}
                  className="block bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-red-500 hover:shadow-lg transition"
                >
                  <h4 className="text-xl font-bold text-red-600 mb-1">
                    {related.abbreviation}
                  </h4>
                  <p className="text-sm text-gray-700 font-medium mb-1">
                    {related.full_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {related.description.slice(0, 80)}...
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* SEO Content */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-3">About {item.abbreviation}</h3>
          <p className="text-gray-600 mb-4">
            <strong>{item.abbreviation}</strong> stands for <strong>{item.full_name}</strong> in Singapore's healthcare system.
            This term is commonly used in {item.category.toLowerCase()} context across Singapore hospitals and medical facilities including SGH, TTSH, NUH, KKH, and other healthcare institutions.
          </p>
          <p className="text-gray-600">
            Understanding medical abbreviations like {item.abbreviation} is essential for healthcare professionals, medical students,
            nursing students, and anyone working in or interacting with Singapore's healthcare system.
          </p>
        </div>

        {/* AdSense Placeholder */}
        <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-8">
          <p className="text-gray-500">📢 AdSense Advertisement Space</p>
          <p className="text-sm text-gray-400 mt-2">Replace this with your Google AdSense code</p>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <a
            href="/"
            className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-red-700 transition"
          >
            Search More Abbreviations
          </a>
        </div>
      </div>
    </div>
  )
}
