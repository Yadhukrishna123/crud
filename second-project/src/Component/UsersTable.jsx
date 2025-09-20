import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Table, ToastContainer } from 'react-bootstrap'
import { FaEdit } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'
import DeleteProduct from './DeleteProduct'
import AddProductPopup from './AddProductPopup'
import UpdatePupup from './UpdatePupup'
import Pagination from './Pagination'

const UsersTable = () => {
    let [users, setusers] = useState([])
    let [click, setClick] = useState(false)
    let [update, setUpdate] = useState(false)
    let [id, setId] = useState()
    let [search, setSearch] = useState("")
    let [page, setPage] = useState(1)
    let [totalPage, setTotalPage] = useState(1)
    let [limit, setLimit] = useState()


    // console.log(totalPage);


    const userFeild = [
        { label: "Name", name: "name", type: "text", placeholder: "Enter Name" },
        { label: "Email", name: "email", type: "email", placeholder: "Enter category" },
        { label: "Age", name: "age", type: "text", placeholder: "Enter price" },
    ]
    const userInitialInput = {
        name: "",
        email: "",
        age: "",
    }

    const handleAdd = () => {
        setClick(true)
    }
    const handleUpdate = (id) => {
        setUpdate(true)
        setId(id)
    }
    const getAllUsers = () => {
        axios.get(`http://localhost:8080/getAllUser?name=${search}&page=${page}&limit=5`)
            .then(res => {
                setusers(res.data.users)
                setTotalPage(res.data.totalPages)
                setLimit(res.data.limit)
                console.log(res.data);

            })
            .catch(err => console.log(err)
            )
    }

    const handleDelete = (id) => {
        setusers((prevUser) => prevUser.filter((u) => u._id !== id))
    }


    useEffect(() => {
        getAllUsers()
    }, [page, search])
    console.log(users);



    return (
        <div>


            <div className='mt-5'>
                <h2 className='text-center mt-5'>Users table</h2>
            </div>
            {click && <AddProductPopup fields={userFeild}
                initialInput={userInitialInput}
                apiEndPoint="http://localhost:8080/create_user"
                setClick={setClick} />}
            {update && <UpdatePupup fields={userFeild}
                initialInput={userInitialInput}
                getapiEndPoint="http://localhost:8080/getUser"
                putapiEndPoint="http://localhost:8080/updateUser"

                id={id} />}

            <div className='d-flex mt-5'>

                <div className='search'>
                    <input type="search" placeholder='search your product' onChange={(e) => setSearch(e.target.value)} value={search} />
                </div>

                <div className="d-flex add-p-button ms-auto">
                    <button onClick={handleAdd}>Add</button>
                </div>

            </div>

            <div style={{ width: "90%" }} className='mt-5  m-auto'>

                <Table striped bordered hover>

                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Edit</th>
                            <th>Delete</th>


                        </tr>
                    </thead>
                    <tbody>
                        {users && users.map((u, i) => {
                            return (
                                <tr key={i}>
                                    <td>{(page - 1) * limit + (i + 1)}</td>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>{u.age}</td>
                                    {/* <td><Link to={`/update_product/${u._id}`}>
                                        <FaEdit size={24} color='green' />
                                    </Link></td> */}

                                    <td >

                                        <FaEdit size={24} color='green' onClick={() => handleUpdate(u._id)} />
                                    </td>

                                    <td><DeleteProduct id={u._id}
                                        apiEndPoint="http://localhost:8080/deleteUser"
                                        redirectPath="/users_table"
                                        onDelete={() => handleDelete(u._id)} /></td>


                                </tr>
                            )
                        })}


                    </tbody>

                </Table>
            </div>

            <div>
                <Pagination totalPage={totalPage} page={page} setPage={setPage} />
            </div>
        </div>
    )
}

export default UsersTable