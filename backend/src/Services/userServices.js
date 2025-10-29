const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class UserService {
  // Create new user
  async createUser(email, name) {
    try {
      const user = await prisma.user.create({
        data: {
          email,
          name: name || null
        }
      });
      return { success: true, data: user };
    } catch (error) {
      if (error.code === 'P2002') {
        return { success: false, error: 'Email already exists' };
      }
      return { success: false, error: error.message };
    }
  }

  // Get all users
  async getAllUsers() {
    try {
      const users = await prisma.user.findMany({
        orderBy: {
          createdAt: 'desc'
        }
      });
      return { success: true, data: users };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Get user by email
  async getUserByEmail(email) {
    try {
      const user = await prisma.user.findUnique({
        where: { email }
      });
      
      if (!user) {
        return { success: false, error: 'User not found' };
      }
      
      return { success: true, data: user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Update user by email
  async updateUser(email, name) {
    try {
      const user = await prisma.user.update({
        where: { email },
        data: { name }
      });
      return { success: true, data: user };
    } catch (error) {
      if (error.code === 'P2025') {
        return { success: false, error: 'User not found' };
      }
      return { success: false, error: error.message };
    }
  }

  // Delete user by email
  async deleteUser(email) {
    try {
      await prisma.user.delete({
        where: { email }
      });
      return { success: true, message: 'User deleted successfully' };
    } catch (error) {
      if (error.code === 'P2025') {
        return { success: false, error: 'User not found' };
      }
      return { success: false, error: error.message };
    }
  }
}

module.exports = new UserService();