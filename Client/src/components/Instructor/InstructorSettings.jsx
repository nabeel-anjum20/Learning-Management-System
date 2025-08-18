import React, { useContext } from 'react'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { InstructorState } from '@/Context/InstructorContext'

function InstructorSettings() {

  const {handleImageChange , courseLandingFormData} = useContext(InstructorState)

  
  return (
    
    <div className='p-2 mt-3'>
      <Label>Course Image</Label>
      {
        courseLandingFormData.image ? <img src={courseLandingFormData.image}/> : <Input type={"file"} className={"mt-4"} onChange={(e) => handleImageChange(e)}/>

      }
      {
        !courseLandingFormData.image ? null : <Input type={"file"} className={"mt-4"} onChange={(e) => handleImageChange(e)}/>
      }
    </div>
  )
}

export default InstructorSettings