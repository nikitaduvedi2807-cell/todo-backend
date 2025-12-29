import { Todo } from "../models/todo.js";

// ✅ Create Todo
export const createTodo = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user._id;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Task name is required" });
    }

    const existing = await Todo.findOne({
      name: name.trim(),
      user: userId
    });

    if (existing) {
      return res.status(400).json({ message: "Todo already exists" });
    }

    const todo = await Todo.create({
      name: name.trim(),
      user: userId,
      completed: false
    });

    res.status(201).json(todo);

  } catch (error) {
    console.error("CreateTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get all Todos
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (error) {
    console.error("GetTodos error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Delete Todo
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found or unauthorized" });
    }

    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("DeleteTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Update Todo
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const todo = await Todo.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updates,
      { new: true }
    );

    if (!todo) return res.status(404).json({ message: "Todo not found" });

    res.status(200).json(todo);
  } catch (error) {
    console.error("UpdateTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Delete All Todos
export const deleteAllTodos = async (req, res) => {
  try {
    await Todo.deleteMany({ user: req.user._id });
    res.status(200).json({ message: "All todos deleted successfully" });
  } catch (error) {
    console.error("DeleteAllTodos error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Toggle Todo completion
export const toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOne({ _id: id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    todo.completed = !todo.completed;
    await todo.save();

    res.status(200).json(todo);
  } catch (error) {
    console.error("ToggleTodo error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
