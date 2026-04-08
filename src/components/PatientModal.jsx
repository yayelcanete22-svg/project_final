import React, { useState, useEffect } from "react"
import { Button, Modal, Form } from "react-bootstrap"
import "../styles/Modal.css"

const PatientModal = ({ show, handleClose, handleSave, patient }) => {
  const [fullName, setFullName] = useState("")
  const [gender, setGender] = useState("Male")
  const [birthdate, setBirthdate] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [address, setAddress] = useState("")
  const [registrationDate, setRegistrationDate] = useState("")

  useEffect(() => {
    if (patient) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFullName(patient.full_name || "")
      setGender(patient.gender || "Male")
      setBirthdate(patient.birthdate ? patient.birthdate.split("T")[0] : "")
      setContactNumber(patient.contact_number || "")
      setAddress(patient.address || "")
      setRegistrationDate(
        patient.registration_date
          ? patient.registration_date.split("T")[0]
          : ""
      )
    } else {
      setFullName("")
      setGender("Male")
      setBirthdate("")
      setContactNumber("")
      setAddress("")
      setRegistrationDate("")
    }
  }, [patient])

  const onSave = () => {
    // Required validation
    if (!fullName || !birthdate || !contactNumber || !address || !registrationDate) {
      alert("Please fill all fields")
      return
    }

    handleSave({
      full_name: fullName,
      gender,
      birthdate,
      contact_number: contactNumber,
      address,
      registration_date: registrationDate
    })
  }

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {patient ? "Edit Patient" : "Add Patient"}
        </Modal.Title>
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
            <Form.Label>Gender</Form.Label>
            <Form.Select
              value={gender}
              onChange={e => setGender(e.target.value)}
            >
              <option>Male</option>
              <option>Female</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Birthdate</Form.Label>
            <Form.Control
              type="date"
              value={birthdate}
              onChange={e => setBirthdate(e.target.value)}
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
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Registration Date</Form.Label>
            <Form.Control
              type="date"
              value={registrationDate}
              onChange={e => setRegistrationDate(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>

        <Button className="modal-btn" onClick={onSave}>
          {patient ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default PatientModal