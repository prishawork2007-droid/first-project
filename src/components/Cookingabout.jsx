import React from 'react'

const Categoryabout = () => {
  return (
      <section className="bg-gray-50 py-20 px-6 md:px-16">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800"
            alt="Cooking skills"
            className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
          />

          <div>
            <p className="text-orange-500 font-bold">
              ABOUT COOKING
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3 leading-tight">
              Cooking Is An Art, Make It Your Passion!
            </h2>

            <p className="text-gray-600 mt-5 leading-8">
              Cooking is not just about preparing food. It is about
              creativity, passion and learning something new every day.
              With the right skills and techniques, anyone can become
              a great cook.
            </p>

            <ul className="mt-6 space-y-4 text-gray-700">
              <li>✓ Learn basic cooking techniques.</li>
              <li>✓ Discover new and exciting recipes.</li>
              <li>✓ Improve your kitchen management skills.</li>
              <li>✓ Create healthy and delicious meals.</li>
            </ul>

          </div>
        </div>
      </section>

  )
}

export default Categoryabout