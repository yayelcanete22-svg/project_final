import React, { useEffect, useState } from "react"
import { Breadcrumb, Row, Col, Button } from "react-bootstrap"
import axios from "axios"
import MedicationTable from "../components/MedicationTable"
import MedicationModal from "../components/MedicationModal"
import "../styles/Pages.css"

const Medication = () => {

  const [show, setShow] = useState(false)
  const [medications, setMedications] = useState([])
  const [selected, setSelected] = useState(null)

  const [healthRecords, setHealthRecords] = useState([])

  const handleClose = () => {
    setShow(false)
    setSelected(null)
  }

  const handleShow = () => setShow(true)

  // Fetch all data
  const fetchAll = () => {
    axios.get("http://localhost:3005/api/medication")
      .then(res => setMedications(res.data))
      .catch(err => console.log(err))

    axios.get("http://localhost:3005/api/healthrecord")
      .then(res => setHealthRecords(res.data))
      .catch(err => console.log(err))
  }

  useEffect(() => {
    fetchAll()
  }, [])

  // Add or Update
  const handleSave = (data) => {
    if (selected) {
      axios.put(`http://localhost:3005/api/medication/${selected.id}`, data)
        .then(() => {
          alert("Medication updated successfully")
          fetchAll()
          handleClose()
        })
        .catch(err => console.log(err))
    } else {
      axios.post("http://localhost:3005/api/medication/new", data)
        .then(() => {
          alert("Medication added successfully")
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
    if (window.confirm("Are you sure you want to delete this medication?")) {
      axios.delete(`http://localhost:3005/api/medication/${id}`)
        .then(() => {
          alert("Medication deleted successfully")
          fetchAll()
        })
        .catch(err => console.log(err))
    }
  }

  return (
    <div className="page">

      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item active>Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Medication</Breadcrumb.Item>
      </Breadcrumb>

      {/* Title */}
      <div className="mb-4 text-center">
        <h1 className="title">💊 List Of Medications</h1>
      </div>

      {/* Add Button */}
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button className="add-btn" onClick={handleShow}>
              Add Medication
            </Button>
          </div>
        </Col>
      </Row>

      {/* Table */}
      <div className="table">
        <MedicationTable
          data={medications}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      </div>

      {/* Modal */}
      <MedicationModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        medication={selected}
        healthRecords={healthRecords}
      />

    </div>
  )
}

export default Medication