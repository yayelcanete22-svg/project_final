import React from "react"
import { Button, Table } from "react-bootstrap"
import { MdEdit, MdDelete } from "react-icons/md"

const HealthRecordTable = ({ data, handleDelete, handleUpdate }) => {

  const formatDate = (date) => {
    const d = new Date(date)
    const day = String(d.getDate()).padStart(2, "0")
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const year = d.getFullYear()

  return `${day}/${month}/${year}`
}
  return (
    <Table striped bordered hover responsive="sm">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>Diagnosis</th>
          <th>Treatment</th>
          <th>Notes</th>
          <th>Patient Name</th>
          <th>Doctor Name</th>
          <th>Record Date</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((healthrecord, key) => (
          <tr key={key}>
            <td>{key + 1}</td>

            <td>{healthrecord.diagnosis}</td>
            <td>{healthrecord.treatment}</td>
            <td>{healthrecord.notes}</td>

            {/* FOREIGN KEYS */}
            <td>{healthrecord.Patient ? healthrecord.Patient.full_name : ""}</td>
            <td>{healthrecord.Doctor ? healthrecord.Doctor.full_name : ""}</td>
            <td>{formatDate(healthrecord.record_date)}</td>

            <td className="text-center">
              <Button variant="warning" size="sm" onClick={() => handleUpdate(healthrecord)}>
                <MdEdit />
              </Button>{" "}
              <Button variant="danger" size="sm" onClick={() => handleDelete(healthrecord.id)}>
                <MdDelete />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export default HealthRecordTable