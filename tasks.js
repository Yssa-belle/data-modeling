const router = require('express').Router();

const Task = require('../models/Task');

router.route('/add').post(async (req, res) => {
  try {
    const { title, description, userId } = req.body;

    const newTask = new Task({
      title,
      description,
      userId,
    });

    const savedTask = await newTask.save();

    res.json(savedTask);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

router.route('/').get(async (req, res) => {
  try {
    const tasks = await Task.find().populate('userId');

    res.json(tasks);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

module.exports = router;