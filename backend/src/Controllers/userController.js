const userService = require('../Services/userServices');

class UserController {
  // Create user
  async createUser(req, res) {
    try {
      const { email, name } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const result = await userService.createUser(email, name);

      if (result.success) {
        return res.status(201).json({
          message: 'User created successfully',
          user: result.data
        });
      } else {
        return res.status(400).json({ error: result.error });
      }
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Get all users
  async getAllUsers(req, res) {
    try {
      const result = await userService.getAllUsers();

      if (result.success) {
        return res.status(200).json(result.data);
      } else {
        return res.status(500).json({ error: result.error });
      }
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Get user by email
  async getUserByEmail(req, res) {
    try {
      const { email } = req.params;
      const result = await userService.getUserByEmail(email);

      if (result.success) {
        return res.status(200).json(result.data);
      } else {
        return res.status(404).json({ error: result.error });
      }
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Update user
  async updateUser(req, res) {
    try {
      const { email } = req.params;
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: 'Name is required' });
      }

      const result = await userService.updateUser(email, name);

      if (result.success) {
        return res.status(200).json({
          message: 'User updated successfully',
          user: result.data
        });
      } else {
        return res.status(404).json({ error: result.error });
      }
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  // Delete user
  async deleteUser(req, res) {
    try {
      const { email } = req.params;
      const result = await userService.deleteUser(email);

      if (result.success) {
        return res.status(200).json({ message: result.message });
      } else {
        return res.status(404).json({ error: result.error });
      }
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UserController();