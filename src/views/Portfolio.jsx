import React from 'react'
import { Link } from 'react-router-dom'
import img11 from './../assets/11.png'
import img12 from './../assets/12.png'
import img13 from './../assets/13.png'
import img14 from './../assets/14.png'
import { FaGithub } from "react-icons/fa";

export default function Portfolio() {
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
          <Link to='/about' className='text-white'>About</Link>
          <Link to='/portfolio' className='text-amber-300'>Portfolio</Link>
          <Link to='/lettalk/contact'
            className='text-white border px-5 py-1 rounded-3xl'>
            Let's talk
          </Link>
        </div>
      </div>

      {/* ส่วนที 1 */}
      <div className='text-center mt-5'>
        <h1 className='text-white text-3xl'>
          Portfolio
        </h1>
      </div>

      {/* ส่วนที่ 2 */}
      <div className='flex bg-black mt-20'>
        {/* ด้านซ้าย แสดงรูป */}
        <div className='w-1/2 flex justify-end mr-40'>
          <img src={img11} alt="img11" width={450} />
        </div>
        {/* ด้านขวา แสดงข้อความ */}
        <div className='w-1/2 flex flex-col pr-100'>
          <h1 className='text-white text-2xl text-center'>
            Bikes and Beards
          </h1>
          <p className='text-white mt-5'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem. Blanditiis consequuntur velit nesciunt aperiam odit excepturi repellat libero in enim praesentium! Ex dicta est suscipit ipsam voluptate tempora voluptatum quam distinctio minus saepe nobis nulla amet fugiat sit autem deserunt asperiores vitae ea, libero sed! Libero fugit non.
          </p>
          <div className='flex justify-around items-center mt-8'>
            <button className='cursor-pointer border text-white hover:text-amber-400
                              px-12 py-2 rounded-full'>
              View
            </button>
            <span className='flex item-center '>
              <FaGithub className='text-white mr-3 text-2xl hover:text-amber-400' />
              <a href="#" className='text-white hover:text-amber-400 '>
                Git code
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* ส่วนที่ 3 */}
      <div className='flex bg-black mt-20'>
        {/* ด้านซ้าย แสดงข้อความ */}
        <div className='w-1/2 flex flex-col justify-end pl-100'>
          <h1 className='text-white text-2xl text-center'>
            Learnify
          </h1>
          <p className='text-white mt-5'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem. Blanditiis consequuntur velit nesciunt aperiam odit excepturi repellat libero in enim praesentium! Ex dicta est suscipit ipsam voluptate tempora voluptatum quam distinctio minus saepe nobis nulla amet fugiat sit autem deserunt asperiores vitae ea, libero sed! Libero fugit non.
          </p>
          <div className='flex justify-around items-center mt-8'>
            <button className='cursor-pointer border text-white 
                              px-12 py-2 rounded-full'>
              View
            </button>
            <span className='flex item-center'>
              <FaGithub className='text-white mr-3 text-2xl' />
              <a href="#" className='text-white'>
                Git code
              </a>
            </span>
          </div>
        </div>
        {/* ด้านขวา แสดงรูป */}
        <div className='w-1/2 flex ml-40'>
          <img src={img12} alt="img12" width={450} />
        </div>
      </div>

      {/* ส่วนที่ 4 */}
      <div className='flex bg-black mt-20'>
        {/* ด้านซ้าย แสดงรูป */}
        <div className='w-1/2 flex justify-end mr-40'>
          <img src={img13} alt="img13" width={450} />
        </div>
        {/* ด้านขวา แสดงข้อความ */}
        <div className='w-1/2 flex flex-col pr-100'>
          <h1 className='text-white text-2xl text-center'>
            Anime-X
          </h1>
          <p className='text-white mt-5'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem. Blanditiis consequuntur velit nesciunt aperiam odit excepturi repellat libero in enim praesentium! Ex dicta est suscipit ipsam voluptate tempora voluptatum quam distinctio minus saepe nobis nulla amet fugiat sit autem deserunt asperiores vitae ea, libero sed! Libero fugit non.
          </p>
          <div className='flex justify-around items-center mt-8'>
            <button className='cursor-pointer border text-white 
                              px-12 py-2 rounded-full'>
              View
            </button>
            <span className='flex item-center'>
              <FaGithub className='text-white mr-3 text-2xl' />
              <a href="#" className='text-white'>
                Git code
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* ส่วนที่ 5 */}
      <div className='flex bg-black mt-20 mb-50'>
        {/* ด้านซ้าย แสดงข้อความ */}
        <div className='w-1/2 flex flex-col justify-end pl-100'>
          <h1 className='text-white text-2xl text-center'>
            Tech-Z
          </h1>
          <p className='text-white mt-5'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem. Blanditiis consequuntur velit nesciunt aperiam odit excepturi repellat libero in enim praesentium! Ex dicta est suscipit ipsam voluptate tempora voluptatum quam distinctio minus saepe nobis nulla amet fugiat sit autem deserunt asperiores vitae ea, libero sed! Libero fugit non. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi hic sit laudantium repellendus recusandae vitae ea laborum, ipsa nisi eos autem. Blanditiis consequuntur velit nesciunt aperiam odit excepturi voluptatum quam distinctio minus saepe nobis nulla amet fugiat sit autem deserunt asperiores vitae ea, libero sed! Libero fugit non. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt rem odit labore unde nemo omnis sequi 
          </p>
          <div className='flex justify-around items-center mt-8'>
            <button className='cursor-pointer border text-white 
                              px-12 py-2 rounded-full'>
              View
            </button>
            <span className='flex item-center'>
              <FaGithub className='text-white mr-3 text-2xl' />
              <a href="#" className='text-white'>
                Git code
              </a>
            </span>
          </div>
        </div>
        {/* ด้านขวา แสดงรูป */}
        <div className='w-1/2 flex ml-40'>
          <img src={img14} alt="img14" width={450} />
        </div>
      </div>
    </>
  )
}
