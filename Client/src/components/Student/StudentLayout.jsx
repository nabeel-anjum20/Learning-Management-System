import React from 'react'
import StudentHeader from './StudentHeader'
import { Outlet } from 'react-router-dom'

function StudentLayout() {
  return (
    <div>
        <StudentHeader/>
        <Outlet/>
        </div>
  )
}

export default StudentLayout