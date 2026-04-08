import React from "react"
import { Button, Table } from "react-bootstrap"
import { MdEdit, MdDelete } from "react-icons/md"

const DoctorTable = ({ data, handleDelete, handleUpdate }) => {
  return (
    <Table striped bordered hover responsive="sm">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>Full Name</th>
          <th>Specialization</th>
          <th>Contact Number</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((doctor, key) => (
          <tr key={key}>
            <td className="text-center">{key + 1}</td>
            <td>{doctor.full_name}</td>
            <td>{doctor.specialization}</td>
            <td>{doctor.contact_number}</td>
            <td>{doctor.email}</td>
            <td className="text-center">
              <Button 
                variant="warning" 
                size="sm" 
                title="Edit"
                onClick={() => handleUpdate(doctor)}
              >
                <MdEdit/>
              </Button>{" "}
              <Button 
                variant="danger" 
                size="sm" 
                title="Delete"
                onClick={() => handleDelete(doctor.id)}
              >
                <MdDelete/>
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}

export default DoctorTable