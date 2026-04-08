import React, { useState, useEffect } from "react"
import { Button, Modal, Form } from "react-bootstrap"
import "../styles/Modal.css"

const DoctorModal = ({ show, handleClose, handleSave, doctor }) => {
  const [fullName, setFullName] = useState("")
  const [specialization, setSpecialization] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [email, setEmail] = useState("")

  useEffect(() => {
    if (doctor) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFullName(doctor.full_name)
      setSpecialization(doctor.specialization)
      setContactNumber(doctor.contact_number)
      setEmail(doctor.email)
    } else {
      setFullName("")
      setSpecialization("")
      setContactNumber("")
      setEmail("")
    }
  }, [doctor])

  const onSave = () => {
    // Check required fields
    if (!fullName || !specialization || !contactNumber || !email) {
      alert("Please fill all fields")
      return
    }

    // Strong email validation: must include '@' and a proper domain
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email (e.g., user@example.com)")
      return
    }

    handleSave({ 
      full_name: fullName, 
      specialization, 
      contact_number: contactNumber, 
      email 
    })
  }

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>{doctor ? "Edit Doctor" : "Add New Doctor"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control 
              type="text" 
              value={fullName} 
              onChange={e => setFullName(e.target.value)} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Specialization</Form.Label>
            <Form.Control 
              type="text" 
              value={specialization} 
              onChange={e => setSpecialization(e.target.value)} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contact Number</Form.Label>
            <Form.Control 
              type="text" 
              value={contactNumber} 
              onChange={e => setContactNumber(e.target.value)} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Close</Button>
        <Button className="modal-btn" onClick={onSave}>
          {doctor ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default DoctorModal