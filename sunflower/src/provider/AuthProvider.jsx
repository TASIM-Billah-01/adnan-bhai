import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

export const authContext = createContext(null);


const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)


    const createUser = (email,password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const loginUser = (email,password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    useEffect(() => {
        const unsubs = onAuthStateChanged(auth, currentUser => {
            console.log(currentUser);
            setUser(currentUser)
            setLoading(false)
        })
        return () => unsubs()
    },[])
    const logOutUser = () => {
        return signOut(auth)
    }
    const data ={
        createUser,
        loginUser,
        loading,
        user,
        logOutUser
    }
    return (
        <authContext.Provider value={data}>
            {
                children
            }
        </authContext.Provider>
    );
};

export default AuthProvider;