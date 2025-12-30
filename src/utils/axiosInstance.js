import axios from "axios"
import { backEndURL } from "./api"
import Cookies from "js-cookie"

const axiosInstance = axios.create({
    baseURL: backEndURL
})

axiosInstance.interceptors.request.use((config) => {
    const token = Cookies.get('token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export default axiosInstance
