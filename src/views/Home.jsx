import React from 'react'
import { Link } from 'react-router-dom'
import profile from './../assets/Sommutithep.png'
import img1 from './../assets/01.png'
import img2 from './../assets/02.png'
import img3 from './../assets/03.png'
import img4 from './../assets/04.png'
import img5 from './../assets/05.png'
import img6 from './../assets/06.png'
import img7 from './../assets/07.png'
import img8 from './../assets/08.png'
import img9 from './../assets/09.png'

export default function Home() {
  return (
    <>
      {/* ส่วนของ NavBar */}
      <div className='flex justify-between p-10 bg-black items-center'>
        <div>
          <span className='text-emerald-300 text-3xl'>{'>'}_</span>
          <span className='text-white text-3xl'>NinniN SAU</span>
        </div>
        <div className='flex gap-5 items-center'>
          <Link to='/' className='text-amber-300'>Home</Link>
          <Link to='/about' className='text-white'>About</Link>
          <Link to='/portfolio' className='text-white'>Portfolio</Link>
          <Link to='/lettalk/contact'
            className='text-white border px-5 py-1 rounded-3xl'>
            Let's talk
          </Link>
        </div>
      </div>

      {/* ส่วนของ Header และรูปภาพ */}
      <div className='flex bg-black'>
        <div className='flex flex-col flex-1 justify-center pl-50'>
          <span className='text-white text-7xl'>
            Full Stack Web
          </span>
          <span className='text-white text-7xl'>
            Developer !
          </span>
          <span className='text-white text-sm mt-3'>
            Hi, I'm NinniN SAU. A passionate Full Stack
          </span>
          <span className='text-white  text-sm'>
            Web Developer based in Thailand.
          </span>
        </div>
        <div className='flex-1'>
          <img src={profile} className='rounded-full w-100 h-100 object-cover'  />
        </div>
      </div>

      {/* ส่วนของข้อความ My Tech Stacks */}
      <div className='bg-black p-10 flex justify-center'>
        <span className='text-white text-xl'>My Tech Stacks</span>
      </div>

      {/* ส่วนของการแสดงรูป */}
      <div className='flex justify-center gap-10 p-10 bg-black'>
        <img src={img1} />
        <img src={img2} />
        <img src={img3} />
        <img src={img4} />
        <img src={img5} />
        <img src={img6} />
        <img src={img7} />
        <img src={img8} />
        <img src={img9} />
      </div>
    </>
  )
}
