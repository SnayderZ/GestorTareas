export const buildAuthController = ({ registerUser, loginUser }) => ({
  register: async (req, res, next) => {
    try {
      const result = await registerUser(req.body);
      return res.status(201).json(result);
    } catch (err) {
      return next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const result = await loginUser(req.body);
      return res.status(200).json(result);
    } catch (err) {
      return next(err);
    }
  }
});
