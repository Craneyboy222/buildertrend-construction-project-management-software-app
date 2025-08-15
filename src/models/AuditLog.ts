import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../database';

class AuditLog extends Model {
  public id!: number;
  public entity!: string;
  public entityId!: number;
  public action!: string;
  public timestamp!: Date;
  public userId!: number;
}

AuditLog.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  entity: {
    type: DataTypes.STRING,
    allowNull: false
  },
  entityId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  sequelize,
  tableName: 'audit_logs'
});

export default AuditLog;