import React, { useState } from 'react';
import logo from '/src/assets/new-logo.svg';
import { GrCircleQuestion } from "react-icons/gr";
import { TbWorld } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";
import { IoClose } from "react-icons/io5";

const NavBar = () => {

  const [nav, setNav] = useState(false)

  const handleNav = () => {
    setNav(!nav)
  }

  return (
    <div>
      <div className='flex flex-direction:row justify-between px-10 p-3 text-sm font-bold'>
        <div className='flex-shrink-0 pt-3'>
          <img src={logo} alt="logo" className='h-3 cursor-pointer' onClick={() => { window.location.href = 'https://www.tesla.com/' }}/>
        </div>

        <div className='hidden lg:inline'>
          <ul className='text-white flex'>
            <li className='py-1 px-3 hover:bg-slate-400 hover:rounded'>
              Vehicles
            </li>
            <li className='py-1 px-3 hover:bg-slate-400 hover:rounded'>
              Energy
            </li>
            <li className='py-1 px-3 hover:bg-slate-400 hover:rounded'>
              Charging
            </li>
            <li className='py-1 px-3 hover:bg-slate-400 hover:rounded'>
              Discover
            </li>
            <li className='py-1 px-3 hover:bg-slate-400 hover:rounded'><a href='https://shop.tesla.com/'>
              Shop</a>
            </li>
          </ul>
        </div>

        <div className='hidden lg:inline'>
          <ul className='text-white flex justify-between'>
            <li className='py-1 px-2 hover:bg-slate-400 hover:rounded cursor-pointer'>
              <GrCircleQuestion size={24}
                onClick={() => { window.location.href = 'https://www.tesla.com/support' }} />
            </li>
            <li className='py-1 px-2 hover:bg-slate-400 hover:rounded cursor-pointer'>
              <TbWorld size={24} />
            </li>
            <li className='py-1 px-2 hover:bg-slate-400 hover:rounded cursor-pointer'>
              <CgProfile size={24}
                onClick={() => { window.location.href = 'https://www.tesla.com/teslaaccount' }} />
            </li>
          </ul>
        </div>

        <div className='lg:hidden cursor-pointer hover:rounded hover:bg-slate-400'>
          <button onClick={handleNav} className='text-white p-2'>
            Menu
          </button>
        </div>
      </div>
      <div className='lg:hidden'>
        {nav && (
          <div className='fixed top-0 left-0 w-full h-full bg-white z-30'>
            <div className='absolute h-full w-full top-0 left-0'>
              <div className='flex justify-end pr-5 py-5'>
                <IoClose onClick={handleNav} className='rounded p-1 hover:rounded hover:bg-slate-200 text-slate-800' size={25} />
              </div>
              <div className='ml-2'>
                <ul className='text-base text-slate-800 font-bold'>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'>Vehicles</button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'>Energy</button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'>Charging</button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'>Discover</button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'>Shop</button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'>Support</button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'><div className='flex'><TbWorld size={24} className='mr-3' />United states</div><span className='text-slate-500 text-sm'>English</span></button></li>
                  <li className='p-2 my-1 ml-2 hover:rounded'><button className='hover:bg-slate-100 px-1 py-4 hover:rounded'><div className='flex'><CgProfile size={24} className='mr-3' />Account</div></button></li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;