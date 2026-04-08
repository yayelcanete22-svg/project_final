module.exports = (sequelize, DataTypes) => {
    const Patient = sequelize.define("Patient", {
        full_name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        gender: {
            type: DataTypes.STRING,
            allowNull: false
        },
        
        birthdate: {
            type: DataTypes.DATE,
            allowNull: false

        },

        contact_number: {
            type: DataTypes.STRING,
            allowNull: false
        },

        address: {
            type: DataTypes.STRING,
            allowNull: false
        },

        registration_date: {
            type: DataTypes.DATE,
            allowNull: false
        }
    })

    Patient.associate = models => {
        Patient.hasMany(models.Appointment)
        Patient.hasMany(models.HealthRecord)
    }

    return Patient
}