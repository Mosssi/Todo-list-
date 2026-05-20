'use client'

import { useState, useEffect } from "react";
import { TodoTypes } from "../types/type";
import TodoCard from "./TodoCard";
import AddTodoModal from "./AddTodoModal";

const FILTERS = ["All", "Active", "Completed"] as const;
type FilterType = typeof FILTERS[number];

const TodoApp = () => {
    const [todos, setTodos] = useState<TodoTypes[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [filter, setFilter] = useState<FilterType>("All");

    useEffect(() => {
        const saved = localStorage.getItem("myTodos");
        if (saved) {
            const parsed = JSON.parse(saved);
            setTodos(parsed);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("myTodos", JSON.stringify(todos));
    }, [todos]);

    const handleAdd = (todo: TodoTypes) => {
        setTodos((prev) => [todo, ...prev]);
    };

    const handleDelete = (todo: TodoTypes) => {
        const updated = todos.filter((item) => item.id !== todo.id);
        setTodos(updated);
    };

    const handleToggle = (todo: TodoTypes) => {
        const updated = todos.map((item) =>
            item.id === todo.id ? { ...item, completed: !item.completed } : item
        );
        setTodos(updated);
    };

    const filteredTodos = todos.filter((todo) => {
        if (filter === "Active") return !todo.completed;
        if (filter === "Completed") return todo.completed;
        return true;
    });

    const completedCount = todos.filter((t) => t.completed).length;

    return (
        <div className="min-h-screen bg-[#f0f7ff]">
            <header className="bg-white border-b border-[#118cd2]/20 sticky top-0 z-40">
                <div className="w-[95%] mx-auto flex items-center justify-between py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-[#0c74b0]">My Todos</h1>
                        <p className="text-sm text-gray-400">
                            {completedCount} / {todos.length} completed
                        </p>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="hidden md:block bg-[#118cd2] text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-[#0c74b0] transition-all duration-200 cursor-pointer"
                    >
                        + Add Todo
                    </button>
                </div>
            </header>

            <div className="w-[95%] mx-auto pt-6 pb-2 flex gap-2">
                {FILTERS.map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                            filter === f
                                ? "bg-[#118cd2] text-white"
                                : "bg-white text-gray-500 hover:bg-gray-100"
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <main className="w-[95%] mx-auto border-t border-[#118cd2] mt-4 pt-6 pb-24">
                {filteredTodos.length === 0 ? (
                    <p className="text-center text-[#0d4c71] text-2xl font-bold pt-16">
                        {filter === "All" ? "No todos yet. Add one!" : `No ${filter.toLowerCase()} todos.`}
                    </p>
                ) : (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredTodos.map((todo) => (
                            <TodoCard
                                key={todo.id}
                                item={todo}
                                onDelete={handleDelete}
                                onToggle={handleToggle}
                            />
                        ))}
                    </div>
                )}
            </main>

            <div className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#118cd2] justify-center p-3">
                <button
                    onClick={() => setShowModal(true)}
                    className="text-white font-bold text-lg cursor-pointer"
                >
                    + Add Todo
                </button>
            </div>

            {showModal && (
                <AddTodoModal
                    onAdd={handleAdd}
                    onClose={() => setShowModal(false)}
                />
            )}
        </div>
    );
};

export default TodoApp;
