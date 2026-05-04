"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const userSchema = new mongoose_1.default.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age: { type: Number },
    profession: { type: String },
    course: { type: String },
    interests: { type: [String] },
    hobbies: { type: [String] },
    resumeText: { type: String }, // Parsed text from resume
}, { timestamps: true });
exports.default = mongoose_1.default.model('User', userSchema);
