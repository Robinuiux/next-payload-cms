import Link from 'next/link'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

export default async function HomePage() {
  const payload = await getPayload({
    config: configPromise,
  })

  const latestPosts = await payload.find({
    collection: 'posts',
    limit: 3,
    sort: '-publishedAt',
  })

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
                Next.js + Payload CMS
              </span>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Build Better Digital Experiences
              </h1>

              <p className="text-lg text-gray-600 mb-8">
                We help startups and businesses design, develop, and scale modern digital products
                using Next.js, React, and Payload CMS.
              </p>

              <div className="flex gap-4">
                <Link
                  href="/posts"
                  className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
                >
                  Explore Blogs
                </Link>

                <Link href="/admin" className="px-6 py-3 border rounded-lg hover:bg-gray-100">
                  Open Admin
                </Link>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200"
                alt="Development Team"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              We combine strategy, design, and development to build digital experiences that drive
              business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="border rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Web Development</h3>

              <p className="text-gray-600">
                Build scalable web applications and custom platforms using modern technologies and
                best practices.
              </p>
            </div>

            <div className="border rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">UI/UX Design</h3>

              <p className="text-gray-600">
                Create intuitive user experiences that improve engagement and increase conversions.
              </p>
            </div>

            <div className="border rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">CMS Solutions</h3>

              <p className="text-gray-600">
                Manage content efficiently using Payload CMS and modern headless architecture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Latest Insights</h2>

              <p className="text-gray-600">
                Stay updated with the latest technology trends and best practices.
              </p>
            </div>

            <Link href="/posts" className="font-medium underline">
              View All Blogs
            </Link>
          </div>

          {/* Replace with Payload Data Later */}
          <div className="grid md:grid-cols-3 gap-8">
            {latestPosts.docs.map((post: any) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border">
                <img
                  src={post.meta?.image?.url}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{post.title}</h3>

                  <p className="text-gray-600 mb-4">{post.meta?.description}</p>

                  <Link href={`/posts/${post.slug}`} className="font-medium text-blue-600">
                    Read More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-black text-white rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Build Your Next Digital Product?</h2>

            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Let's discuss your idea and create solutions that help your business grow.
            </p>

            <div className="flex justify-center gap-4">
              <a href="#" className="px-6 py-3 bg-white text-black rounded-lg font-medium">
                Get Started
              </a>

              <Link href="/posts" className="px-6 py-3 border border-white rounded-lg">
                View Blogs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
