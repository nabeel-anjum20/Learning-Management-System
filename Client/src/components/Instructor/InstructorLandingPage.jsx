import React, { useContext, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from '../ui/button'
import { InstructorState } from '@/Context/InstructorContext'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { courseCategories, courseLevelOptions, languageOptions } from '@/config'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'


function InstructorLandingPage() {

  const { courseLandingFormData, setCourseLandingFormData , setCourseCurriculamFormData  } = useContext(InstructorState)

  const {id} = useParams()

  const naviagte = useNavigate()


  const fetchCourseDetail = async(id) => {
    try {
      const {data} = await axios.get(`http://localhost:5000/api/v1/instructor/course/getCourseById/${id}`)
      console.log(data.data)
      if(data.success){
        setCourseCurriculamFormData(data.data.curriculam)
        setCourseLandingFormData(data.data)
      }      
    } catch (error) {
      console.log(error.message)
    }
  }




  useEffect(()=>{
    fetchCourseDetail(id)
  },[id])




  return (
    <div>
      <Card className={"w-300 mt-5"}>
        <CardHeader>
          <CardTitle>Create Course</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className='mt-3'>
              <Label htmlFor="title">Course Title</Label>
              <Input id="title" placeholder="Enter your course title" className={"mt-2"}
                value={courseLandingFormData.title}
                onChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, title: e.target.value })}
              />
            </div>
            <div className='mt-3'>
              <Label htmlFor="category">Course Category</Label>
              <Select
                value={courseLandingFormData.category}
                onValueChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, category:e })}
              >
                <SelectTrigger className="w-full mt-3">
                  <SelectValue placeholder="Course Category"  />
                </SelectTrigger>
                <SelectContent>
                  {
                    courseCategories.map((item) => {
                      return <SelectItem value={item.id} key={item.id}>{item.label}</SelectItem>

                    })
                  }
                </SelectContent>
              </Select>

            </div>
            <div className='mt-3'>
              <Label htmlFor="level">Course Level</Label>
              <Select
                value={courseLandingFormData.level}
                onValueChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, level: e })}

              >
                <SelectTrigger className="w-full mt-3">
                  <SelectValue placeholder="Select Level" />
                </SelectTrigger>
                <SelectContent>
                  {
                    courseLevelOptions.map((item) => {
                      return <SelectItem value={item.id} key={item.id}>{item.label}</SelectItem>

                    })
                  }
                </SelectContent>
              </Select>

            </div>
            <div className='mt-3'>
              <Label htmlFor="primaryLanguage">Primary Language</Label>
              <Select
                value={courseLandingFormData.primaryLanguage}
                onValueChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, primaryLanguage: e })}

              >
                <SelectTrigger className="w-full mt-3">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                  {
                    languageOptions.map((item) => {
                      return <SelectItem value={item.id} key={item.id}>{item.label}</SelectItem>

                    })
                  }
                </SelectContent>
              </Select>

            </div>
            <div className='mt-3'>
              <Label htmlFor="subtitle">Course Subtitle</Label>
              <Input id="subtitle" placeholder="Enter subtitle for course" className={"mt-2"}
                value={courseLandingFormData.subtitle}
                onChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, subtitle: e.target.value })} />
            </div>
            <div className='mt-3'>
              <Label htmlFor="description">Course Description</Label>
              <Input id="description" placeholder="Detailed course description..." className={"mt-2"}
                value={courseLandingFormData.description}
                onChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, description: e.target.value })}
              />
            </div>
            <div className='mt-3'>
              <Label htmlFor="pricing">Course Pricing</Label>
              <Input id="pricing" placeholder="e.g. $49.99" type="number" className={"mt-2"}
                value={courseLandingFormData.pricing}
                onChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, pricing: e.target.value })}
              />
            </div>
            <div className='mt-3'>
              <Label htmlFor="objectives">Course Objectives</Label>
              <Input id="objectives" placeholder="What will students learn?" className={"mt-2"}
                value={courseLandingFormData.objectives}
                onChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, objectives: e.target.value })}
              />
            </div>
            <div className='mt-3'>
              <Label htmlFor="welcomeMessage">Welcome Message</Label>
              <Input id="welcomeMessage" placeholder="Greet your students..." className={"mt-2"}

                value={courseLandingFormData.welcomeMessage}
                onChange={(e) => setCourseLandingFormData({ ...courseLandingFormData, welcomeMessage: e.target.value })} />
            </div>
            <div className='mt-3'>
              <Button className={"w-full cursor-pointer"}>Create Course</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )

}

export default InstructorLandingPage
