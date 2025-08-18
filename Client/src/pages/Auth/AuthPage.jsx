import { GraduationCap } from 'lucide-react'
import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AuthState } from '@/Context/AuthContext'

function AuthPage() {
  const {
    activeTab,
    setactiveTab,
    registerFormData,
    loginFormData,
    setregisterFormdata,
    setLoginFormData,
    handleOnRegister,
    handleOnLogin,
    loading
  } = useContext(AuthState)

  return (
    <div className='flex flex-col w-full min-h-screen'>
      <header className='flex items-center h-15 border-b px-4 lg:px-6'>
        <Link className='flex items-center'>
          <GraduationCap className='h-8 w-8 mr-4' />
          <span>LMS</span>
        </Link>
      </header>

      <div className='flex justify-center items-center min-h-screen bg-background'>
        <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setactiveTab} className="w-[400px]">
          <TabsList>
            <TabsTrigger value="register">Register</TabsTrigger>
            <TabsTrigger value="login">Login</TabsTrigger>
          </TabsList>

          {/* Register Tab */}
          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Create An Account</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleOnRegister}>
                  <div className='mt-5'>
                    <Label className={"mb-2"}>UserName</Label>
                    <Input
                      value={registerFormData.userName}
                      onChange={(e) =>
                        setregisterFormdata({ ...registerFormData, userName: e.target.value })
                      }
                    />
                  </div>
                  <div className='mt-5'>
                    <Label className={"mb-2"}>UserEmail</Label>
                    <Input
                      value={registerFormData.userEmail}
                      onChange={(e) =>
                        setregisterFormdata({ ...registerFormData, userEmail: e.target.value })
                      }
                    />
                  </div>
                  <div className='mt-5'>
                    <Label className={"mb-2"}>UserPassword</Label>
                    <Input
                      type="password"
                      value={registerFormData.userPassword}
                      onChange={(e) =>
                        setregisterFormdata({ ...registerFormData, userPassword: e.target.value })
                      }
                    />
                  </div>
                  <div className='mt-3'>
                    <Button className="w-full mt-5">
                      {loading ? "Process.." : "Register"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Login Tab */}
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Login to Your Account</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleOnLogin}>
                  <div className='mt-5'>
                    <Label className={"mb-2"}>UserEmail</Label>
                    <Input
                      value={loginFormData.userEmail}
                      onChange={(e) =>
                        setLoginFormData({ ...loginFormData, userEmail: e.target.value })
                      }
                    />
                  </div>
                  <div className='mt-5'>
                    <Label className={"mb-2"}>UserPassword</Label>
                    <Input
                      type="password"
                      value={loginFormData.userPassword}
                      onChange={(e) =>
                        setLoginFormData({ ...loginFormData, userPassword: e.target.value })
                      }
                    />
                  </div>
                  <div className='mt-3'>
                    <Button className="w-full mt-5">
                      {loading ? "Process.." : "Login"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default AuthPage
