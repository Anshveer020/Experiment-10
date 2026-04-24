import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  topic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic',
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  options: {
    type: [String],
    required: true,
  },
  correctAnswerIndex: {
    type: Number,
    required: true,
  },
  difficulty: {
    type: Number,
    required: true, // Difficulty is a number (1=easy, 5=hard)
  },
  explanation: {
    type: String,
    required: true, // Used for remediation feedback
  },
  date: {
    type: Date,
    default: Date.now,
  },
});


export default mongoose.model('Question', QuestionSchema);