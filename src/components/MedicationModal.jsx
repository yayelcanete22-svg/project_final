import React, { useState, useEffect } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import "../styles/Modal.css"

const MedicationModal = ({
  show,
  handleClose,
  handleSave,
  medication,
  healthRecords
}) => {

  const [name, setName] = useState("")
  const [dosage, setDosage] = useState("")
  const [frequency, setFrequency] = useState("")
  const [instructions, setInstructions] = useState("")
  const [healthRecordId, setHealthRecordId] = useState("")

  useEffect(() => {
    if (medication) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(medication.medication_name)
      setDosage(medication.dosage)
      setFrequency(medication.frequency)
      setInstructions(medication.instructions)
      setHealthRecordId(medication.HealthRecordId)
    } else {
      setName("")
      setDosage("")
      setFrequency("")
      setInstructions("")
      setHealthRecordId("")
    }
  }, [medication])

  const onSave = () => {
    if (!name || !dosage || !frequency || !instructions || !healthRecordId) {
      alert("Please fill all fields")
      return
    }

    handleSave({
      medication_name: name,
      dosage,
      frequency,
      instructions,
      HealthRecordId: healthRecordId
    })
  }

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>
          {medication ? "Edit Medication" : "Add New Medication"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>

          <Form.Group className="mb-3">
            <Form.Label>Medication Name</Form.Label>
            <Form.Control
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Dosage</Form.Label>
            <Form.Control
              value={dosage}
              onChange={e => setDosage(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Frequency</Form.Label>
            <Form.Control
              value={frequency}
              onChange={e => setFrequency(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Instructions</Form.Label>
            <Form.Control
              value={instructions}
              onChange={e => setInstructions(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Health Record</Form.Label>
            <Form.Select
              value={healthRecordId}
              onChange={e => setHealthRecordId(e.target.value)}
            >
              <option value="">Select Health Record</option>
              {healthRecords.map(hr => (
                <option key={hr.id} value={hr.id}>
                  {hr.diagnosis}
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
          {medication ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default MedicationModal