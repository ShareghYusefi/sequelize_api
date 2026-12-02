const { Sequelize } = require("sequelize");
const path = require("path");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "task_manager.sqlite"),
  logging: console.log,
});

module.exports = sequelize;
