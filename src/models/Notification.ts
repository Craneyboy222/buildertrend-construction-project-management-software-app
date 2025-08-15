import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../database';
import User from './User';

class Notification extends Model {
  public id!: number;
  public userId!: number;
  public type!: string;
  public message!: string;
  public read!: boolean;
}

Notification.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id'
    },
    allowNull: false
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  read: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  sequelize,
  tableName: 'notifications'
});

export default Notification;