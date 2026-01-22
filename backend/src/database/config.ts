import {Sequelize} from 'sequelize';

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.NODE_ENV === 'test' ? ':memory:' : (process.env.DATABASE_PATH || '../../database.sqlite3'),
});

export default sequelize;
