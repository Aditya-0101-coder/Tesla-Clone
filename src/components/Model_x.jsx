import React from 'react'

const Model_x = () => {
  return (
    <div className='relative h-screen'>
       <div className='text-white relative top-32 text-center inset-x-0'>
        <h1 style={{ fontFamily: `'Arial', 'Helvetica', 'Open Sans'` }} className='text-6xl font-bold'>Model X</h1>
        <p className='text-2xl font-bold'>From $65,9903</p>
        <p className='font-bold pt-2 underline underline-offset-4'>After Federal Tax Credit $7,500</p>
        <p className='font-bold underline underline-offset-4'> and Est. Gas Savings $6,500</p>
      </div>

      <div className='justify-center flex flex-row inset-x-0 absolute bottom-[5%]'>
        <button className='text-white px-20 mx-4 py-2 bg-sky-700' 
        onClick = {() => {
          window.location.href = 'https://www.tesla.com/modelx/design#overview'}}>
          Order Now</button>
        <button className='px-20 py-2 bg-white mx-4'
        onClick = {() => {
          window.location.href = 'https://www.tesla.com/drive?selectedModel=modelx'}}>
            Demo Drive</button>
      </div>
    </div>
  )
}

export default Model_x
