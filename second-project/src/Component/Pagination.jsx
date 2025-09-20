import React from 'react'

const Pagination = ({ totalPage, page, setPage }) => {
    let pages = []
    for (let i = 1; i <= totalPage; i++) {
        console.log(i);
        pages.push(i)

    }
    console.log(page);


    const handlePage = (p) => {
        console.log(p);
        setPage(p)

    }

    let paGe = pages.map((p, i) => {
        return (
            <>
                <button style={{ marginLeft: "5px", border: "1px solid black" }}
                    className={page === p ? "bg-dark text-light" : "bg-light text-dark"}
                    onClick={() => handlePage(p)}>
                    {p}
                </button>
            </>
        )
    })



    return (
        <div className='text-center'>

            {paGe}

        </div>
    )
}

export default Pagination












