const prisma = require("../db/prisma");

// CREATE
const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await prisma.user.create({
      data: { name, email },
    });

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ ALL
const getUsers = async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};

// READ ONE
const getUserById = async (req, res) => {
  const { id } = req.params;

  const user = await prisma.user.findUnique({
    where: { id: Number(id) },
  });

  res.json(user);
};

// UPDATE
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const user = await prisma.user.update({
    where: { id: Number(id) },
    data: { name, email },
  });

  res.json(user);
};

// DELETE
const deleteUser = async (req, res) => {
  const { id } = req.params;

  await prisma.user.delete({
    where: { id: Number(id) },
  });

  res.json({ message: "User deleted" });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
