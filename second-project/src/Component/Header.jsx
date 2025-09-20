import React, { useState } from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Header = () => {
    let [expand, setExpand] = useState(false)
    const handleCloseNavBar = (e) => {
        setExpand(false)
    }
    return (
        <Navbar expand="lg" className="bg-body-tertiary p-4" expanded={expand} onToggle={setExpand}>
            <Container>
                <Navbar.Brand className='me-5'>MyShope</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto text-light">
                        <Nav.Link onClick={handleCloseNavBar} >Home</Nav.Link>
                        <Nav.Link onClick={handleCloseNavBar} as={Link} to="/product_table" >Product table</Nav.Link>
                        <Nav.Link onClick={handleCloseNavBar} as={Link} to="/users_table" >User table</Nav.Link>
                        <Nav.Link onClick={handleCloseNavBar} as={Link} to="/book_table" >Book table</Nav.Link>





                    </Nav>
                    <Nav className="ms-auto">
                        <Nav.Link onClick={handleCloseNavBar} as={Link} to="/login">Login</Nav.Link>
                        <Nav.Link onClick={handleCloseNavBar} as={Link} to="/signup">Register</Nav.Link>

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default Header