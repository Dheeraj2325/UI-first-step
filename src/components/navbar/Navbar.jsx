import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between  px-18 py-8'>
      <h4 className='bg-black px-6 py-2 uppercase  rounded-full text-white'>Target Audience</h4>
      <button className='bg-gray-500 text-white px-4 py-2 rounded-full text-sm tracking-wider'>
        Digital Banking Platform
      </button>
    </div>
  )
}

export default Navbar
