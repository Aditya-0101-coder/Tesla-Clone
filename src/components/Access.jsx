import React from 'react'

const Access = () => {
  return (
    <div>
      <div className='relative h-screen'>
       <div className='text-white relative top-32 text-center inset-x-0'>
        <h1 style={{ fontFamily: `'Arial', 'Helvetica', 'Open Sans'` }} className='text-5xl font-bold'>Accessories</h1>
      </div>

      <div className='justify-center flex flex-row inset-x-0 absolute bottom-[5%]'>
        <button className='text-white px-20 mx-4 py-2 bg-sky-700' 
        onClick = {() => {
          window.location.href = 'https://shop.tesla.com/'}}>
          Shop Now</button>
      </div>
    </div>
    </div>
  )
}

export default Access
