import { ChevronDown } from 'lucide-react'
import React from 'react'
import image from '../assets/Image/backgrounds/Group982.png'

const Banner2 = () => {
  return (
    <div style={{backgroundImage:`url("${image}")`,
    backgroundSize:'cover',
    backgroundPosition:'center'
    
    
    }} className='mt-5 h-[420px] w-full  border-[1px] border-gray-200 p-10 rounded flex justify-between  '>
        <div className='flex flex-col gap-5 mt-4'>
            <h1 className='tracking-wider font-bold text-xl text-white '>An Easy Way To Send <br></br>Requests To All Suppliers</h1>
            <p className='font-normal text-gray-200 '>Lorem ipsum dolor, sit amet consectetur<br></br>  adipisicing elit. Fuga, deleniti!</p>
        </div>
        <div className='w-[446px] h-[345px] p-4 bg-white flex flex-col gap-5'>
            <h2 className='font-bold '>Send quotes to supplier</h2>
            <input className='w-full h-[40px] py-1 px-2 outline-none border-[1px] border-gray-200 rounded' type="text" placeholder='What do you want to send' />
            <textarea className='w-full border-[1px] border-gray-200 rounded outline-none py-1 px-2' placeholder='Type More Details'></textarea>
            <div className='flex gap-3'>
                <input className='px-3 py-2 border-[1px] border-gray-200 rounded' type='number' placeholder='Quantity' />
            
                 <select className='py-2 px-3 pr-10 border-[1px] border-gray-200 rounded w-30 ' name="" id="">
                    <option value="">Pcs</option>
               
                </select>
            

            </div>


        </div>

    </div>
  )
}

export default Banner2