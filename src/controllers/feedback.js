import { Feedback } from "../models/feedback.js";



export const addfeedback = async (req, res) => {
  console.log(req.body,"bodyyyy")
  console.log(req.user,"user from token")
  console.log("feedback hit")
  try {
   // const { name, email, rating, message } = req.body;
    const {rating,message}=req.body

   // if (!name || !email || !message || rating === undefined) {
   if(!message||rating===undefined){
      return res.status(400).json({ message: "All fields are required" });
    }

    const rate = Number(rating);

    if (rate < 1 || rate > 5) {
      return res.status(400).json({ message: "Rating must be between 1 to 5" });
    }
    const existing = await Feedback.findOne({ user:req.user._id })

    if (existing) {
      return res.status(400).json({ message: "email already exists" })
    }



    const feedback = await Feedback.create({
      user:req.user._id,
      name:req.user.name,
      email:req.user.email,
      rating: rate,
      message,
    });

    res.status(201).json({
      message: "Feedback added successfully",
      feedback,
    });

  }  catch (error) {
  if (error.code === 11000) {
    return res.status(400).json({ message: "You have already submitted feedback" });
  }
  res.status(500).json({ message: "Server error", error: error.message });
}


}


export const getFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getfeedbackbyid = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findById(id);

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
