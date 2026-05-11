const router = require('express').Router();

const User = require('../models/User');

router.route('/add').post(async (req, res) => {
  try {
    const { name, email } = req.body;

    const newUser = new User({
      name,
      email,
    });

    const savedUser = await newUser.save();

    res.json(savedUser);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

router.route('/').get(async (req, res) => {
  try {
    const users = await User.find();

    res.json(users);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

module.exports = router;