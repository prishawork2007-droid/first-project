import React from 'react'

const Cookinghero = () => {
  return (
     <section className="min-h-[600px] flex items-center bg-orange-50 px-6 md:px-16 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-orange-600 font-bold uppercase tracking-widest mb-4">
              Welcome to CookBook
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Discover The Art Of
              <span className="text-orange-500"> Cooking!</span>
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              Learn amazing cooking skills, discover delicious recipes
              and explore useful kitchen tips. Make every meal special!
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a href="#recipes"
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 rounded-full font-semibold">
                Explore Recipes
              </a>

              <a href="#tips"
                className="border-2 border-orange-500 text-orange-600 px-7 py-3 rounded-full font-semibold hover:bg-orange-500 hover:text-white">
                Cooking Tips
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900"
              alt="Beautiful cooking kitchen"
              className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>

        </div>
      </section>

  )
}

export default Cookinghero