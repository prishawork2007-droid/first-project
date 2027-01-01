import React from 'react'

const Cookingsection = () => {
  return (
     <section className="py-20 px-6 text-center bg-orange-500 text-white">

        <h2 className="text-3xl md:text-5xl font-bold">
          Ready To Become A Better Cook?
        </h2>

        <p className="mt-5 text-lg">
          Start learning new cooking skills and make delicious food today!
        </p>

        <a href="#recipes"
          className="inline-block mt-8 bg-white text-orange-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100">
          Start Cooking
        </a>

      </section>

  )
}

export default Cookingsection