module.exports = (sequelize, DataTypes) => {
    const Appointment = sequelize.define("Appointment", {
        appointment_date: {
            type: DataTypes.DATE,
            allowNull: false
        },

        appointment_time: {
            type: DataTypes.TIME,
            allowNull: false
        },

        status: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

    Appointment.associate = models => {
        Appointment.belongsTo(models.Patient)
        Appointment.belongsTo(models.Doctor)
    }

    return Appointment
}