import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from './database';

const seeder = new Umzug({
  migrations: { glob: 'src/seeders/*.js' },
  storage: new SequelizeStorage({ sequelize }),
  context: sequelize.getQueryInterface(),
  logger: console
});

export default seeder;