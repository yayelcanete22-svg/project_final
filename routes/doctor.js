const express = require("express")
const router = express.Router()

const { Doctor } = require('../models')

router.post("/new", async (req, res) => {
    try{
        const doctor = req.body
        await Doctor.create(doctor)
        res.status(200).send({Message: "Successfully Created"})
    }catch (error) {
        res.status(500).send({Message: "An error occured adding new Doctor", error})
    }
})

router.get("/", async (req, res) => {
    try{
        const listOfDoctor = await Doctor.findAll()
        res.status(200).json(listOfDoctor)
    } catch (error) {
        res.status(500).send({Message: "An error while retrieving Doctor data.", error})
    }
})

router.put("/:id", async (req, res ) => {
    try{
        const id = req.params.id
        const {full_name, specialization, contact_number, email} = req.body
        const updateDoctor = await Doctor.update(
            {
                full_name: full_name,
                specialization: specialization,
                contact_number: contact_number,
                email: email,
            },
            {where: {id: id}}
        )
        res.status(200).send({Message: "Successfully Updated.", data: updateDoctor})
    }catch (error) {
        res.status(500).send({Message: "An error when updating Doctor record", error})
    }
})

router.delete("/:id", async (req, res) => {
    try{
        const id = req.params.id
        const deleted = await Doctor.destroy({
            where: {id: id}
        })
        res.status(200).send({Message: "Successfully Deleted", deleted})
    }catch (error) {
        res.status(500).send({Message: "An error while deleting Doctor record.", error: error.message})
    }
})

module.exports = router