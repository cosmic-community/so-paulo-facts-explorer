import { Fact } from '@/types'
import Link from 'next/link'

interface FactCardProps {
  fact: Fact
}

export default function FactCard({ fact }: FactCardProps) {
  return (
    <article 
      data-category={fact.metadata.category?.id}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <Link href={`/facts/${fact.slug}`}>
        {/* Featured Image */}
        {fact.metadata.featured_image && (
          <div className="relative h-48 w-full overflow-hidden">
            <img
              src={`${fact.metadata.featured_image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
              alt={fact.metadata.headline}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            />
          </div>
        )}

        <div className="p-6">
          {/* Category Badge */}
          {fact.metadata.category && (
            <div className="mb-3">
              <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                {fact.metadata.category.metadata.name}
              </span>
            </div>
          )}

          {/* Headline */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
            {fact.metadata.headline}
          </h3>

          {/* Short Description */}
          {fact.metadata.short_description && (
            <p className="text-gray-600 mb-4 line-clamp-3">
              {fact.metadata.short_description}
            </p>
          )}

          {/* Statistic Value */}
          {fact.metadata.statistic_value && (
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="text-2xl font-bold text-blue-600">
                {fact.metadata.statistic_value}
              </div>
            </div>
          )}

          {/* Read More Link */}
          <div className="flex items-center text-blue-600 font-semibold group">
            <span>Read More</span>
            <svg 
              className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </article>
  )
}