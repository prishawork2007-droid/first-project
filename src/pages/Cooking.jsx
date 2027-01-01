import React from 'react'
import Cookinghero from '../components/Cookinghero'
import Cookingcategory from '../components/Cookingcategory'
import Cookingrecipes from '../components/Cookingrecipes'
import { Cookingtips } from '../components/Cookingtips'
import Cookingsection from '../components/Cookingsection'
import Cookingabout from '../components/Cookingabout'

const Cooking = () => {


 
  return (
    <>
      
 <Cookinghero/>
     
      {/* Categories */}
     <Cookingcategory/>
      {/* About Cooking */}
    <Cookingabout/>
      {/* Featured Recipes */}
     <Cookingrecipes/>
      {/* Cooking Tips */}
    <Cookingtips/>
      {/* Call To Action */}
     <Cookingsection/>
    </>
  )
}

export default Cooking
