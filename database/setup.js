const { Sequelize } = require('sequelize');
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.DATABASE_NAME
});

module.exports = sequelize;

const { DataTypes } = require('sequelize');
const sequelize = require('./setup');

const Track = sequelize.define('Track', {
  trackId: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  songTitle: { type: DataTypes.STRING, allowNull: false },
  artistName: { type: DataTypes.STRING, allowNull: false },
  albumName: { type: DataTypes.STRING, allowNull: false },
  genre: { type: DataTypes.STRING, allowNull: false },
  duration: { type: DataTypes.INTEGER },
  releaseYear: { type: DataTypes.INTEGER }
});

module.exports = Track;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true }); // force: true drops tables first
    console.log('Database & tables created!');
    await sequelize.close();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
})();
