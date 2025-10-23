import { Button } from '@/components/ui/button'
import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'sonner'


function Login() {
    const [user, setUser] = useState({
        email: "",
        password: "",
    })
    const changehandler = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value})
    }
    const loginhandler = async () => {
         console.log(user);
        try {
            const res = await axios.post("http://localhost:8000/api/user/login", user, {
                headers: {
                    "Content-Type": "application/json",
                }, withCredentials: true,

            })
            if (res.data.success) { // ✅ fixed
                toast.success(res.data.message || "Login successful!");
                console.log("User logged in:", res.data);
            } else {
                toast.error(res.data.message || "Invalid credentials");
            }
        }
        catch (err) {
            console.log(err);
            toast.error(err.response?.data?.message || "Login failed! Please try again.");

        }
    }
    return (
        <div className="">
            <input value={user.email}name="email" onChange={changehandler} type="text" placeholder="email" />
            <input value={user.password}name="password" onChange={changehandler} type="password" placeholder="password" />
            <Button onClick={loginhandler}>Login</Button>




        </div>
    )
}

export default Login