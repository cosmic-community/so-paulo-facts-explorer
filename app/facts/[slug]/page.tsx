// app/facts/[slug]/page.tsx
import { getFactBySlug, getFacts } from '@/lib/cosmic'
import { Fact } from '@/types'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

export const revalidate = 60;

// Generate static params for all facts
export async function generateStaticParams() {
  const facts = await getFacts() as Fact[];
  
  return facts.map((fact) => ({
    slug: fact.slug,
  }));
}

// Generate metadata for each fact page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fact = await getFactBySlug(slug) as Fact | null;
  
  if (!fact) {
    return {
      title: 'Fact Not Found',
    };
  }

  return {
    title: `${fact.metadata.headline} | São Paulo Facts`,
    description: fact.metadata.short_description || `Learn about ${fact.metadata.headline}`,
  };
}

export default async function FactPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fact = await getFactBySlug(slug) as Fact | null;

  if (!fact) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 font-medium"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to all facts
        </Link>

        {/* Fact Header */}
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Featured Image */}
          {fact.metadata.featured_image && (
            <div className="relative h-96 w-full">
              <img
                src={`${fact.metadata.featured_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
                alt={fact.metadata.headline}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8 md:p-12">
            {/* Category Badge */}
            {fact.metadata.category && (
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                  {fact.metadata.category.metadata.name}
                </span>
              </div>
            )}

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {fact.metadata.headline}
            </h1>

            {/* Statistic */}
            {fact.metadata.statistic_value && (
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-8">
                <div className="text-sm text-blue-800 font-semibold mb-1">Key Statistic</div>
                <div className="text-3xl font-bold text-blue-900">
                  {fact.metadata.statistic_value}
                </div>
              </div>
            )}

            {/* Short Description */}
            {fact.metadata.short_description && (
              <p className="text-xl text-gray-700 leading-relaxed mb-8 border-l-4 border-gray-200 pl-6">
                {fact.metadata.short_description}
              </p>
            )}

            {/* Detailed Information */}
            {fact.metadata.detailed_information && (
              <div className="prose prose-lg max-w-none">
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">{children}</h2>,
                    h2: ({ children }) => <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">{children}</h3>,
                    h3: ({ children }) => <h4 className="text-xl font-bold text-gray-900 mt-4 mb-2">{children}</h4>,
                    p: ({ children }) => <p className="text-gray-700 leading-relaxed mb-4">{children}</p>,
                    ul: ({ children }) => <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700">{children}</ol>,
                    li: ({ children }) => <li className="ml-4">{children}</li>,
                    strong: ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
                    a: ({ href, children }) => (
                      <a href={href} className="text-blue-600 hover:text-blue-700 underline" target="_blank" rel="noopener noreferrer">
                        {children}
                      </a>
                    ),
                  }}
                >
                  {fact.metadata.detailed_information}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </article>

        {/* Back Button at Bottom */}
        <div className="mt-12 text-center">
          <Link 
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all facts
          </Link>
        </div>
      </div>
    </div>
  )
}