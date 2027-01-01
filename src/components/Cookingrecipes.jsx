import React from 'react'

const Cookingrecipes = () => {
    const recipes = [
    {
      name: "Delicious Pizza",
      time: "30 Minutes",
      level: "Easy",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
      name: "Fresh Vegetable Salad",
      time: "15 Minutes",
      level: "Easy",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
    },
    {
      name: "Chocolate Cake",
      time: "45 Minutes",
      level: "Medium",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    }
  ]


  return (
     <section id="recipes" className="py-20 px-6 md:px-16">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-bold">OUR SPECIAL DISHES</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Featured Recipes
          </h2>
          <p className="text-gray-500 mt-3">
            Try these delicious recipes at home.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

          {recipes.map((recipe, index) => (
            <div key={index}
              className="rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300">

              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold">
                  {recipe.name}
                </h3>

                <div className="flex justify-between mt-4 text-gray-500">
                  <span>⏱ {recipe.time}</span>
                  <span>👨‍🍳 {recipe.level}</span>
                </div>

                <button className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600">
                  View Recipe
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

  )
}

export default Cookingrecipes