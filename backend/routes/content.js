import express from 'express';
import auth, { isInstructor } from '../middleware/auth.js';
import Topic from '../models/Topic.js';
import Question from '../models/Question.js';

const router = express.Router();

/* ================= TOPIC ================= */

// Create Topic
router.post('/topic', [auth, isInstructor], async (req, res) => {
  const { name, subject, order } = req.body;

  if (!name || !subject || order === undefined) {
    return res.status(400).json({ msg: 'All fields required' });
  }

  try {
    const exists = await Topic.findOne({ $or: [{ name }, { order }] });
    if (exists) {
      return res.status(400).json({ msg: 'Topic name or order already exists' });
    }

    const topic = new Topic({ name, subject, order });
    await topic.save();

    res.json(topic);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get Topics
router.get('/topics', auth, async (req, res) => {
  try {
    const topics = await Topic.find().sort({ order: 1 });
    res.json(topics);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


/* ================= QUESTION ================= */

// Create Question
router.post('/question', [auth, isInstructor], async (req, res) => {
  const { topicId, text, options, correctAnswerIndex, difficulty, explanation } = req.body;

  if (!topicId || !text || !options || correctAnswerIndex === undefined || !difficulty) {
    return res.status(400).json({ msg: 'All fields required' });
  }

  if (!Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ msg: 'Minimum 2 options required' });
  }

  try {
    const topic = await Topic.findById(topicId);
    if (!topic) {
      return res.status(404).json({ msg: 'Topic not found' });
    }

    const question = new Question({
      topic: topicId,
      text,
      options,
      correctAnswerIndex,
      difficulty,
      explanation
    });

    await question.save();
    res.json(question);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Get Questions by Topic
router.get('/questions/:topicId', [auth, isInstructor], async (req, res) => {
  try {
    const questions = await Question.find({
      topic: req.params.topicId
    })
      .sort({ difficulty: 1 })
      .populate('topic');

    res.json(questions);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

export default router;