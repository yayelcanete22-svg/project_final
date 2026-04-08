const express = require("express")
const app = express()
const PORT = 3005
const db = require("./models")
const patientRouter = require("./routes/patient")
const doctorRouter = require("./routes/doctor")
const appointmentRouter = require("./routes/appointment")
const healtRecordRouter = require("./routes/healthrecord")
const medicationRouter = require("./routes/medication")
const cors = require("cors")

app.use(express.json())
app.use(cors())

app.use("/api/patient", patientRouter)
app.use("/api/doctor", doctorRouter)
app.use("/api/appointment", appointmentRouter)
app.use("/api/healthrecord", healtRecordRouter)
app.use("/api/medication", medicationRouter)

db.sequelize.sync().then(() => {
    app.listen(PORT,
    () => console.log(`Server Running at http://localhost:${PORT}`))
})