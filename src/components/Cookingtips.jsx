import React from 'react'

export const Cookingtips = () => {
   const tips = [
    "Always read the recipe before starting cooking.",
    "Keep your kitchen clean and organized.",
    "Use fresh ingredients for better taste.",
    "Learn basic knife cutting techniques.",
    "Taste your food while cooking.",
    "Use the right temperature for every dish."
  ]

  return (
      <section id="tips" className="bg-orange-50 py-20 px-6 md:px-16">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-bold">LEARN AND IMPROVE</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Best Cooking Tips & Tricks
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-6">

          {tips.map((tip, index) => (
            <div key={index}
              className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4 hover:shadow-xl transition">

              <span className="text-3xl">👨‍🍳</span>

              <p className="font-semibold text-gray-700">
                {tip}
              </p>

            </div>
          ))}

        </div>
      </section>

  )
}
