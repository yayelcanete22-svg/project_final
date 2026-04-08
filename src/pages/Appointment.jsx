import React, { useEffect, useState } from "react"
import { Breadcrumb, Row, Col, Button } from "react-bootstrap"
import axios from "axios"
import AppointmentTable from "../components/AppointmentTable"
import AppointmentModal from "../components/AppointmentModal"
import "../styles/Pages.css"

const Appointment = () => {

  const [show, setShow] = useState(false)
  const [appointments, setAppointments] = useState([])
  const [selected, setSelected] = useState(null)

  const [doctors, setDoctors] = useState([])
  const [patients, setPatients] = useState([])

  const handleClose = () => {
    setShow(false)
    setSelected(null)
  }

  const handleShow = () => setShow(true)

  // Fetch all data
  const fetchAll = () => {
    axios.get("http://localhost:3005/api/appointment")
      .then(res => setAppointments(res.data))
      .catch(err => console.log(err))

    axios.get("http://localhost:3005/api/doctor")
      .then(res => setDoctors(res.data))
      .catch(err => console.log(err))

    axios.get("http://localhost:3005/api/patient")
      .then(res => setPatients(res.data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    fetchAll()
  }, [])

  // Add or Update
  const handleSave = (data) => {
    if (selected) {
      axios.put(`http://localhost:3005/api/appointment/${selected.id}`, data)
        .then(() => {
          alert("Appointment updated successfully")
          fetchAll()
          handleClose()
        })
        .catch(err => console.log(err))
    } else {
      axios.post("http://localhost:3005/api/appointment/new", data)
        .then(() => {
          alert("Appointment added successfully")
          fetchAll()
          handleClose()
        })
        .catch(err => console.log(err))
    }
  }

  // Edit
  const handleUpdate = (item) => {
    setSelected(item)
    handleShow()
  }

  // Delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      axios.delete(`http://localhost:3005/api/appointment/${id}`)
        .then(() => {
          alert("Appointment deleted successfully")
          fetchAll()
        })
        .catch(err => console.log(err))
    }
  }

  return (
    <div className="page">

      {/* Breadcrumb (same style as Doctor.jsx) */}
      <Breadcrumb>
        <Breadcrumb.Item active>Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Appointment</Breadcrumb.Item>
      </Breadcrumb>

      {/* Title */}
      <div className="mb-4 text-center">
        <h1 className="title">📅 List Of Appointments</h1>
      </div>

      {/* Add Button */}
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button className="add-btn" onClick={handleShow}>
              Add Appointment
            </Button>
          </div>
        </Col>
      </Row>

      {/* Table */}
      <div className="table">
        <AppointmentTable
          data={appointments}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      </div>

      {/* Modal */}
      <AppointmentModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        appointment={selected}
        doctors={doctors}
        patients={patients}
      />

    </div>
  )
}

export default Appointment