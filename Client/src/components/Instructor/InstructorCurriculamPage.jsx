import React, { useContext } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Switch } from '../ui/switch'
import { InstructorState } from '@/Context/InstructorContext'
import VideoPlayer from './VideoPlayer'
import { Label } from '../ui/label'
import { Upload } from 'lucide-react'

function InstructorCurriculamPage() {

  const { addLecture, courseCurriculamFormData, handleInitailOnChange, handleOnFreePreview, handleUploadVideo, handleDeleteLecture } = useContext(InstructorState)

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Create Course Curriculam</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={addLecture} disabled={courseCurriculamFormData.some(item => item.title?.trim() === "")}>
            Add Lecture
          </Button>
          {
            courseCurriculamFormData.map((item, index) => {
              return <div key={index} className='p-10 border shadow-sm mt-3 rounded-md'>
                <div className='flex items-center gap-2'>
                  <h2 className='font-bold'>Lecture #{index + 1}</h2>
                  <Input type={"text"} className={"w-80"} onChange={(event) => handleInitailOnChange(event.target.value, index)} />
                  <Switch onCheckedChange={(value) => handleOnFreePreview(value, index)} />
                  <h2 className='font-bold ml-3'>Free Preview</h2>
                </div>
                {
                  item.videoUrl ? (
                    <div className='flex gap-3 mt-5 items-center'>
                      <VideoPlayer url={item.videoUrl} />

                      {/* Replace Video Button with hidden file input */}
                      <label className="cursor-pointer">
                        <Button asChild variant="outline" className="flex items-center gap-2 bg-black text-white relative bottom-41">
                          <span>
                            <Upload className="h-4 w-4" />
                            Replace Video
                          </span>
                        </Button>
                        <Input
                          onChange={(event) => handleUploadVideo(event, index)}
                          type="file"
                          className="hidden"
                          accept="video/*"
                        />
                      </label>

                      <Button 
                        variant="destructive" 
                        onClick={() => handleDeleteLecture(index)}
                        className="flex items-center gap-2 bg-red-950 relative bottom-41"
                      >
                        Delete Video
                      </Button>
                    </div>
                  ) : (
                    <label className="block mt-5">
                      <Button asChild variant="outline" className="flex items-center gap-2">
                        <span>
                          <Upload className="h-4 w-4" />
                          Upload Video
                        </span>
                      </Button>
                      <Input
                        onChange={(event) => handleUploadVideo(event, index)}
                        type="file"
                        className="hidden"
                        accept="video/*"
                      />
                    </label>
                  )
                }
              </div>
            })
          }
        </CardContent>
      </Card>
    </div>
  )
}

export default InstructorCurriculamPage