const express = require("express")
const router = express.Router()

const { Patient } = require('../models')

router.post("/new", async (req, res) => {
    try{
        const patient = req.body
        await Patient.create(patient)
        res.status(200).send({Message: "Successfully Created"})
    }catch (error) {
        res.status(500).send({Message: "An error occured adding new Patien", error})
    }
})

router.get("/", async (req, res) => {
    try{
        const listOfPatient = await Patient.findAll()
        res.status(200).json(listOfPatient)
    } catch (error) {
        res.status(500).send({Message: "An error while retrieving Patient data.", error})
    }
})

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id

    const {
      full_name,
      gender,
      birthdate,
      contact_number, // ✅ ADDED
      address,
      registration_date
    } = req.body

    const updatePatient = await Patient.update(
      {
        full_name,
        gender,
        birthdate,
        contact_number,
        address,
        registration_date
      },
      { where: { id: id } }
    )

    res.status(200).send({
      Message: "Successfully Updated.",
      data: updatePatient
    })

  } catch (error) {
    res.status(500).send({
      Message: "An error when updating patient record",
      error: error.message
    })
  }
})

router.delete("/:id", async (req, res) => {
    try{
        const id = req.params.id
        const deleted = await Patient.destroy({
            where: {id: id}
        })
        res.status(200).send({Message: "Successfully Deleted", deleted})
    }catch (error) {
        res.status(500).send({Message: "An error while deleting Patient record.", error: error.message})
    }
})

module.exports = router