import React from 'react'

const Cookingcategory = () => {
    const categories = [
    {
      name: "Indian Food",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500"
    },
    {
      name: "Italian Food",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
      name: "Desserts",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
      name: "Healthy Food",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500"
    }
  ]

  return (
     <section className="py-20 px-6 md:px-16">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-bold">EXPLORE FOOD</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Popular Categories
          </h2>
          <p className="text-gray-500 mt-3">
            Explore different types of delicious food.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {categories.map((item, index) => (
            <div key={index}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <h3 className="text-xl font-bold text-center py-5">
                {item.name}
              </h3>

            </div>
          ))}

        </div>
      </section>

  )
}

export default Cookingcategory