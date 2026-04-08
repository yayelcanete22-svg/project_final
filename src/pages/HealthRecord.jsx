import React, { useEffect, useState } from "react"
import { Breadcrumb, Row, Col, Button } from "react-bootstrap"
import axios from "axios"
import HealthRecordTable from "../components/HealthRecordTable"
import HealthRecordModal from "../components/HealthRecordModal"
import "../styles/Pages.css"

const HealthRecord = () => {

  const [show, setShow] = useState(false)
  const [records, setRecords] = useState([])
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
    axios.get("http://localhost:3005/api/healthrecord")
      .then(res => setRecords(res.data))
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
      axios.put(`http://localhost:3005/api/healthrecord/${selected.id}`, data)
        .then(() => {
          alert("Health record updated successfully")
          fetchAll()
          handleClose()
        })
        .catch(err => console.log(err))
    } else {
      axios.post("http://localhost:3005/api/healthrecord/new", data)
        .then(() => {
          alert("Health record added successfully")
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
    if (window.confirm("Are you sure you want to delete this record?")) {
      axios.delete(`http://localhost:3005/api/healthrecord/${id}`)
        .then(() => {
          alert("Health record deleted successfully")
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
        <Breadcrumb.Item active>Health Record</Breadcrumb.Item>
      </Breadcrumb>

      {/* Title */}
      <div className="mb-4 text-center">
        <h1 className="title">📋 List Of Health Records</h1>
      </div>

      {/* Add Button */}
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button className="add-btn" onClick={handleShow}>
              Add Health Record
            </Button>
          </div>
        </Col>
      </Row>

      {/* Table */}
      <div className="table">
        <HealthRecordTable
          data={records}
          handleDelete={handleDelete}
          handleUpdate={handleUpdate}
        />
      </div>

      {/* Modal */}
      <HealthRecordModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        record={selected}
        doctors={doctors}
        patients={patients}
      />

    </div>
  )
}

export default HealthRecord