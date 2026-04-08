import React from "react"
import { Button, Table } from "react-bootstrap"
import { MdEdit, MdDelete } from "react-icons/md"

const AppointmentTable = ({ data, handleDelete, handleUpdate }) => {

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
          <th>Appointment Date</th>
          <th>Appointment Time</th>
          <th>Status</th>
          <th>Patient Name</th>
          <th>Doctor Name</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((appointment, key) => (
          <tr key={key}>
            <td>{key + 1}</td>
            <td>{formatDate(appointment.appointment_date)}</td>
            <td>{appointment.appointment_time}</td>
            <td>{appointment.status}</td>

            {/* FOREIGN KEY DISPLAY */}
            <td>{appointment.Patient ? appointment.Patient.full_name : ""}</td>
            <td>{appointment.Doctor ? appointment.Doctor.full_name : ""}</td>

            <td className="text-center">
              <Button
                variant="warning"
                size="sm"
                onClick={() => handleUpdate(appointment)}
              >
                <MdEdit />
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(appointment.id)}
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

export default AppointmentTable