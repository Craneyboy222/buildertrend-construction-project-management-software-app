import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(DB_CONNECTION_STRING, {
  dialect: 'postgres',
  logging: process.env.NODE_ENV !== 'production'
});

export default sequelize;