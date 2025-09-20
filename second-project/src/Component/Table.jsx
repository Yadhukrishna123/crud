import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import { FaEye } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from 'axios';
import Modals from './Modals';
import AddProductPopup from './AddProductPopup';
import Pagination from './Pagination';
import { Link } from 'react-router-dom';
import DeleteProduct from './DeleteProduct';
// import UpdatePRoduct from './UpdatePRoduct';
import UpdatePupup from './UpdatePupup';


const Tables = () => {
    let [allProduct, setAllProduct] = useState([])
    let [search, setSearch] = useState("")
    let [click, setClick] = useState(false)
    let [update, setUpdate] = useState(false)
    let [id, setId] = useState()
    let [page, setPage] = useState(1)
    let [totalPage, setTotalPage] = useState(1)
    let [limit, setLimit] = useState()


    const productField = [
        { label: "Title", name: "title", type: "text", placeholder: "Enter title" },
        { label: "catogary", name: "catogary", type: "text", placeholder: "Enter category" },
        { label: "Price", name: "price", type: "text", placeholder: "Enter price" },
        { label: "Image", name: "images", type: "file" }
    ]
    const productinitialInput = {
        title: "",
        Catogary: "",
        price: "",
        images: null
    }


    const handleAdd = () => {
        setClick(true)
    }
    const handleUpdate = (id) => {
        setUpdate(true)
        setId(id)

    }

    const getAllProduct = async () => {
        try {
            let res = await axios.get(`http://localhost:8080/get_all_product?title=${search}&page=${page}&limit=5`)
            console.log(res);

            setAllProduct(res.data.product)
            setTotalPage(res.data.totalPages)
            setLimit(res.data.limit)

        } catch (error) {

        }
    }

    const handleDelete = (id) => {
        setAllProduct((prevProduct) => prevProduct.filter((p) => p._id !== id))
    }




    useEffect(() => {
        getAllProduct()
    }, [page, search])


    return (
        <div>


            <div className='mt-5'>
                <h2 className='text-center mt-5'>Product table</h2>
            </div>
            {click && <AddProductPopup fields={productField}
                initialInput={productinitialInput}
                apiEndPoint="http://localhost:8080/add_product" 
                setClick={setClick}/>}
            {update && <UpdatePupup fields={productField}
                initialInput={productinitialInput}
                getapiEndPoint="http://localhost:8080/getProduct"
                putapiEndPoint="http://localhost:8080/edit_products"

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
                            <th>Title</th>
                            <th>category</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>View</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allProduct && allProduct.map((p, i) => {
                            return (
                                <tr key={i}>

                                    <td className='w-25'>{(page - 1) * limit + (i + 1)}</td>
                                    <td>{p.title}</td>
                                    <td>{p.Catogary}</td>
                                    <td className='w-25 descrption'>{p.price}</td>
                                    <td className='text-center'><img style={{
                                        width: "50px",
                                        height: "80px",
                                        objectFit: "cover",
                                    }} src={p.images} alt="" /></td>

                                    <td><Modals /></td>

                                    {/* <td >
                                        <Link to={`/updateproduct/${p._id}`}>
                                            <FaEdit size={24} color='green' />
                                        </Link>
                                    </td> */}

                                    <td >

                                        <FaEdit size={24} color='green' onClick={() => handleUpdate(p._id)} />
                                    </td>


                                    <td>
                                        <DeleteProduct id={p._id}
                                            apiEndPoint="http://localhost:8080/delete_product"
                                            redirectPath="/product_table"
                                            onDelete={() => handleDelete(p._id)} />

                                    </td>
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

export default Tables