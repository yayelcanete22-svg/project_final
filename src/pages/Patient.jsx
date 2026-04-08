import React, { useEffect, useState } from "react"
import { Breadcrumb, Row, Col, Button } from "react-bootstrap"
import PatientTable from "../components/PatientTable"
import PatientModal from "../components/PatientModal"
import "../styles/Pages.css"
import axios from "axios"

const Patient = () => {
  const [show, setShow] = useState(false)
  const [listOfPatient, setListOfPatient] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)

  // modal handlers
  const handleClose = () => {
    setShow(false)
    setSelectedPatient(null)
  }

  const handleShow = () => setShow(true)

  // fetch patients
  const fetchPatients = () => {
    axios.get("http://localhost:3005/api/patient")
      .then(res => setListOfPatient(res.data))
      .catch(err => {
        console.log(err)
        alert("Cannot fetch patients")
      })
  }

  useEffect(() => {
    fetchPatients()
  }, [])

  // add or update patient
  const handleSave = (patientData) => {
    if (selectedPatient) {
      // UPDATE
      axios.put(`http://localhost:3005/api/patient/${selectedPatient.id}`, patientData)
        .then(() => {
          alert("Patient updated successfully")
          fetchPatients()
          handleClose()
        })
        .catch(err => console.log(err))
    } else {
      // ADD
      axios.post("http://localhost:3005/api/patient/new", patientData)
        .then(() => {
          alert("Patient added successfully")
          fetchPatients()
          handleClose()
        })
        .catch(err => console.log(err))
    }
  }

  // edit
  const handleUpdate = (patient) => {
    setSelectedPatient(patient)
    handleShow()
  }

  // delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      axios.delete(`http://localhost:3005/api/patient/${id}`)
        .then(() => {
          alert("Patient deleted successfully")
          fetchPatients()
        })
        .catch(err => console.log(err))
    }
  }

  return (
    <div className="page">

      <Breadcrumb>
        <Breadcrumb.Item active>Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Patient</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-4 text-center">
        <h1 className="title">🧑 List Of Patients</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button className="add-btn" onClick={handleShow}>
              Add Patient
            </Button>
          </div>
        </Col>
      </Row>

      <div className="table">
        <PatientTable
          data={listOfPatient}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      </div>

      <PatientModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        patient={selectedPatient}
      />

    </div>
  )
}

export default Patient