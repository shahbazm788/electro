
import {  Container, Row, Col } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
import './bootstrap.min.css';
import './scss/bootstrap.scss';
import Dropdown from 'react-bootstrap/Dropdown';

import './App.css';


function App() {

  return (
    <>
      <Container fluid className='px-5 d-none border-bottom d-lg-block'>
        <Row className="gx-0 align-items-center">

          <Col lg={4} className="text-center text-lg-start mb-lg-0">
             <div className='d-inline-flex align-items-center' style={{height: "45px"}}>
                    <a href="#" className="text-muted me-2 text-decoration-none"> Help</a><small> / </small>
                    <a href="#" className="text-muted mx-2 text-decoration-none"> Support</a><small> / </small>
                    <a href="#" className="text-muted ms-2 text-decoration-none"> Contact</a>

                </div>
          </Col>
        <Col md={4} className='text-center d-flex align-items-center justify-content-center'>
         <small className="text-dark">Call Us:</small>
                <a href="#" className="text-muted">(+012) 1234 567890</a>
          </Col>
            <Col lg={4} className="text-center text-lg-end">
                <div className='d-inline-flex align-items-center' style={{height: "45px"}}>
                    <Dropdown>
                        <Dropdown.Toggle variant="default"  id="dropdown-basic" className="dropdown-toggle text-muted me-2">
                            USD
                        </Dropdown.Toggle>

                        <Dropdown.Menu className='rounded'>
                            <Dropdown.Item href="#">Dolar</Dropdown.Item>
                            <Dropdown.Item href="#">Euro</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>

                     <Dropdown>
                        <Dropdown.Toggle variant="default"  id="dropdown-basic" className="dropdown-toggle text-muted me-2">
                            USD
                        </Dropdown.Toggle>

                        <Dropdown.Menu className='rounded'>
                            <Dropdown.Item href="#">Dolar</Dropdown.Item>
                            <Dropdown.Item href="#">Euro</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                   
                </div>
            </Col>
        </Row> 
      </Container>  
      

      
         {/* <Container fluid className='px-5 d-none border-top d-lg-block'>
        <Row className="gx-0 align-items-center">
          <Col md={4} lg={3} className="text-center text-lg-start">
           <div className="d-inline-flex align-items-center">
                    <a href="" className="navbar-brand p-0">
                        <h1 className="display-5 text-primary m-0"><i
                                className="fas fa-shopping-bag text-secondary me-2"></i>Electro</h1>
                        
                    </a>
                </div> 
          </Col>
        </Row> 
      </Container> */}
     </>
  )
}

export default App
