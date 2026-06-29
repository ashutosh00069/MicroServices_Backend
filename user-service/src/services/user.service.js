const userRepository = require("../repositories/user.repository");

const createUser = async (userData) => {
  return await userRepository.createUser(userData);
};

const getUsers = async () => {
  return await userRepository.getUsers();
};

module.exports = {
  createUser,
  getUsers,
};
