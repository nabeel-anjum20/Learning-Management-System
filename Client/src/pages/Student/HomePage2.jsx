import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Laptop } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


function HomePage2() {
  return (
    <div className='p-10'>
        <Card className="mt-10 w-180">
        <CardHeader>
          <CardTitle>Student List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table >
            <TableHeader>
              <TableRow>
                <TableHead>Course Name</TableHead>
                <TableHead>Student Name</TableHead>
                <TableHead>Student Email</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>MERN Stack</TableCell>
                <TableCell>Ali Raza</TableCell>
                <TableCell>ali@example.com</TableCell>
              </TableRow>
                <TableRow>
                <TableCell>MERN Stack</TableCell>
                <TableCell>Ali Raza</TableCell>
                <TableCell>ali@example.com</TableCell>
              </TableRow>
                <TableRow>
                <TableCell>MERN Stack</TableCell>
                <TableCell>Ali Raza</TableCell>
                <TableCell>ali@example.com</TableCell>
              </TableRow>  <TableRow>
                <TableCell>MERN Stack</TableCell>
                <TableCell>Ali Raza</TableCell>
                <TableCell>ali@example.com</TableCell>
              </TableRow>
                <TableRow>
                <TableCell>MERN Stack</TableCell>
                <TableCell>Ali Raza</TableCell>
                <TableCell>ali@example.com</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default HomePage2