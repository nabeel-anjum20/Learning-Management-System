import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { filterOptions, sortOptions } from '@/config'
import React, { useContext, useEffect, useState } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '@/components/ui/button'
import { ArrowBigDownIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { StudentStates } from '@/Context/StudentContext'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { DropdownMenuRadioGroup } from '@radix-ui/react-dropdown-menu'
import { AuthState } from '@/Context/AuthContext'

function StudentCourse() {

  const { courses, fetchAllCourses } = useContext(StudentStates)
  const { checkIfCourseIsBoughtOrNot } = useContext(StudentStates)
  const [filters, setFilters] = useState({})
  const [searchParams, setSearchParams] = useSearchParams()
  const [sort, setSort] = useState("price-lowtohigh")

  const handleFilterChange = (sectionId, sectionOptions) => {
    let cpyFilters = { ...filters }
    let indexOfSectionId = Object.keys(cpyFilters).indexOf(sectionId)
    if (indexOfSectionId === -1) {
      cpyFilters = {
        ...cpyFilters,
        [sectionId]: [sectionOptions.id]
      }
      console.log(cpyFilters)
    } else {
      let indexOfSectionOptions = cpyFilters[sectionId].indexOf(sectionOptions.id)
      if (indexOfSectionOptions === -1) {
        cpyFilters[sectionId].push(sectionOptions.id)
      } else {
        cpyFilters[sectionId].splice(indexOfSectionOptions, 1)
      }
    }
    sessionStorage.setItem("Filters", JSON.stringify(cpyFilters))
    setFilters({ ...cpyFilters })
    console.log(cpyFilters)
  }


  const createSearchQueryParams = (filters) => {
    const queryParams = []
    for (let [key, value] of Object.entries(filters)) {
      if (Array.isArray(value) && value.length > 0) {
        const paramsValue = value.join(",")
        queryParams.push(`${key}=${encodeURIComponent(paramsValue)}`)
      }
    }
    return queryParams.join("&")
  }
  useEffect(() => {
    const buildQueryStringFilters = createSearchQueryParams(filters)
    setSearchParams(new URLSearchParams(buildQueryStringFilters))
  }, [filters])



  // useEffect(() => {
  //   if (filters !== null && sort !== null) {
  //     fetchAllCourses(filters, sort)
  //   }
  // }, [filters, sort])

  useEffect(() => {
    if (Object.keys(filters).length > 0) {
      fetchAllCourses(filters, sort)
    }
  }, [filters, sort])


  useEffect(() => {
    console.log(sort)
  }, [sort])


  useEffect(() => {
    setFilters(JSON.parse(sessionStorage.getItem("Filters")) || {})
  }, [])



  const navigate = useNavigate()

  useEffect(() => {
    const storedFilters = JSON.parse(sessionStorage.getItem("Filters")) || {};
    setFilters(storedFilters);
    if (Object.keys(storedFilters).length > 0) {
      fetchAllCourses(storedFilters, sort)
    } else {
      fetchAllCourses({}, sort)
    }
  }, []);


  const { auth } = useContext(AuthState)

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);




  return (
    <>
      <div className='container mx-auto'>
        <h1 className='text-2xl font-bold mb-2 mt-3'>All Courses</h1>
        <div className='flex flex-col md:flex-row'>
          <aside className='w-full md:w-64 space-x-4'>
            <div className='p-5 border-b'>
              {
                Object.keys(filterOptions).map((keyItem) => {
                  return (
                    <>
                      <h3 className='font-bold mb-3 mt-4'>{keyItem.toUpperCase()}</h3>
                      <div className='grid gap-2 mt-2'>
                        {
                          filterOptions[keyItem].map((option) => {
                            return <Label className={"flex font-medium items-center gap-3"}>
                              <Checkbox
                                checked={
                                  filters && Object.keys(filters) && filters[keyItem] && filters[keyItem].indexOf(option.id) > -1
                                }
                                onCheckedChange={() => handleFilterChange(keyItem, option)} />
                              {option.label}
                            </Label>
                          })
                        }
                      </div>
                    </>
                  )
                })
              }
            </div>
          </aside>
          <main className='flex-1'>
            <div className='flex justify-end gap-2 items-center'>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button className={"flex item-center gap-2 p-5 cursor-pointer bg-white text-black border-4 hover:bg-white"}>
                    <ArrowBigDownIcon />
                    <span>Sort By</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={sort} onValueChange={(value) => setSort(value)}>
                    {
                      sortOptions.map((option) => {
                        return (
                          <DropdownMenuRadioItem key={option.id} value={option.id}>
                            {option.label}
                          </DropdownMenuRadioItem>
                        )
                      })
                    }
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <span className='font-bold text-sm'>10 Results</span>
            </div>
            {
              courses && courses.length > 0 && courses.map((course) => {
                return <Card className={"h-52 mt-4 flex flex-row cursor-pointer"} onClick={() => checkIfCourseIsBoughtOrNot(course._id, auth.user._id)}>
                  <div>
                    <img src={course.image}
                      className='ml-10 h-full w-50 object-cover'
                    />
                  </div>
                  <div>
                    <h2 className='text-2xl font-bold'>{course.title}</h2>
                    <h6 className='font-semibold text-gray-400'>{course.instructorName}</h6>
                    <h6 className='font-semibold text-gray-400'>{course.curriculam.length} {course.curriculam.length > 1 ? "Lectures" : "Lecture"}</h6>
                    <h6 className='font-semibold text-gray-400'>$ {course.pricing}</h6>
                  </div>
                </Card>
              })
            }
          </main>
        </div>
      </div>
    </>
  )
}

export default StudentCourse