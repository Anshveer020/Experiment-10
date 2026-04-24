import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Topic from './models/Topic.js';
import Question from './models/Question.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for Seeding ✅");

    // Clear old data (optional)
    await Topic.deleteMany();
    await Question.deleteMany();

    // ===== CREATE TOPIC =====
    const topic = await Topic.create({
      name: "Arrays",
      subject: "DSA",
      order: 1
    });

    console.log("Topic Created ✅");

    // ===== ADD QUESTIONS =====
    const questions = [
      {
        topic: topic._id,
        text: "What is an array?",
        options: ["Data Structure", "Algorithm", "Variable", "Loop"],
        correctAnswerIndex: 0,
        difficulty: 1,
        explanation: "Array is a data structure used to store elements."
      },
      {
        topic: topic._id,
        text: "Index of first element?",
        options: ["0", "1", "-1", "Depends"],
        correctAnswerIndex: 0,
        difficulty: 1,
        explanation: "Arrays are 0-indexed."
      },
      {
        topic: topic._id,
        text: "Time complexity of accessing array element?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
        correctAnswerIndex: 2,
        difficulty: 2,
        explanation: "Access is constant time."
      },
      {
        topic: topic._id,
        text: "Which is not array operation?",
        options: ["Traversal", "Insertion", "Deletion", "Compilation"],
        correctAnswerIndex: 3,
        difficulty: 2,
        explanation: "Compilation is not an array operation."
      },
      {
        topic: topic._id,
        text: "Which data structure uses contiguous memory?",
        options: ["Array", "Linked List", "Tree", "Graph"],
        correctAnswerIndex: 0,
        difficulty: 3,
        explanation: "Array uses contiguous memory."
      },
      {
        topic: topic._id,
        text: "Worst case search in array?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        correctAnswerIndex: 1,
        difficulty: 3,
        explanation: "Linear search worst case is O(n)."
      },
      {
        topic: topic._id,
        text: "Binary search requires?",
        options: ["Sorted array", "Unsorted", "Random", "None"],
        correctAnswerIndex: 0,
        difficulty: 4,
        explanation: "Binary search needs sorted array."
      },
      {
        topic: topic._id,
        text: "Space complexity of array?",
        options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"],
        correctAnswerIndex: 0,
        difficulty: 4,
        explanation: "Array uses O(n) space."
      },
      {
        topic: topic._id,
        text: "Dynamic array example?",
        options: ["Vector", "Stack", "Queue", "Tree"],
        correctAnswerIndex: 0,
        difficulty: 5,
        explanation: "Vector is dynamic array."
      },
      {
        topic: topic._id,
        text: "Resize cost of dynamic array?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        correctAnswerIndex: 1,
        difficulty: 5,
        explanation: "Resizing takes O(n)."
      }
    ];

    await Question.insertMany(questions);

    console.log("Questions Inserted ✅");

    process.exit();

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();