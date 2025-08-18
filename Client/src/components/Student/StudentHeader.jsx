import { GraduationCap, TvMinimalPlay,  } from 'lucide-react'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import { AuthState } from '@/Context/AuthContext'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from '../ui/label'

function StudentHeader() {

    const navigate = useNavigate()

    const {handleLogout} = useContext(AuthState)
    const [showOpenSignOutModal , setshowOpenSignOutModal] = useState(false)
  return (
    <>
    <header className='flex items-center justify-between border-b outline h-14 p-5'>
        <div className='flex items-center gap-3'>
        <Link to={"/"} className='flex items-center hover:text-black space-x-3'>
        <GraduationCap className='h-8 w-8'/>
        <span className='font-extrabold md:text-xl text-[14px]'>LMS Learn</span>
        </Link>
        <div>
            <Button className={"md:text-[12px] text-[14px] font-medium cursor-pointer rounded-md"}
            onClick={() => navigate("/courses")}
            >
                Explore Courses
            </Button>
        </div>
        </div>
        <div className='flex items-center space-x-3 ms-auto'>
            <span className='font-extrabold text-[14px] md:text-xl cursor-pointer' onClick={() => navigate("my-Course")}>My Courses</span>
            <TvMinimalPlay className='cursor-pointer'/>
            <Button className={"cursor-pointer"} onClick={() => setshowOpenSignOutModal(true)}>SignOut</Button>
        </div>
    </header>
     <Dialog open={showOpenSignOutModal} onOpenChange={setshowOpenSignOutModal}>
        <DialogContent className={"sm:w-[425px]"}>
          <DialogHeader>
            <DialogDescription className={"flex flex-col gap-3"}>
              <Label>Are You Sure Want To LogOut?</Label>
              <div className='flex flex-row gap-3'>
                <Button onClick={() => setshowOpenSignOutModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleLogout}>
                  SignOut
                </Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default StudentHeader