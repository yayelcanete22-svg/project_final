const express = require("express")
const router = express.Router()

const { Medication, HealthRecord } = require("../models")

// CREATE
router.post("/new", async (req, res) => {
  try {
    await Medication.create(req.body)
    res.status(200).send({ message: "Created" })
  } catch (error) {
    res.status(500).send({ message: "Error creating", error })
  }
})

// GET ALL (with FK)
router.get("/", async (req, res) => {
  try {
    const data = await Medication.findAll({
      include: [HealthRecord]
    })
    res.json(data)
  } catch (error) {
    res.status(500).send(error)
  }
})

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    await Medication.update(req.body, {
      where: { id: req.params.id }
    })
    res.send({ message: "Updated" })
  } catch (error) {
    res.status(500).send(error)
  }
})

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Medication.destroy({
      where: { id: req.params.id }
    })
    res.send({ message: "Deleted" })
  } catch (error) {
    res.status(500).send(error)
  }
})

module.exports = router