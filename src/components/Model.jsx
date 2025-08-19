import React from 'react'

const Model = () => {
  return (
    <div>
      <div className='text-white absolute top-32 text-center inset-x-0'>
        <h1 style={{ fontFamily: `'Arial', 'Helvetica', 'Open Sans'` }} className='text-6xl font-bold'>Model 3</h1>
        <p className='text-3xl font-bold underline underline-offset-8'><a href='https://www.tesla.com/model3/design?financeModalTab=finance_options&financeProduct=finplat.AUTO_LOAN%3ALOAN%3ACT_PRIVATE#overview'>1.99% APR Financing</a></p>
        <p className='font-bold pt-2'>From $34,9902</p>
      </div>

      <div className='justify-center flex flex-row absolute inset-x-0 bottom-[5%]'>
        <button className='text-white px-20 mx-4 py-2 bg-sky-700' 
        onClick = {() => {
          window.location.href = 'https://www.tesla.com/model3/design#overview'}}>
          Order Now</button>
        <button className='px-20 py-2 bg-white mx-4'
        onClick = {() => {
          window.location.href = 'https://www.tesla.com/drive?selectedModel=Model3'}}>
            Demo Drive</button>
      </div>
    </div>
  )
}

export default Model