import InstructorCourses from '@/components/Instructor/InstructorCourses'
import InstructorDashboardHome from '@/components/Instructor/InstructorDashboardHome'
import InstructorLogout from '@/components/Instructor/InstructorLogout'
import { Button } from '@/components/ui/button'
import { BarChart, Book, LogOut } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"

function InstructorDashboard() {
    const dashMenu = [
        {
            icon: BarChart,
            label: "Dashboard",
            value: "dashboard",
            component: <InstructorDashboardHome />
        },
        {
            icon: Book,
            label: "Courses",
            value: "courses",
            component: <InstructorCourses />
        },
        {
            icon: LogOut,
            label: "Logout",
            value: "logout",
            component: <InstructorLogout />
        },
    ]

    // Load from localStorage
    const [activeTab, setActiveTab] = useState(() => {
        return localStorage.getItem("instructor-tab") || "dashboard"
    })

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem("instructor-tab", activeTab)
    }, [activeTab])

    return (
        <>
            <div className='flex min-h-screen w-full bg-gray-100'>
                <aside className='w-65 bg-white border shadow-sm hidden lg:block'>
                    <div className='p-10'>
                        <h1 className='text-2xl font-bold mb-4'>Instructor View</h1>
                        <nav>
                            {dashMenu.map((item, index) => (
                                <Button
                                    key={index}
                                    onClick={() => setActiveTab(item.value)}
                                    className="w-full justify-start cursor-pointer mb-3"
                                >
                                    <item.icon className="mr-2" />
                                    {item.label}
                                </Button>
                            ))}
                        </nav>
                    </div>
                </aside>
                <main>
                    <div className='max-w-7xl  p-10'>
                        <h1 className='font-bold text-2xl'>Dashboard</h1>
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-[400px]">
                            {dashMenu.map((item, index) => (
                                <TabsContent key={index} value={item.value}>
                                    {item.component}
                                </TabsContent>
                            ))}
                        </Tabs>
                    </div>
                </main>
            </div>
        </>
    )
}

export default InstructorDashboard
