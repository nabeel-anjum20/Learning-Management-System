import React, { useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'
import { toast } from "sonner"
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { initialLoginFormData } from '@/config'


export const AuthState = createContext(null)


function AuthContext({ children }) {
  const [activeTab, setactiveTab] = useState("register")


  const initialRegisterFormData = {
    userName: "",
    userEmail: "",
    userPassword: "",
    userRole: "student"
  }



  const [registerFormData, setregisterFormdata] = useState(initialRegisterFormData)

  const [loginFormData, setLoginFormData] = useState(initialLoginFormData)

  const [loading, setLoading] = useState(false)
  const [auth, setAuth] = useState({
    authanticated: false,
    user: null,
    loading: true
  })


  const navigate = useNavigate()

  const handleOnRegister = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      const responce = await axios.post("http://localhost:5000/api/v1/auth/register", registerFormData)
      toast(responce.data.msg)
      if (responce.data.success) {
        setactiveTab("login")
        setregisterFormdata("")
      }

    } catch (error) {
      console.log(error.message)
    } finally {
      setLoading(false)
    }
  }


  const handleOnLogin = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      const responce = await axios.post("http://localhost:5000/api/v1/auth/login", loginFormData)
      toast(responce.data.msg)
      if (responce.data.success) {
        localStorage.setItem("accessToken", responce.data.accessToken)
        setLoginFormData("")
        setAuth({
          authanticated: true,
          user: responce.data.user
        })
      }
    } catch (error) {
      console.log(error.message)
    } finally {
      setLoading(false)
    }
  }

  const checkAuth = async () => {
    const token = localStorage.getItem("accessToken")
    if (!token) {
      setAuth({ authanticated: false, user: null, loading: false })
      return
    }
    try {
      const responce = await axios.get("http://localhost:5000/api/v1/auth/check-auth", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if (responce.data.success) {
        setAuth({
          authanticated: true,
          user: responce.data.user,
          loading:false
        })
      } else {
        setAuth({
          authanticated: false,
          user: null,
          loading:false
        })
        localStorage.removeItem("acceessToken")
      }
    } catch (error) {
      console.log(error.message)
      setAuth({
        authanticated: false,
        user: null,
        loading:false
      })
      localStorage.removeItem("acceessToken")

    }
  }


  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    toast("logout successfully")
    setAuth({
      authanticated: false,
      user: null
    })
    navigate("/auth")
  }


  useEffect(() => {
    checkAuth()
  }, [])
  return (
    <>
      <AuthState.Provider
        value={{
          activeTab,
          setactiveTab,
          registerFormData,
          loginFormData,
          setregisterFormdata,
          setLoginFormData,
          handleOnRegister,
          handleOnLogin,
          loading,
          auth,
          handleLogout
        }}
      >
        {children}
      </AuthState.Provider>
    </>
  )
}

export default AuthContext