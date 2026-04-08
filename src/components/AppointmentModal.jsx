import React, { useState, useEffect } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import "../styles/Modal.css"

const AppointmentModal = ({ show, handleClose, handleSave, appointment, doctors, patients }) => {

  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [status, setStatus] = useState("")
  const [doctorId, setDoctorId] = useState("")
  const [patientId, setPatientId] = useState("")

  useEffect(() => {
    if (appointment) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDate(appointment.appointment_date)
      setTime(appointment.appointment_time)
      setStatus(appointment.status)
      setDoctorId(appointment.DoctorId)
      setPatientId(appointment.PatientId)
    } else {
      setDate("")
      setTime("")
      setStatus("")
      setDoctorId("")
      setPatientId("")
    }
  }, [appointment])

  const onSave = () => {
    if (!date || !time || !status || !doctorId || !patientId) {
      alert("Please fill all fields")
      return
    }

    handleSave({
      appointment_date: date,
      appointment_time: time,
      status,
      DoctorId: doctorId,
      PatientId: patientId
    })
  }

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {appointment ? "Edit Appointment" : "Add New Appointment"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control 
              type="date" 
              value={date} 
              onChange={e => setDate(e.target.value)} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Time</Form.Label>
            <Form.Control 
              type="time" 
              value={time} 
              onChange={e => setTime(e.target.value)} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Control 
              type="text" 
              value={status} 
              onChange={e => setStatus(e.target.value)} 
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Doctor</Form.Label>
            <Form.Select value={doctorId} onChange={e => setDoctorId(e.target.value)}>
              <option value="">Select Doctor</option>
              {doctors.map(doc => (
                <option key={doc.id} value={doc.id}>
                  {doc.full_name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Patient</Form.Label>
            <Form.Select value={patientId} onChange={e => setPatientId(e.target.value)}>
              <option value="">Select Patient</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>
                  {p.full_name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button className="modal-btn" onClick={onSave}>
          {appointment ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default AppointmentModal