const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Feature = sequelize.define('Feature', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  parkingId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'Parkings', key: 'id' }
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  }
}, {
  tableName: 'Feature',
  paranoid: true,
  timestamps: true
});

module.exports = Feature;