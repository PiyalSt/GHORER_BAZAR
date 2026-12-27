import React from 'react'
import assets from '../assets/assets'

const ProductCard = () => {
  return (
    <div className='w-full bg-white py-2 px-8 shadow rounded-md'>
      <div className='w-60'>
        <img src={assets.top_product_01} alt="" />
      </div>
      <div className='space-y-2'>
        <div>
          <h2 className='text-base font-bold text-gray-800'>Black Seed Honey 500g</h2>
          <p className='text-base font-bold text-amber-400'>৳1550</p>
        </div>
        <div>
          <button className="w-full py-2 px-4 border-2 border-amber-400 text-sm rounded-xl font-medium text-amber-500 text-center hover:text-white hover:bg-amber-400 cursor-pointer transition-all duration-200 active:scale-95">Add To Cart</button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard