import React from 'react'
import assets from '../assets/assets'
import { IoCallOutline, IoLocationOutline, IoLogoInstagram } from 'react-icons/io5'
import { CiMail } from 'react-icons/ci'
import { LiaFacebookF } from 'react-icons/lia'
import { FaWhatsapp } from 'react-icons/fa'

const Footer = () => {
  return (
    <div>
      <div className='w-full flex items-center justify-between bg-white py-20 px-12'>
        <div className='space-y-2'>
          <div className='w-30'>
            <img src={assets.brand_01} alt="" />
          </div>
          <h2 className='w-100 text-sm font-medium text-gray-800'>Ghorer Bazar is an e-commerce platform dedicated to providing safe and reliable food to every home.</h2>

          <div className='flex items-center gap-2 pt-6'>
            <IoLocationOutline className='text-gray-700 text-lg' />
            <p className='text-sm text-gray-700'>Rampura, Dhaka, Bangladesh</p>
          </div>
          <div className='flex items-center gap-2 group w-fit'>
            <IoCallOutline className='text-gray-700 text-lg group-hover:text-amber-400 transition-all' />
            <p className='text-sm text-gray-700 cursor-pointer group-hover:text-amber-400 transition-all'>+8809642922922</p>
          </div>
          <div className='flex items-center gap-2 group w-fit'>
            <CiMail className='text-gray-700 text-lg group-hover:text-amber-400 transition-all' />
            <p className='text-sm text-gray-700 cursor-pointer group-hover:text-amber-400 transition-all'>contact@ghorerbazar.com</p>
          </div>
        </div>
        <div>
          <h2 className='text-base font-bold text-gray-800'>Information</h2>
          <div className='mt-4 space-y-2'>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>About us</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Contact us</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Company Information</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Ghorer Bazar Stories</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Terms & Conditions</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Privacy Policy</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Careers</p>
          </div>
        </div>
        <div>
          <h2 className='text-base font-bold text-gray-800'>Shop By</h2>
          <div className='mt-4 space-y-2'>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Oil & Ghee</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Honey</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Dates</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Spices</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Nuts & Seeds</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Beverage</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Functional Foods</p>
          </div>
        </div>
        <div>
          <h2 className='text-base font-bold text-gray-800'>Support</h2>
          <div className='mt-4 space-y-2'>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>About us</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Contact us</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Company Information</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Ghorer Bazar Stories</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Terms & Conditions</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Privacy Policy</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Careers</p>
          </div>
        </div>
        <div>
          <h2 className='text-base font-bold text-gray-800'>Consumer Policy</h2>
          <div className='mt-4 space-y-2'>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>About us</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Contact us</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Company Information</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Ghorer Bazar Stories</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Terms & Conditions</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Privacy Policy</p>
            <p className='text-sm text-gray-700 cursor-pointer hover:text-amber-400 hover:underline transition-all'>Careers</p>
          </div>
        </div>
      </div>
      <div className='w-full py-20 bg-white flex items-center justify-center gap-4 flex-col border-t-2 border-amber-200'>
        <div className='flex items-center gap-4'>
          <LiaFacebookF className='text-xl text-amber-500' />
          <FaWhatsapp className='text-xl text-amber-500' />
          <IoLogoInstagram className='text-xl text-amber-500' />
        </div>
        <div className='text-gray-700 text-sm font-medium'>
          Copyright © 2026 GhorerBazar
        </div>
      </div>
    </div>
  )
}

export default Footer