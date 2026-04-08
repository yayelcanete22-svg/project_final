import React from "react"
import { Button, Table } from "react-bootstrap"
import { MdEdit, MdDelete } from "react-icons/md"

const MedicationTable = ({ data, handleDelete, handleUpdate }) => {

  return (
    <Table striped bordered hover responsive="sm">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>Medication Name</th>
          <th>Dosage</th>
          <th>Frequency</th>
          <th>Instructions</th>
          <th>Health Record</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((medication, key) => (
          <tr key={key}>
            <td>{key + 1}</td>
            <td>{medication.medication_name}</td>
            <td>{medication.dosage}</td>
            <td>{medication.frequency}</td>
            <td>{medication.instructions}</td>
            <td>
              {medication.HealthRecord
                ? medication.HealthRecord.diagnosis
                : medication.HealthRecordId}
            </td>

            <td className="text-center">
              <Button
                variant="warning"
                size="sm"
                onClick={() => handleUpdate(medication)}
              >
                <MdEdit />
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(medication.id)}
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

export default MedicationTable