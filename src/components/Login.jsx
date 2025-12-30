import { NavLink, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useState } from "react"
import "./style.css"
import { useAuth } from "../auth/AuthContext"

export default function Login() {
    const { register, handleSubmit } = useForm()
    const navigate = useNavigate()
    const { login } = useAuth()

    const [resObj, setResObj] = useState({
        isShow: false,
        class: "",
        message: ""
    })

    const onLogin = async (data) => {
        const check = await login(data.emailAddress, data.password)
        if (check) {
            navigate('/dashboard')
        } else {
            setResObj({
                isShow: true,
                class: 'error',
                message: 'Login failed !!'
            })
        }
    }

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit(onLogin)}>
                <h2>Login</h2>

                <div className="input-field">
                    <label>Email</label>
                    <input {...register("emailAddress")} type="email" required />
                </div>

                <div className="input-field">
                    <label>Password</label>
                    <input {...register("password")} type="password" required />
                </div>

                <button type="submit">Login</button>

                {resObj.isShow && <p className={resObj.class}>{resObj.message}</p>}

                <p>
                    New User?
                    <NavLink to="/registration">Register</NavLink>
                </p>
            </form>
        </div>
    )
}