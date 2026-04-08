import React, { useState, useEffect } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import "../styles/Modal.css"

const HealthRecordModal = ({
  show,
  handleClose,
  handleSave,
  record,
  doctors,
  patients
}) => {

  const [diagnosis, setDiagnosis] = useState("")
  const [treatment, setTreatment] = useState("")
  const [notes, setNotes] = useState("")
  const [doctorId, setDoctorId] = useState("")
  const [patientId, setPatientId] = useState("")
  const [date, setDate] = useState("")

  useEffect(() => {
    if (record) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDiagnosis(record.diagnosis || "")
      setTreatment(record.treatment || "")
      setNotes(record.notes || "")
      setDoctorId(record.DoctorId || "")
      setPatientId(record.PatientId || "")
      setDate(record.record_date || "")
    } else {
      setDiagnosis("")
      setTreatment("")
      setNotes("")
      setDoctorId("")
      setPatientId("")
      setDate("")
    }
  }, [record])

  const onSave = () => {
    if (!diagnosis || !treatment || !doctorId || !patientId || !date) {
      alert("Please fill all required fields")
      return
    }

    handleSave({
      diagnosis,
      treatment,
      notes,
      DoctorId: doctorId,
      PatientId: patientId,
      record_date: date
    })
  }

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {record ? "Edit Health Record" : "Add Health Record"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>

          <Form.Group className="mb-3">
            <Form.Label>Diagnosis</Form.Label>
            <Form.Control
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Treatment</Form.Label>
            <Form.Control
              type="text"
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Doctor</Form.Label>
            <Form.Select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
            >
              <option value="">Select Doctor</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.full_name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Patient</Form.Label>
            <Form.Select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            >
              <option value="">Select Patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.full_name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </Form.Group>

        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button className="modal-btn" onClick={onSave}>
          {record ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default HealthRecordModal