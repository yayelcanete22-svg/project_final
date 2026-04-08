module.exports = (sequelize, DataTypes) => {
    const HealthRecord = sequelize.define("HealthRecord", {
        diagnosis: {
            type: DataTypes.STRING,
            allowNull: false
        },

        treatment: {
            type: DataTypes.STRING,
            allowNull: false
        },

        notes: {
            type: DataTypes.STRING,
            allowNull: false
        },

        record_date: {
            type: DataTypes.DATE,
            allowNull: false
        }
    })

     HealthRecord.associate = models => {
        HealthRecord.belongsTo(models.Patient)
        HealthRecord.belongsTo(models.Doctor)
        HealthRecord.hasMany(models.Medication)
    };

    return HealthRecord
}