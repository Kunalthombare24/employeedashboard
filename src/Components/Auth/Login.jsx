import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    // console.log(handleLogin)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email,password)
        // console.log("eimail is", email);
        // console.log("password is", password);
        setEmail("");
        setPassword("");
    }

    return (
        <div className='h-screen w-screen flex items-center justify-center'>
            <div className='border-2 border-emerald-600 p-20 rounded-xl text-white'>
                <form onSubmit={(e) => {
                    submitHandler(e)
                }}
                className='flex flex-col items-center justify-center'>
                    <input 
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                    }}
                    required className='border-2 border-emerald-600 rounded-full px-5 py-2 tex-xl outline-none' type="email" placeholder='Enter your email' />
                    <input 
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value)
                    }}
                    required className='border-2 border-emerald-600 rounded-full px-5 py-2 tex-xl outline-none mt-3' type="password" placeholder='Enter your password' />
                    <button className='bg-emerald-600 rounded-full px-3 py-3 tex-xl outline-none mt-5 w-full text-white ' >Log in</button>
                </form>
            </div>
        </div>
    )
}

export default Login