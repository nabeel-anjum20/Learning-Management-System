import React, { useContext } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Watch } from 'lucide-react'
import { StudentStates } from '@/Context/StudentContext'
import { useEffect } from 'react'
import { AuthState } from '@/Context/AuthContext'
import { useNavigate } from 'react-router-dom'


function MyCourse() {

    const { studentCourseBuy, fetchCourseBuyStudent } = useContext(StudentStates)
    console.log(studentCourseBuy)
    const { auth } = useContext(AuthState)
    useEffect(() => {
        fetchCourseBuyStudent(auth.user._id)
    }, [])

    const navigate = useNavigate()
    return (
        <>
            <div className='p-4'>
                {
                    studentCourseBuy && studentCourseBuy.length ? (
                        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5'>
                            {
                                studentCourseBuy.map((course) => (
                                    <Card className={"flex flex-col ml-3 mt-3"} key={course._id}>
                                        <CardContent className={"p-2 flex-grow"}>
                                            <img src={course.image} alt="" className='h-52 w-full object-cover rounded-md mb-4' />
                                            <h3 className='font-bold mb-1 p-2'>{course.title}</h3>
                                            <p className='text-sm text-gray-700 mb-2 ml-2'>{course.instructorName}</p>
                                        </CardContent>
                                        <CardFooter>
                                            <Button className={"flex-1"} onClick={() => navigate(`/course-progress/${course._id}`)}>
                                                <Watch className='mr-2 h-4 w-4' />
                                                Start Watching
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                ))
                            }
                        </div>
                    ) : (
                        <h2 className='text-center mt-3 font-semibold text-3xl'>No Course Bought Yet!</h2>
                    )
                }
            </div>
        </>
    )
}

export default MyCourse