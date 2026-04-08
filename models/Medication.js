module.exports = (sequelize, DataTypes) => {
    const Medication = sequelize.define("Medication", {
        medication_name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        dosage: {
            type: DataTypes.STRING,
            allowNull: false
        },

        frequency: {
            type: DataTypes.STRING,
            allowNull: false
        },

        instructions: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

     Medication.associate = models => {
        Medication.belongsTo(models.HealthRecord)
    };


    return Medication
}