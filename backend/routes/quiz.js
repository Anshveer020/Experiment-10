import express from 'express';
import auth from '../middleware/auth.js';
import Question from '../models/Question.js';
import Topic from '../models/Topic.js';
import StudentProgress from '../models/StudentProgress.js';

const router = express.Router();

// ===== CONFIG =====
const MIN_DIFFICULTY = 1;
const MAX_DIFFICULTY = 5;
const QUIZ_SIZE = 10;

// ===== IN-MEMORY QUIZ BUFFER =====
const quizBuffer = new Map(); // userId -> { questions, currentIndex }

// ===== HELPER: Adaptive Difficulty =====
const getNextDifficulty = (current, isCorrect) => {
  if (isCorrect) return Math.min(MAX_DIFFICULTY, current + 1);
  return Math.max(MIN_DIFFICULTY, current - 1);
};

// =====================================================
// 🚀 START QUIZ (PRELOAD 10 QUESTIONS)
// =====================================================
router.get('/start', auth, async (req, res) => {
  try {
    const studentId = req.user.id;

    // Get random 10 questions
    const questions = await Question.aggregate([
      { $sample: { size: QUIZ_SIZE } },
      {
        $lookup: {
          from: 'topics',
          localField: 'topic',
          foreignField: '_id',
          as: 'topic'
        }
      },
      { $unwind: '$topic' }
    ]);

    if (!questions.length) {
      return res.status(404).json({ msg: 'No questions found' });
    }

    // Store in memory
    quizBuffer.set(studentId, {
      questions,
      currentIndex: 0,
      currentDifficulty: questions[0].difficulty || 1
    });

    const { correctAnswerIndex, explanation, ...firstQ } = questions[0];

    res.json({ question: firstQ });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});


// =====================================================
// 🚀 SUBMIT ANSWER (ADAPTIVE FLOW)
// =====================================================
router.post('/submit', auth, async (req, res) => {
  try {
    const { questionId, answerIndex } = req.body;
    const studentId = req.user.id;

    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ msg: 'Question not found' });
    }

    const isCorrect = question.correctAnswerIndex === answerIndex;

    // Get buffer
    const buffer = quizBuffer.get(studentId);
    if (!buffer) {
      return res.status(400).json({ msg: 'Quiz not started' });
    }

    let { questions, currentIndex, currentDifficulty } = buffer;

    // ===== UPDATE DIFFICULTY =====
    const newDifficulty = getNextDifficulty(currentDifficulty, isCorrect);

    // ===== SORT QUESTIONS BASED ON PERFORMANCE =====
    questions = questions.sort((a, b) => {
      if (isCorrect) {
        return a.difficulty - b.difficulty; // harder next
      } else {
        return b.difficulty - a.difficulty; // easier next
      }
    });

    currentIndex++;

    // ===== QUIZ OVER =====
    if (currentIndex >= questions.length) {
      quizBuffer.delete(studentId);

      return res.json({
        isCorrect,
        explanation: question.explanation,
        correctAnswerIndex: question.correctAnswerIndex,
        quizOver: true
      });
    }

    const nextQuestion = questions[currentIndex];

    // ===== UPDATE BUFFER =====
    quizBuffer.set(studentId, {
      questions,
      currentIndex,
      currentDifficulty: newDifficulty
    });

    const { correctAnswerIndex, explanation, ...q } = nextQuestion;

    res.json({
      isCorrect,
      explanation: question.explanation,
      correctAnswerIndex: question.correctAnswerIndex,
      nextQuestion: q,
      quizOver: false
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

export default router;