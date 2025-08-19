import React from 'react'

const Solarpanels = () => {
  return (
    <div>
      <div className='relative h-screen'>
       <div className='text-white relative top-32 text-center inset-x-0'>
        <h1 style={{ fontFamily: `'Arial', 'Helvetica', 'Open Sans'` }} className='text-5xl font-bold'>Solar Panels</h1>
        <p className='text-2xl font-bold pt-2 underline underline-offset-4'><a href='https://www.tesla.com/event/schedule-virtual-energy-consultations'>Schedule a Virtual Consultation</a></p>
      </div>

      <div className='justify-center flex flex-row inset-x-0 absolute bottom-[5%]'>
        <button className='text-white px-20 mx-4 py-2 bg-sky-700' 
        onClick = {() => {
          window.location.href = 'https://www.tesla.com/energy/design'}}>
          Order Now</button>
        <button className='px-20 py-2 bg-white mx-4'
        onClick = {() => {
          window.location.href = 'https://www.tesla.com/solarpanels'}}>
            Demo Drive</button>
      </div>
    </div>
    </div>
  )
}

export default Solarpanels
