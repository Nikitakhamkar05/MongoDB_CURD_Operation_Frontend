import { createContext, useContext, useState } from "react"
import Cookies from "js-cookie"
import axios from "axios"
import { backEndURL } from "../utils/api"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(
        Cookies.get('user') ? JSON.parse(Cookies.get('user')) : null
    )

    const login = async (userName, password) => {
        const res = await axios.post(`${backEndURL}/api/login`, {
            emailAddress: userName,
            password
        })

        const resData = res.data

        if (resData.status) {
            Cookies.set("token", resData.token)
            Cookies.set("user", JSON.stringify(resData.user))
            setUser(resData.user)
            return true
        } else {
            return false
        }
    }

    const logout = () => {
        Cookies.remove('token')
        Cookies.remove('user')
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)