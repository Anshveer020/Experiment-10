import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import Topic from './models/Topic.js';
import Question from './models/Question.js';
import User from './models/User.js';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(colors.cyan.inverse('MongoDB Seed Connection Successful'));
    } catch (err) {
        console.error(colors.red.inverse(`Error connecting for seeding: ${err.message}`));
        process.exit(1);
    }
};

const importData = async () => {
    await connectDB();
    try {
        await User.deleteMany({ role: 'student' }); 
        await Topic.deleteMany();
        await Question.deleteMany();
        console.log(colors.yellow('Data Destroyed! (Clean Slate)'));

        const sampleTopic = await Topic.create({
            name: 'MERN Stack Fundamentals',
            subject: 'Web Development',
            description: 'Core concepts of MongoDB, Express, React, and Node.',
            order: 1
        });

        // --- NEW 15 QUESTION BANK ---
        const questionData = [
            // --- Difficulty 1 (3 Questions) ---
            {
                text: 'What does "M" stand for in MERN?',
                options: ['MySQL', 'MongoDB', 'Middleware', 'MariaDB'],
                correctAnswerIndex: 1,
                topic: sampleTopic._id, difficulty: 1,
                explanation: 'MERN stands for MongoDB, Express, React, and Node.js.',
            },
            {
                text: 'What does "R" stand for in MERN?',
                options: ['Router', 'Redux', 'React', 'Runtime'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 1,
                explanation: 'MERN stands for MongoDB, Express, React, and Node.js.',
            },
            {
                text: 'What is the primary role of Node.js in the MERN stack?',
                options: ['Client-side rendering', 'Database management', 'Server-side runtime', 'Styling'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 1,
                explanation: 'Node.js acts as the server-side runtime environment that executes your backend code.',
            },
            // --- Difficulty 2 (3 Questions) ---
            {
                text: 'Which MERN component is a JavaScript library for building user interfaces?',
                options: ['Express', 'MongoDB', 'React', 'Node.js'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 2,
                explanation: 'React is a declarative, component-based library for building user interfaces.',
            },
            {
                text: 'What is "JSX"?',
                options: ['A database query language', 'A styling syntax', 'A JavaScript syntax extension', 'A Node.js package'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 2,
                explanation: 'JSX (JavaScript XML) is a syntax extension for React that looks similar to HTML.',
            },
            {
                text: 'What command creates a new React application?',
                options: ['npm start', 'node server.js', 'npx create-react-app', 'npm init react'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 2,
                explanation: '`npx create-react-app my-app` is the standard command to bootstrap a new React project.',
            },
            // --- Difficulty 3 (3 Questions) ---
            {
                text: 'What is the purpose of Express.js in the MERN stack?',
                options: ['To store data', 'To build UI components', 'To handle server-side logic and routing', 'To manage client state'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 3,
                explanation: 'Express.js is a minimal backend web framework for Node.js used to build APIs and handle routing.',
            },
            {
                text: 'What is "middleware" in Express?',
                options: ['A database', 'A function that runs during the request-response cycle', 'A frontend component', 'A type of error'],
                correctAnswerIndex: 1,
                topic: sampleTopic._id, difficulty: 3,
                explanation: 'Middleware functions have access to the request (req) and response (res) objects and can perform tasks like logging or authentication.',
            },
            {
                text: 'What is the purpose of `useState` in React?',
                options: ['To fetch data', 'To create a new component', 'To add state to a functional component', 'To handle routing'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 3,
                explanation: 'The `useState` hook allows you to add a state variable to your functional components.',
            },
            // --- Difficulty 4 (3 Questions) ---
            {
                text: 'What is Mongoose in the context of MERN?',
                options: ['A type of database', 'A frontend state manager', 'An Object Data Modeling (ODM) library for MongoDB', 'A Node.js runtime'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 4,
                explanation: 'Mongoose provides a schema-based solution to model your application data with MongoDB.',
            },
            {
                text: 'What is the difference between `let`, `const`, and `var`?',
                options: ['They are all the same', '`var` is block-scoped', '`let` and `const` are block-scoped', '`const` can be reassigned'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 4,
                explanation: '`let` and `const` are block-scoped, while `var` is function-scoped. `const` cannot be reassigned.',
            },
            {
                text: 'What is the "virtual DOM"?',
                options: ['The database schema', 'A server-side concept', 'A in-memory representation of the real DOM', 'A browser API'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 4,
                explanation: 'React uses a virtual DOM to keep a lightweight copy of the UI in memory, making updates more efficient.',
            },
            // --- Difficulty 5 (3 Questions) ---
            {
                text: 'How does Mongoose handle relationships between collections?',
                options: ['SQL Joins', 'Primary/Foreign Keys', 'Population (using `ref`)', 'It cannot handle relationships'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 5,
                explanation: 'Mongoose uses "population" by storing document ObjectIDs in a `ref` to link collections.',
            },
            {
                text: 'What is the purpose of a "JWT" (JSON Web Token)?',
                options: ['To style webpages', 'To store session data on the server', 'To securely transmit information as a JSON object', 'To optimize database queries'],
                correctAnswerIndex: 2,
                topic: sampleTopic._id, difficulty: 5,
                explanation: 'JWTs are used for authentication, allowing the server to verify a user\'s identity with a signed token.',
            },
            {
                text: 'Explain the "Context API" in React.',
                options: ['A way to manage global state without "prop drilling"', 'A method for fetching data', 'A type of component', 'A database connection'],
                correctAnswerIndex: 0,
                topic: sampleTopic._id, difficulty: 5,
                explanation: 'The Context API provides a way to pass data through the component tree without having to pass props down manually at every level.',
            },
        ];

        await Question.insertMany(questionData);
        console.log(colors.green.dim(`Created ${questionData.length} Sample Questions (3 per difficulty)`));
        console.log(colors.bold.bgGreen('Data Seeding Complete!'));
        mongoose.disconnect();

    } catch (error) {
        console.error(colors.red(`Error during data import: ${error.message}`));
        mongoose.disconnect();
        process.exit(1);
    }
};

importData();