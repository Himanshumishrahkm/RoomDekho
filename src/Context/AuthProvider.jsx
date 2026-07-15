import React, { Children, createContext, useEffect, useState } from 'react'
import {GetLocalUser } from '../../utils/LocalStorage'
export const AuthContext = createContext();

const AuthProvider = ({children}) => {

    const user = GetLocalUser() || [];

    const [ActiveUser, setActiveUser] = useState(null);

    const login = (email,password)=>{

        const User = user.find( (u)=> u.email == email && u.password == password )

        
        
        if(User)
        {
            setActiveUser(User);
            
            
            
            return true;

        }
        else
        {

            return false;
        }
        


    }

    
    
  return (
    <>
        
        <AuthContext.Provider value={{ActiveUser , login}}>
            {children}
        </AuthContext.Provider>
    </>
  )
}

export default AuthProvider
