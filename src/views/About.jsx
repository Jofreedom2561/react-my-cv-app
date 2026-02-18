import React from 'react'
import { Link } from 'react-router-dom'
import img10 from './../assets/10.png'

export default function About() {
  return (
    <>
      {/* ส่วนของ NavBar */}
      <div className='flex justify-between p-10 bg-black items-center'>
        <div>
          <span className='text-emerald-300 text-3xl'>{'>'}_</span>
          <span className='text-white text-3xl'>NinniN SAU</span>
        </div>
        <div className='flex gap-5 items-center'>
          <Link to='/' className='text-white'>Home</Link>
          <Link to='/about' className='text-amber-300'>About</Link>
          <Link to='/portfolio' className='text-white'>Portfolio</Link>
          <Link to='/lettalk/contact'
            className='text-white border px-5 py-1 rounded-3xl'>
            Let's talk
          </Link>
        </div>
      </div>

      {/* ส่วนของ About Me */}
      <div className='w-full mt-10 bg-black p-10 flex'>
        {/* ด้านซ้าย */}
        <div className='w-1/2'>
          <h1 className='text-4xl text-white ml-50 font-bold'>
            About ME
          </h1>
          <img src={img10} alt="img10" width={150} className='ml-50 mt-8' />
        </div>
        {/* ด้านขวา */}
        <div className='w-1/2'>
          <h3 className='text-white text-xl font-bold'>
            Hi, I’m NinniN SAU. A passionate Full Stack Web
            <br />
            Developer based in Thailand.
          </h3>
          <p className='text-white mt-5 w-2/3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem. Blanditiis consequuntur velit nesciunt aperiam odit excepturi repellat libero in enim praesentium! Ex dicta est suscipit ipsam voluptate tempora voluptatum quam distinctio minus saepe nobis nulla amet fugiat sit autem deserunt asperiores vitae ea, libero sed! Libero fugit non, placeat nulla quae odio asperiores ratione! Accusantium placeat dolorem minus eos excepturi modi.
          </p>
        </div>
      </div>

      {/* ส่วนของปุ่ม Download CV */}
      <div className='w-full mt-10 bg-black p-10 flex justify-center'>
        <button className='cursor-pointer border py-5 px-15 text-2xl text-white rounded-full
                          hover:text-amber-400'>
          Download CV
        </button>
      </div>
    </>
  )
}
