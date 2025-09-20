import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

const Signup = () => {
    const navigate = useNavigate()
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState("")
    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        age: "",
    })
    const handleInput = (e) => {
        setInputs({ ...inputs, [e.target.name]: e.target.value })
    }
    const handleSumbit = async (e) => {
        e.preventDefault()

        axios.post("http://localhost:8080/create_user",{
            name:inputs.name,
            email:inputs.email,
            age:inputs.age
        })
        .then(result =>console.log(result)
        )
       .catch(err => console.log(err)
       )


    }

console.log(inputs)

    return (
        <div>
            <ToastContainer />
            <div className='login-parent'>


                <div>
                    <h2 className='text-center mt-5'>Login</h2>
                </div>

                <form onSubmit={handleSumbit}>
                    <div className='login-container'>

                        <label htmlFor="">Name</label>
                        <input type="text" placeholder='Fullname' onChange={handleInput} name="name" />

                        <label htmlFor="">email</label>
                        <input type="email" placeholder='Phone' onChange={handleInput} name="email" />

                        <label htmlFor="">age</label>
                        <input type="text" placeholder='Email' onChange={handleInput} name="age" />


                        <button>Register</button>
                    </div>

                </form>
                {error && <p className='text-danger text-center mt-2'>{error}</p>}
                {success && <p className='text-success text-center mt-2'>Successfully loged in!</p>}

                <div className='mt-3'>
                    <p className='text-center'>  If you already registerd, <span style={{ cursor: "pointer" }} className='text-primary'>Login</span></p>
                </div>
            </div>
        </div>
    )
}

export default Signup