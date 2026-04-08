module.exports = (sequelize, DataTypes) => {
    const Doctor = sequelize.define("Doctor", {
        full_name: {
            type: DataTypes.STRING,
            allowNull: false

        },

        specialization: {
            type: DataTypes.STRING,
            allowNull: false
        },

        contact_number: {
            type: DataTypes.STRING,
            allowNull: false
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false
        },

    })

    Doctor.associate = models => {
        Doctor.hasMany(models.Appointment)
        Doctor.hasMany(models.HealthRecord)
    };

    return Doctor
}