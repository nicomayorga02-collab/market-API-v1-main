import sequelize from '../config/database.js';
import initRoleModel from './role.model.js';
import initUserModel from './user.model.js';

export { testConnection } from '../config/database.js';
export const Role = initRoleModel(sequelize);
export const User = initUserModel(sequelize);

User.belongsTo(Role, { foreignKey: 'roleid', as: 'legacyRole' });
Role.hasMany(User, { foreignKey: 'roleid', as: 'legacyUsers' });

export default sequelize;
