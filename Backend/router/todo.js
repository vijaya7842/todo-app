const express = require('express');
const Todo = require('../model/todoschema');
const fetchuser = require('../middleware/verifyjwt');
const router = express.Router();

// Add task
router.post('/addtask', fetchuser, async (req, res) => {
    const { title, category } = req.body;
    if (!title || !category) {
        return res.status(400).json({ success: false, msg: 'Title and category required' });
    }
    try {
        const newTodo = new Todo({
            title,
            category,
            user_id: req.user.id
        });
        const savedTodo = await newTodo.save();
        return res.status(201).json({ success: true, msg: 'Task added successfully', data: savedTodo });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, msg: 'Internal server error', err });
    }
});

// Fetch tasks for logged-in user
router.get('/gettask', fetchuser, async (req, res) => {
    try {
        const todos = await Todo.find({ user_id: req.user.id });
        if (todos.length === 0) {
            return res.status(200).json({ success: true, msg: 'No tasks found', data: [] });
        }
        return res.status(200).json({ success: true, msg: 'Tasks fetched successfully', data: todos });
    } catch (err) {
        return res.status(500).json({ success: false, msg: 'Server error', err });
    }
});

// Update task
router.put('/updatetask/:id', fetchuser, async (req, res) => {
    try {
        const { title, category, status } = req.body;
        const updatetask = {};
        if (title) updatetask.title = title;
        if (category) updatetask.category = category;
        if (typeof status === 'boolean') updatetask.status = status;

        let task = await Todo.findById(req.params.id);
        if (!task) return res.status(404).json({ success: false, msg: 'Task not found' });
        if (task.user_id.toString() !== req.user.id) return res.status(401).json({ success: false, msg: 'Not authorized' });

        task = await Todo.findByIdAndUpdate(req.params.id, { $set: updatetask }, { new: true });
        return res.status(200).json({ success: true, msg: 'Task updated successfully', task });
    } catch (err) {
        return res.status(500).json({ success: false, msg: 'Internal server error', err });
    }
});

// Delete task
router.delete('/deletetask/:id', fetchuser, async (req, res) => {
    try {
        const task = await Todo.findById(req.params.id);
        if (!task) return res.status(404).json({ success: false, msg: 'Task not found' });
        if (task.user_id.toString() !== req.user.id) return res.status(401).json({ success: false, msg: 'Not authorized' });

        await Todo.findByIdAndDelete(req.params.id);
        return res.status(200).json({ success: true, msg: 'Task deleted successfully' });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, msg: 'Internal server error', err });
    }
});

module.exports = router;
