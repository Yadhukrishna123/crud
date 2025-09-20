import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';

const Login = () => {
    let [inputs, setInputs] = useState({
        email: "",
        password: ""
    })
    const navigate = useNavigate()
    let [error, setError] = useState("")
    // let [userDetails, setUserDetails] = useState(null)
    const [success, setSuccess] = useState(false)

    const handleInput = (e) => {
        setInputs({ ...inputs, [e.target.name]: e.target.value })

    }
    const handleSumbit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            let res = await axios.post("http://localhost:8080/api/v1/login_user", {
                email: inputs.email,
                password: inputs.password
            })
            console.log(res);
            if (res.data.success) {
                setSuccess(res.data.success)
                toast.success(res.data.message)
                await new Promise((back) => setTimeout(back, 3000))
                navigate("/product_table")
            } else {
                toast.error(res.response.data.message)
            }

        } catch (error) {
            setError("Invalied email or password");
            toast.error("Invalid email or password");
            console.log(error);


        }

    }
    return (
        <div>
            <ToastContainer />
            <div className='login-parent'>


                <div>   
                    <h2 className='text-center mt-5'>Login</h2>
                </div>

                <form onSubmit={handleSumbit}>
                    <div className='login-container'>
                        <label htmlFor="">Email</label>
                        <input type="email" placeholder='Email' onChange={handleInput} name="email" value={inputs.email} />

                        <label htmlFor="">Password</label>
                        <input type="text" placeholder='Password' onChange={handleInput} name="password" value={inputs.password} />

                        <button>Login</button>
                    </div>

                </form>
                {!success && <p className='text-danger text-center mt-2'>{error}</p>}
                {success && <p className='text-success text-center mt-2'>Successfully loged in!</p>}

                <div className='mt-3'>
                    <p className='text-center'>  If you don’t have an account, <span style={{ cursor: "pointer" }} className='text-primary'>Sign up</span></p>
                </div>
            </div>
        </div>
    )
}

export default Login