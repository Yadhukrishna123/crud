import React, { useEffect, useState } from 'react'
import DeleteProduct from './DeleteProduct'
import { FaEdit } from 'react-icons/fa'
import Modals from './Modals'
import { Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import AddProductPopup from './AddProductPopup'
import axios from 'axios'
import UpdatePupup from './UpdatePupup'
import Pagination from './Pagination'

const BookTable = () => {
    let [search, setSearch] = useState("")
    let [click, setClick] = useState(false)
    let [books, setBooks] = useState([])
    let [update, setUpdate] = useState(false)
    let [id, setId] = useState()
    let [page, setPage] = useState(1)
    let [totalPage, setTotalPage] = useState(1)
    let [limit, setLimit] = useState() 
    const bookFields = [
        { label: "Name", name: "name", type: "text", placeholder: "Book name" },
        { label: "Author", name: "author", type: "text", placeholder: "Author name" },
        { label: "Pages", name: "pages", type: "number", placeholder: "Number of pages" },
        { label: "Price", name: "price", type: "number", placeholder: "Price" }
    ];
    const bookInitialInputs = {
        name: "",
        author: "",
        pages: "",
        price: ""
    }

    const handleAdd = () => {
        setClick(true)
    }
    const handleUpdate = (id) => {
        setUpdate(true)
        setId(id)
    }
    const getAllBooks = async () => {
        try {
            let res = await axios.get(`http://localhost:8080/get_all_books?name=${search}&page=${page}&limit=5`)
            console.log(res);
            setBooks(res.data.book)
            setTotalPage(res.data.totalPages)
            setLimit (res.data.limit)
        } catch (error) {

        }
    }

    const handleDelete = (id) => {
        setBooks((prevBook) => prevBook.filter((b) => b._id !== id))
    }



    useEffect(() => {
        getAllBooks()
    }, [page, search])

    return (
        <div>


            <div className='mt-5'>
                <h2 className='text-center mt-5'>book table</h2>
            </div>
            {click && <AddProductPopup
                fields={bookFields}
                initialInput={bookInitialInputs}
                apiEndPoint="http://localhost:8080/add_book" 
                setClick={setClick}/>}
            {update && <UpdatePupup fields={bookFields}
                initialInput={bookInitialInputs}
                getapiEndPoint="http://localhost:8080/get_book"
                putapiEndPoint="http://localhost:8080/edit_book"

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
                            <th>NO</th>
                            <th>Book name</th>
                            <th>Auther name</th>
                            <th>Pages</th>
                            <th>Price</th>
                            <th>View</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books && books.map((b, i) => {
                            return (
                                <tr key={i}>

                                    <td className='w-25'>{(page - 1) * limit + (i + 1)}</td>
                                    <td>{b.name}</td>
                                    <td>{b.author}</td>
                                    <td >{b.pages}</td>
                                    <td>{b.price}</td>

                                    <td><Modals /></td>

                                    {/* <td >
                                        <Link to={`/update_book/${b._id}`}>
                                            <FaEdit size={24} color='green' />
                                        </Link>
                                    </td> */}

                                    <td >

                                        <FaEdit size={24} color='green' onClick={() => handleUpdate(b._id)} />
                                    </td>

                                    <td>
                                        <DeleteProduct id={b._id}
                                            apiEndPoint="http://localhost:8080/delete_book"
                                            redirectPath="/book_table"
                                            onDelete={() => handleDelete(b._id)}
                                        />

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

export default BookTable