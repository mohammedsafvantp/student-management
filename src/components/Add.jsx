import React, { useState } from 'react'
import { Button, Modal } from 'react-bootstrap'
import { addCustomerAPI } from '../services/allAPI';
import { toast } from 'react-toastify';


function Add() {
      const [customerDetails,setCustomerDetails]=useState({name:"",email:"",stype:"",status:""})
      console.log(customerDetails);
         const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);
    
       
    
    
      const handleUpload=async()=>{
        const {name,email,stype,status}=customerDetails
        if( name&& email&& stype&& status){
    
    
      try
      {
        const resultr=await addCustomerAPI(customerDetails)
        console.log(resultr);
        if(resultr.status>=200 && resultr.status<300){
          toast.success(`${resultr.data.name} added to your collection`)
          handleClose()
          setCustomerDetails({name: "" , classname: "", admno:"", rollno: "" })
          
        }
        
      }
      catch(err){
        console.log(err);
        
      }
    
        }
        else{
            toast.warning("fill the field completely")
        }
       
      }
    
      
  return (
    <>
    <div className='d-flex justify-content-center align-items-center'>
        <Button onClick={handleShow}>Add Customer</Button>
    </div>

    

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Customer Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
              <div >
          
           <div className='mb-3 me-2'> 
            <input onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}  type="text"  className='form-control' placeholder='customer name' />
            </div>
           <div className='mb-3 me-2'> 
            <input onChange={(e) => setCustomerDetails({ ...customerDetails, email: e.target.value })} type="text" className='form-control' placeholder='email'/>
            </div>
             <div className='mb-3 me-2'> 
            <input  onChange={(e) => setCustomerDetails({ ...customerDetails, stype: e.target.value })}  type="text"  className='form-control' placeholder='service type' />
            </div>  
            <div className='mb-3 me-2'> 
            <input  onChange={(e) => setCustomerDetails({ ...customerDetails, status: e.target.value })}  type="text"  className='form-control' placeholder='status' />
            </div> 
         
       </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpload}>
            Add Customer
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Add