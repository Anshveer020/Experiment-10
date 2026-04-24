import mongoose from 'mongoose';

const TopicProgressSchema = new mongoose.Schema({
    currentDifficulty: { type: Number, default: 1 },
    streak: { type: Number, default: 0 },
    masteryLevel: { type: Number, default: 1 },
    lastAttempted: { type: Date, default: Date.now },
}, { _id: false });

const StudentProgressSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    topicProgress: {
        type: Map,
        of: TopicProgressSchema,
        default: new Map(),
    },
    recentlyAttemptedIds: {
        type: [{
            questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
            attemptedAt: { type: Date }
        }],
        default: []
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.model('StudentProgress', StudentProgressSchema);