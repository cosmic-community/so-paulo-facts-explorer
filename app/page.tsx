import { getFacts, getCategories } from '@/lib/cosmic'
import { Fact, Category } from '@/types'
import FactCard from '@/components/FactCard'
import CategoryFilter from '@/components/CategoryFilter'

export const revalidate = 60; // Revalidate every 60 seconds

export default async function HomePage() {
  const facts = await getFacts() as Fact[];
  const categories = await getCategories() as Category[];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover São Paulo
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Explore fascinating facts about one of the world's largest and most diverse cities
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-lg">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                📍 1,521 km² Area
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                👥 12+ Million People
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                🌍 70+ Nationalities
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="container mx-auto px-4 py-12">
        <CategoryFilter categories={categories} />
      </section>

      {/* Facts Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facts.map((fact) => (
            <FactCard key={fact.id} fact={fact} />
          ))}
        </div>

        {facts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No facts found. Add some content in your Cosmic dashboard!</p>
          </div>
        )}
      </section>
    </div>
  )
}