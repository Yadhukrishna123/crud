import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button, Modal } from 'react-bootstrap';
import { MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

const DeleteProduct = ({ id, apiEndPoint, redirectPath, onDelete }) => {
    // console.log(name)
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const HandleDelete = async () => {
        let res = await axios.delete(`${apiEndPoint}/${id}`)
        console.log(res);
        onDelete()
        if (res.data) {
            toast.success("Deleted")
            setShow(false)
        }

    }


    return (
        <>
            <MdDelete size={24} color='red' onClick={handleShow} />
            <ToastContainer position="top-center" autoClose={2000} />

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete product</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure that you want to delete product!</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={() => HandleDelete()} >
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default DeleteProduct