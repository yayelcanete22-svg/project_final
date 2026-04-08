import React from "react"
import { Button, Table } from "react-bootstrap"
import { MdEdit, MdDelete } from "react-icons/md"

// Format date to dd/mm/yyyy
const formatDate = (date) => {
  if (!date) return ""

  const d = new Date(date)
  if (isNaN(d)) return ""

  const day = String(d.getDate()).padStart(2, "0")
  const month = String(d.getMonth() + 1).padStart(2, "0")
  const year = d.getFullYear()

  return `${day}/${month}/${year}`
}

const PatientTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <Table striped bordered hover responsive="sm">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>Full Name</th>
          <th>Gender</th>
          <th>Birthdate</th>
          <th>Contact Number</th>
          <th>Address</th>
          <th>Registration Date</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((patient, key) => (
          <tr key={patient.id}>
            <td className="text-center">{key + 1}</td>
            <td>{patient.full_name}</td>
            <td>{patient.gender}</td>
            <td>{formatDate(patient.birthdate)}</td>
            <td>{patient.contact_number}</td>
            <td>{patient.address}</td>
            <td>{formatDate(patient.registration_date)}</td>

            <td className="text-center">
              <Button
                variant="warning"
                size="sm"
                title="Edit"
                onClick={() => handleUpdate(patient)}
              >
                <MdEdit />
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                title="Delete"
                onClick={() => handleDelete(patient.id)}
              >
                <MdDelete />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export default PatientTable