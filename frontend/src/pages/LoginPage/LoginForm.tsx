import {Field, Input, Label} from '@headlessui/react'

export default function LoginForm() {
    return (
        <>
            <div className="w-full h-full flex justify-center">
                <Field className="w-1/4 h-full flex flex-col justify-center items-start">
                    <Label>Username</Label>
                    <Input name="username" type="text"
                           className='mt-3 w-full rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6
                                   text-white focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2
                                   data-focus:outline-white/25'/>
                </Field>
            </div>
        </>
    )
}