import axios from 'axios'
import React, { useState } from 'react'
import { ToastContainer } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { IoMdClose } from "react-icons/io";

const AddProductPopup = ({ fields, initialInput, apiEndPoint, setClick }) => {
    const preset_key = "arsmfwi7"
    const cloud_name = "dnqlt6cit"
    const navigate = useNavigate()

    let [inputs, setInputs] = useState(initialInput)

    console.log(inputs);


    const handleInput = (e) => {

        const { name, value, files } = e.target
        if (files && files.length > 0) {
            setInputs({ ...inputs, [name]: files[0] })
        } else {
            setInputs({ ...inputs, [name]: value })
        }

    }
    const handleSumbit = async (e) => {
        e.preventDefault()


        try {
            let img_url = null;
            if (inputs.images) {
                const formData = new FormData()
                formData.append("file", inputs.images)
                formData.append("upload_preset", preset_key)

                let response = await axios.post(`https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`, formData)
                console.log(response);
                img_url = response.data.secure_url;

            }

            const payloads = {
                ...inputs,
                ...(img_url && { images: img_url })
            };

            let res = await axios.post(apiEndPoint, payloads)

            console.log(res);

            if (res.data) {
                toast.success("Added")
                await new Promise((back) => setTimeout(back, 3000))
                setClick(false)
            }
        } catch (error) {
            toast.error("faild")
            console.log(error);

        }

    }
    const handleClosePopup = () => {
        setClick(false)
    }
    console.log(inputs);

    return (
        <div className='popup'>
            <ToastContainer position="top-center" autoClose={2000} />
            <IoMdClose style={{ cursor: "pointer" }} onClick={handleClosePopup} size={30} />
            <div className='popup-content'>
                <form onSubmit={handleSumbit}>
                    {fields && fields.map((f, i) => (
                        <div className='add-product-container' key={i}>
                            <label>{f.label}</label>
                            <input
                                type={f.type}
                                placeholder={f.placeholder}
                                name={f.name}
                                onChange={handleInput}
                            />
                        </div>
                    ))}
                    <div className='text-center mt-5'>
                        <button type="submit">Add</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddProductPopup