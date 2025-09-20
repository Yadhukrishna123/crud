import axios from 'axios'
import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { FaEye } from 'react-icons/fa6'
import { LuIndianRupee } from "react-icons/lu";
import { AiOutlinePercentage } from "react-icons/ai";



const Modals = ({ id }) => {
    let [show, setShow] = useState(false)
    let [product, setProduct] = useState({})
    let [error, setError] = useState("")
    const handleShow = async () => {
        setShow(true)

        try {
            let res = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
            setProduct(res.data)
        } catch (error) {
            console.error(error)
            setError("Failed to load product. Please try again")
        }
    }
    // console.log(product);


    const handleClose = () => {
        setShow(false)
    }


    return (
        <>
            <FaEye size={24} onClick={handleShow} />



            <Modal className='w-100' show={show} onHide={handleClose}>

                <Modal.Header closeButton>
                    <Modal.Title>{product.title}</Modal.Title>
                </Modal.Header>

                <div className='modal-container mt-2'>
                    <div className='modal-img'>
                        <img src={product.category?.image} alt="" />
                    </div>

                    <div className='modal-description'>
                        <p>{product.description}</p>
                    </div>


                </div >
                <div className='mt-5 d-flex'>
                    <div><LuIndianRupee className='mt-2' size={20} /></div>
                    <div >
                        <h3>{product.price}</h3>

                    </div>

                    <div className='ms-4 mt-1'>
                        <p>{product.images && product.images.length > 0 ? product.images[0] : product.category?.image}</p>
                    </div>
                    <div>

                    </div>
                </div>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Modals