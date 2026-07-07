import React from 'react'
import Header from './component/header'

const App2 = () => {
  return (
    <>
      <div className='h-screen w-screen p-6 bg-gray-300 flex justify-center items-center '>
        <div className='w-[calc(100%-30px)] h-[90vh]  bg-blue-200 flex flex-col '>
          <Header/>
        </div>
      </div>
    </>
  )
}

export default App2
