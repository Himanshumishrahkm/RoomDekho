import React, { useContext, useState } from 'react'
import App2 from '../App2';
import { AuthContext } from '../Context/AuthProvider';

const Login = () => {
    const {ActiveUser , login} = useContext(AuthContext);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")

    const formHandler = ()=>{

        console.log(email,password);

        const match = login(email,password);
        
        console.log(match);

        setEmail("");
        setPassword("");
        
        
    }
  return (
    <>
      <div className="h-screen w-screen bg-gradient-to-br from-blue-400 to-indigo-600 flex justify-center items-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

        <h1 className="text-4xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Login to continue
        </p>

        <form className="flex flex-col gap-6" onSubmit={(e)=>{
            e.preventDefault();
            
            formHandler();

        }}>

          <input
            type="email"
            value={email}
            required
            placeholder="Your Email"
            className=" w-full p-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition-all duration-300"
            onChange={(e)=>{
                setEmail(e.target.value);
                
            }}
          />

          <input
            type="password"
            required
            value={password}
            placeholder="Your Password"
            className="w-full p-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition-all duration-300"
            onChange={(e)=>{
                setPassword(e.target.value);
                
            }}
          />

          <button
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Login
          </button>

        </form>

      </div>
    </div>
    </>
  )
}

export default Login
