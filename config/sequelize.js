const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "chefwallet",   
  "root",           
  "12345678",       
  {
    host: "localhost",
    dialect: "mysql",
    logging: false, 
    define: {
      timestamps: false, 
      freezeTableName: true
    }
  }
);

module.exports = sequelize;
