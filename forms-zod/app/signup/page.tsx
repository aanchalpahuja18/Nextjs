import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@base-ui/react'
import { Controller, useForm } from "react-hook-form"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"


const Signup = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Card className="w-full max-w-md p-6 shadow-lg">
        <CardHeader>
            <CardTitle className="text-center text-xl font-semibold">Signup</CardTitle>
        </CardHeader>
        <CardContent>
            <Form>
                <form className='space-y-4'>
                    <div>
                        <FieldGroup>
                            
                        </FieldGroup>
                    </div>
                </form>
            </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default Signup
