'use client'

import { useState } from "react";
import { TodoTypes } from "../types/type";

interface AddTodoModalProps {
    onAdd: (todo: TodoTypes) => void;
    onClose: () => void;
}

const CATEGORIES = ["Work", "Personal", "Shopping", "Health", "Other"];

const AddTodoModal = ({ onAdd, onClose }: AddTodoModalProps) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Work");

    const handleSubmit = () => {
        if (!title.trim()) return;

        const newTodo: TodoTypes = {
            id: Date.now().toString(),
            title: title.trim(),
            description: description.trim(),
            category,
            completed: false,
            createdAt: new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
            }),
        };

        onAdd(newTodo);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7">
                <h2 className="text-xl font-bold text-[#0c74b0] mb-5">Add New Todo</h2>

                <div className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Title *</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="What needs to be done?"
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-[#118cd2] transition-colors duration-200"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add some details..."
                            rows={3}
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-[#118cd2] transition-colors duration-200 resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-[#118cd2] transition-colors duration-200"
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-500 text-sm font-medium hover:bg-gray-50 transition-all duration-200 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-2.5 rounded-xl bg-[#118cd2] text-white text-sm font-bold hover:bg-[#0c74b0] transition-all duration-200 cursor-pointer"
                    >
                        Add Todo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddTodoModal;
