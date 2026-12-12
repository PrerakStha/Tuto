import { createContext, useState, useEffect } from 'react';
import { registerUser, loginUser, getMe } from '../api/auth.api.js';
import { useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({children}){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect (()=>{
        const token = localStorage.getItem("token");
        if(!token){
            setLoading(false)
            return;
        }
        getMe()
        .then((data)=>setUser(data.user))
        .catch(()=> localStorage.removeItem("token"))
        .finally(()=> setLoading(false));
    }, []);

    async function login(credentials){
        const data = await loginUser(credentials);
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return data.user;
    }

    async function register(details){
        const data = await registerUser(details)
        localStorage.setItem("token", data.token)
        setUser(data.user)
        return data.user
    }

    async function logout(){
        localStorage.removeItem("token")
        setUser(null);
    }

    return(
        <AuthContext.Provider value = {{ user, loading, login, register, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    return useContext(AuthContext)
}