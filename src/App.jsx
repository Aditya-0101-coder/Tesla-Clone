import React from 'react'
import NavBar from './components/NavBar';
import Model from './components/Model';
import Model_x from './components/Model_x';
import Model_s from './components/Model_s';
import Solarpanels from './components/Solarpanels';
import SolarRoof from './components/SolarRoof';
import Access from './components/Access';

const App = () => {
  return (
    <div>
      <div className='h-screen'>
        <div className='bg-[url("https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-3-Mobile-US.png")] lg:bg-[url("/src/assets/Homepage-Model-3-Desktop-US.avif")] h-full w-full bg-cover bg-center'>
          <NavBar />
          <Model />
        </div>
      </div>
      <div className='h-screen'>
        <div className='bg-[url("https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-X-Desktop-US.png")] lg:bg-[url("/src/assets/Homepage-Model-X-Desktop-US.avif")] w-full h-full bg-cover bg-center'>
          <Model_x />
        </div>
      </div>
      <div className='h-screen'>
        <div className='bg-[url("https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-S-Desktop-US.png")] lg:bg-[url("/src/assets/Homepage-Model-S-Desktop-US.avif")] w-full h-full bg-cover bg-center'>
          <Model_s />
        </div>
      </div>
      <div className='h-screen'>
        <div className='bg-[url("https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-SolarPanels-01-Desktop")] lg:bg-[url("/src/assets/Homepage-SolarPanels-01-Desktop.avif")] w-full h-full bg-cover bg-center'>
          <Solarpanels />
        </div>
      </div>
      <div className='h-screen'>
        <div className='bg-[url("https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-SolarRoof-Mobile-US.png")] lg:bg-[url("/src/assets/Homepage-SolarRoof-Desktop-US.avif")] w-full h-full bg-cover bg-center'>
          <SolarRoof />
        </div>
      </div>
      <div className='h-screen'>
        <div className='bg-[url("/src/assets/Homepage-Accessories-Desktop-US.avif")] w-full h-full bg-cover bg-center'>
          <Access />
        </div>
      </div>

      <div className='block w-auto h-auto bg-black'>
        <div className=' pt-[40px] ml-auto mr-auto mx-[622px] w-[595px]'>
          <div>
            <p className='text-white text-[12px] pb-[20px]'>1 Price before estimated savings is $46,630, including Destination and Order Fees, but excluding taxes and other fees. Subject to change. Vehicle shown has upgrades that will increase the price. Estimated savings includes $6,000 in gas savings estimated over five years, the $7,500 Federal Tax Credit and state incentives, available to eligible buyers and subject to MSRP caps. Not all vehicles, customers or finance options will be eligible. Terms apply.</p>
          </div>
          <div>
            <p className='text-white text-[12px] pb-[20px]'>2 Price before estimated savings is $44,130, including Destination and Order Fees, but excluding taxes and other fees. Subject to change. Vehicle shown has upgrades that will increase the price. Estimated savings includes $5,000 in gas savings estimated over five years, the $7,500 Federal Tax Credit and state incentives, available to eligible buyers and subject to MSRP caps. Model 3 Rear-Wheel Drive and leases not eligible for the Federal Tax Credit. Terms apply.</p>
          </div>
          <div>
            <p className='text-white text-[12px] pb-[20px]'>3 Price before estimated savings is $81,630, including Destination and Order Fees, but excluding taxes and other fees. Subject to change. Vehicle shown has upgrades that will increase the price. Estimated savings includes $6,500 in gas savings estimated over five years, the $7,500 Federal Tax Credit and state incentives, available to eligible buyers and subject to MSRP caps. Not all vehicles, customers or finance options will be eligible. Terms apply.</p>
          </div>
          <div className='pb-[24px]'>
            <p className='text-white text-[12px] pb-[20px]'>4 Price before estimated savings is $76,630, including Destination and Order Fees, but excluding taxes and other fees. Subject to change. Vehicle shown has upgrades that will increase the price. Estimated savings includes $6,500 in gas savings estimated over five years and state incentives, available to eligible buyers and subject to MSRP caps. Not all vehicles, customers or finance options will be eligible. Terms apply.</p>
          </div>
          <div className='text-[12px] text-white pb-[24px] pt-6 pl-6 pr-12'>
            <ul className='flex justify-between flex-nowrap'>
              <li><a href='https://www.tesla.com/about'>Tesla  2024</a></li>
              <li><a href='https://www.tesla.com/legal'>Privacy & Legal</a></li>
              <li><a href='https://www.tesla.com/vin-recall-search'>Vehicle Recalls</a></li>
              <li><a href='https://www.tesla.com/contact'>Contact</a></li>
              <li><a href='https://www.tesla.com/blog'>News</a></li>
              <li><a href='https://www.tesla.com/updates'>Get Updates</a></li>
              <li><a href='https://www.tesla.com/findus/list'>Locations</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
