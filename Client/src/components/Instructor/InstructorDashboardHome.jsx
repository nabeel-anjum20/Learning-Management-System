import React, { useContext, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { DollarSign, Laptop, User } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { InstructorState } from '@/Context/InstructorContext'

function InstructorDashboardHome() {
  const { allCourse , handlFetchAllCouse } = useContext(InstructorState)

  const getUniqueStudentsCount = () => {
    if (!allCourse) return 0;
    
    const uniqueStudentEmails = new Set();
    
    allCourse.forEach(course => {
      course.students.forEach(student => {
        uniqueStudentEmails.add(student.studentEmail);
      });
    });
    
    return uniqueStudentEmails.size;
  };

  useEffect(()=>{
    handlFetchAllCouse()
  },[])

  return (
    <div>
      <div className='grid sm:grid-cols-1 md:grid-cols-2 gap-130 mt-5'>
        <Card className={"w-120"}>
          <CardHeader>
            <CardTitle className={"flex flex-row items-center justify-between"}>
              <h1 className='text-1xl font-bold'>Total Students</h1>
              <User/>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>
              {getUniqueStudentsCount()}
            </p>
          </CardContent>
        </Card>

        <Card className={"w-120"}>
          <CardHeader>
            <CardTitle className={"flex flex-row items-center justify-between"}>
              <h1 className='text-1xl font-bold'>Total Revenue</h1>
              <DollarSign/>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>
              {
                allCourse ? allCourse.reduce((total, course) => total + course.students.length * course.pricing, 0) : 0
              }
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="mt-10 w-250">
        <CardHeader>
          <CardTitle className={"font-bold text-1xl"}>Student List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course Name</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Student Email</TableHead>
              </TableRow>
            </TableHeader>
            {
              allCourse && allCourse.map((course) => (
                course.students.map((student, index) => (
                  <TableBody key={`${course._id}-${index}`}>
                    <TableRow>
                      <TableCell>{course.title}</TableCell>
                      <TableCell>{student.studentName}</TableCell>
                      <TableCell>{student.studentEmail}</TableCell>
                    </TableRow>
                  </TableBody>
                ))
              ))
            }
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default InstructorDashboardHome