import React, { useEffect, useState } from 'react'
import { House } from 'lucide-react';

const Header = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    
  
    
      const timer = setInterval(() =>{
        
        
        setTime(new Date());
        
      },1000);

      return () => {
      clearInterval(timer);
      };
    
  }, [])



  return (
    <>
       <div className='h-19 w-full  p-4 bg-blue-400 flex justify-between items-center'>

          <div className='flex flex-row  items-center gap-5 '>
            <div className='h-13 w-10 '><House size={50} color="#4514b8" strokeWidth={3} /></div>
              <div>
                <h1 className='font-bold text-3xl'>RoomDekho</h1>
              </div>
          </div>

          

          <div className=' flex gap-4 text-[19px] font-serif font-bold pr-3.5'>
            <a className='hover:underline hover:text-blue-800' href="">Home</a>
            <a className='hover:underline hover:text-blue-800' href="">Service</a>
            <a className='hover:underline hover:text-blue-800' href="">Blog</a>
            <a className='hover:underline hover:text-blue-800' href="">Contact</a>
          </div>


          <div className='flex gap-4 text-red-700 text-[21px] font-semibold font-bold pr-3.5'>
            <h1> {time.toLocaleTimeString("en-GB")}</h1>
          </div>

          </div>
    </>
  )
}

export default Header;











