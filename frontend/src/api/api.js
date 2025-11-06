import axios from "axios"

const api = axios.create({
    baseURL : "https://smartspend-3xnf.onrender.com/api",
    headers : {
        "Content-Type":"application/json"
    }
})

api.interceptors.request.use(
    (config)=>{
        const token = localStorage.getItem("token")
        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error)=>Promise.reject(error)
)

api.interceptors.response.use(
    (response)=>response,
    async (error)=>{
        if (error.response?.status == 401){
            const refreshToken = localStorage.getItem("refreshtoken")
            if(refreshToken){
                try{
                    const refreshResponse = await axios.post(
                        `${api.defaults.baseURL}/auth/refresh`,
                        {refresh_token: refreshToken}
                    )
                    const newToken = refreshResponse.data.access_token
                    localStorage.setItem("token",newToken)

                    error.config.headers.Authorization = `Bearer ${newToken}`
                    return api.request(error.config)

                }catch (refreshError){
                    localStorage.removeItem("token")
                    localStorage.removeItem("refreshtoken")
                    window.location.href = "/login"
                }
            }
        }
        return Promise.reject(error)
    }
)

export default api