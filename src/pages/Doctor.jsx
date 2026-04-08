import React, { useEffect, useState } from "react"
import { Breadcrumb, Row, Col, Button } from "react-bootstrap"
import DoctorTable from "../components/DoctorTable"
import DoctorModal from "../components/DoctorModal"
import "../styles/Pages.css"
import axios from "axios"

const Doctor = () => {
  const [show, setShow] = useState(false)
  const [listDoctor, setListDoctor] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState(null) // For edit

  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)

  // Fetch doctors
  const fetchDoctors = () => {
    axios.get("http://localhost:3005/api/doctor")
      .then(res => setListDoctor(res.data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  // Add or Update doctor
  const handleSave = (doctorData) => {
    if (selectedDoctor) {
      axios.put(`http://localhost:3005/api/doctor/${selectedDoctor.id}`, doctorData)
        .then(() => {
          alert("Doctor updated successfully")
          fetchDoctors()
          handleClose()
          setSelectedDoctor(null)
        })
        .catch(err => console.log(err))
    } else {
      axios.post("http://localhost:3005/api/doctor/new", doctorData)
        .then(() => {
          alert("Doctor added successfully")
          fetchDoctors()
          handleClose()
        })
        .catch(err => console.log(err))
    }
  }

  // Edit
  const handleUpdate = (doctor) => {
    setSelectedDoctor(doctor)
    handleShow()
  }

  // Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      axios.delete(`http://localhost:3005/api/doctor/${id}`)
        .then(() => {
          alert("Doctor deleted successfully")
          fetchDoctors()
        })
        .catch(err => console.log(err))
    }
  }

  return (
    <div className="page">
      <Breadcrumb>
        <Breadcrumb.Item active>Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Doctor</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4 text-center">
        <h1 className="title">👨‍⚕️ List Of Doctors</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button className="add-btn" onClick={handleShow}>
              Add Doctor
            </Button>
          </div>
        </Col>
      </Row>

      <div className="table">
        <DoctorTable 
          data={listDoctor} 
          handleDelete={handleDelete} 
          handleUpdate={handleUpdate} 
        />
      </div>

      <DoctorModal 
        show={show} 
        handleClose={handleClose} 
        handleSave={handleSave} 
        doctor={selectedDoctor} 
      />
    </div>
  )
}

export default Doctor