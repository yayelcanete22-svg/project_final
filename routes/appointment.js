const express = require("express")
const router = express.Router()

const { Appointment, Doctor, Patient } = require('../models')

// CREATE
router.post("/new", async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body)
    res.status(200).send(appointment)
  } catch (error) {
    res.status(500).send({ message: "Error creating appointment", error })
  }
})

// GET ALL (FIXED)
router.get("/", async (req, res) => {
  try {
    const list = await Appointment.findAll({
      include: [Patient, Doctor]
    })
    res.status(200).json(list)
  } catch (error) {
    res.status(500).send({ message: "Error fetching appointments", error })
  }
})

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    await Appointment.update(req.body, {
      where: { id: req.params.id }
    })
    res.status(200).send({ message: "Updated" })
  } catch (error) {
    res.status(500).send({ message: "Update error", error })
  }
})

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Appointment.destroy({
      where: { id: req.params.id }
    })
    res.status(200).send({ message: "Deleted" })
  } catch (error) {
    res.status(500).send({ message: "Delete error", error })
  }
})

module.exports = router