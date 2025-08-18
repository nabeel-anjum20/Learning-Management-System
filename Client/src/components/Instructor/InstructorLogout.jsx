import React from 'react'
import { Button } from '../ui/button'
import { useContext } from 'react'
import { AuthState } from '@/Context/AuthContext'

function InstructorLogout() {

  const {handleLogout} = useContext(AuthState)
  return (
    <div className='mt-5'>
      <Button className={"cursor-pointer"} onClick={handleLogout}>Logout</Button>
    </div>
  )
}

export default InstructorLogout