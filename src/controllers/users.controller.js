const usersModel = require("../models/users.model");
const bcrypt = require("bcrypt");

const getUsers = async (req, res) => {
  try {
    const users = await usersModel.getUsers();
    res.json(users);
  }
  catch (error) {
    console.error(error);
    res.status(500).json({message: error.message});
  }
};

const getUserById = async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await usersModel.getUserById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
const isEmail = (input) => emailRegex.test(input);

const validateData = ({ fullName, userName, email, password }) => {
  if (!fullName || !userName || !email || !password)
    return 'Please fill all the fields';
  if (!isEmail(email)) return 'Invalid email address';
  if (password.length < 8) return 'Password must be at least 8 characters';
  return null;
};

const createUser = async (req, res) => {
  const err = validateData(req.body);
  if (err) return res.status(400).json({ message: err });

  try {
    const hashed = await bcrypt.hash(req.body.password, 12);
    const user = { ...req.body, password: hashed };
    const id = await usersModel.createUser(user);
    res.status(201).json({ id });
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ message: 'Email or username already exists' });
    res.status(500).json({ message: 'Internal server error' });
  }
};

const updateUser = async (req, res) => {
  const userId = req.params.id;
  const err = validateData(req.body);
  if (err) return res.status(400).json({ message: err });
  try {
    const hashed = await bcrypt.hash(req.body.password, 12);
    const user = { ...req.body, password: hashed };
    const result = await usersModel.updateUser(userId, user);
    if (result === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User updated successfully' });
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY')
      return res.status(409).json({ message: 'Email or username already exists' });
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const result = await usersModel.deleteUser(userId);
    if (result === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(204).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
