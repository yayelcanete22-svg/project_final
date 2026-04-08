const express = require("express")
const router = express.Router()

const { HealthRecord, Doctor, Patient } = require('../models')

// CREATE
router.post("/new", async (req, res) => {
    try {
        const healthrecord = req.body
        await HealthRecord.create(healthrecord)
        res.status(200).send({ Message: "Successfully Created" })
    } catch (error) {
        res.status(500).send({ Message: "Error adding HealthRecord", error })
    }
})

// READ (FIXED)
router.get("/", async (req, res) => {
    try {
        const list = await HealthRecord.findAll({
            include: [Doctor, Patient]
        })
        res.status(200).json(list)
    } catch (error) {
        res.status(500).send({ Message: "Error retrieving Health Records", error })
    }
})

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id
        await HealthRecord.update(req.body, { where: { id } })

        res.status(200).send({ Message: "Successfully Updated" })
    } catch (error) {
        res.status(500).send({ Message: "Error updating Health Record", error })
    }
})

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id
        await HealthRecord.destroy({ where: { id } })

        res.status(200).send({ Message: "Successfully Deleted" })
    } catch (error) {
        res.status(500).send({ Message: "Error deleting Health Record", error })
    }
})

module.exports = router