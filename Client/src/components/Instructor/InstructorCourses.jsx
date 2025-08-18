import React, { useContext } from 'react'
import { Button } from '../ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Cross, Delete, Edit, Laptop, Notebook, NotebookPen, RemoveFormattingIcon } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useNavigate } from 'react-router-dom'
import { InstructorState } from '@/Context/InstructorContext'

function InstructorCourses() {

  const navigate = useNavigate()

  const {  allCourse , handleDeleteCourse } = useContext(InstructorState)
  return (
    <div>
      <Card className={"mt-10 w-220"} >
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>All Courses</CardTitle>
          <Button onClick={() => navigate("/instructor-create-course")} className={"cursor-pointer"}>Create New Course</Button>
        </CardHeader>
        <CardContent>
          <div className='overflow-y-auto'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Student</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead className={"text-right"}>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {
                  allCourse.map((course) => {
                    return <TableRow key={course._id}>
                      <TableCell>{course.title}</TableCell>
                      <TableCell>{course.students.length}</TableCell>
                      <TableCell>{course.students.length * course.pricing}</TableCell>
                      <TableCell className={"text-right"}>
                        <Button variant={"ghost"} size={"sm"} onClick={() => navigate(`/instructor-update-course/${course._id}`)} ><Edit className='h-6 w-6' /></Button>
                        <Button variant={"ghost"} size={"sm"} onClick={() => handleDeleteCourse(course._id)} ><Delete className='h-6 w-6' /></Button>
                      </TableCell>
                    </TableRow>
                  })
                }
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default InstructorCourses