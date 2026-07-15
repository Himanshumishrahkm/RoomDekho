import React, { useContext } from 'react'
import Header from './component/header'
import { AuthContext } from './Context/AuthProvider'

const App2 = () => {
  const {ActiveUser} = useContext(AuthContext);
  return (
    <>
      <div className='h-screen w-screen p-6 bg-gray-300 flex justify-center items-center '>
        <div className='w-[calc(100%-30px)] h-[90vh]  bg-blue-200 flex flex-col '>
          <Header/>
          {/* <h1>{ActiveUser?.name}</h1> */}
        </div>
      </div>
    </>
  )
}

export default App2
