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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import InstructorCurriculamPage from './InstructorCurriculamPage'
import InstructorSettings from './InstructorSettings'
import InstructorLandingPage from './InstructorLandingPage'
import { InstructorState } from '@/Context/InstructorContext'
import { AuthState } from '@/Context/AuthContext'
import { useParams } from 'react-router-dom'


function InstructorCreateCourse() {

    const {handlecreateCourse , updateCourseById} = useContext(InstructorState)
    const {auth} = useContext(AuthState)

    const {id} = useParams()

    const handleOnSubmit = () => {
        if(id){
            updateCourseById(id)
        }else{
            handlecreateCourse(auth.user?._id , auth.user?.userName)
        }
    }

    return (
        <>
            <div className='container mx-auto p-4'>
                <div className='flex items-center justify-between mb-5'>
                    <h1 className='text-2xl  font-extrabold p-1'>Create New Course</h1>
                    <Button onClick={handleOnSubmit}>Submit</Button>
                </div>
                <Card>
                    <CardContent>
                        <Tabs defaultValue="landing-page" >
                            <TabsList>
                                <TabsTrigger value="curriculam">Curriculam</TabsTrigger>
                                <TabsTrigger value="landing-page">Landing Page</TabsTrigger>
                                <TabsTrigger value="settings">Settings</TabsTrigger>
                            </TabsList>
                            <TabsContent value="curriculam">
                                <InstructorCurriculamPage/>
                            </TabsContent>
                            <TabsContent value="landing-page">
                                <InstructorLandingPage/>
                            </TabsContent>
                            <TabsContent value="settings">
                                <InstructorSettings/>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>

            </div>
        </>
    )
}

export default InstructorCreateCourse