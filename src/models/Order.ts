import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../database';
import User from './User';
import Product from './Product';

class Order extends Model {
  public id!: number;
  public userId!: number;
  public productId!: number;
  public quantity!: number;
  public total!: number;
}

Order.init({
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
  productId: {
    type: DataTypes.INTEGER,
    references: {
      model: Product,
      key: 'id'
    },
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  total: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  sequelize,
  tableName: 'orders'
});

export default Order;