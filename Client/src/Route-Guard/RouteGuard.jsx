import { AuthState } from '@/Context/AuthContext'
import React from 'react'
import { useContext } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

function RouteGuard({ authanticated, user, element }) {
    const location = useLocation()

    const {auth} = useContext(AuthState)

    if (auth.loading) return 

    if (!authanticated && !location.pathname.includes("/auth")) {
        return <Navigate to="/auth" />
    }

    if (authanticated && user.userRole === "student" && location.pathname.includes("/instructor")) {
        return <Navigate to="/" />
    }

    if (authanticated && user.userRole === "instructor" && location.pathname === "/") {
        return <Navigate to="/instructor" />
    }

    if (authanticated && location.pathname.includes("/auth")) {
        return user.userRole === "instructor" ? <Navigate to="/instructor" /> : <Navigate to="/" />
    }

    return element
}

export default RouteGuard
