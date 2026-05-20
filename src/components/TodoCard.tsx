import { TodoTypes } from "../types/type";

interface TodoCardProps {
    item: TodoTypes;
    onDelete: (item: TodoTypes) => void;
    onToggle: (item: TodoTypes) => void;
}

const categoryColors: Record<string, string> = {
    Work: "bg-blue-100 text-blue-700",
    Personal: "bg-purple-100 text-purple-700",
    Shopping: "bg-green-100 text-green-700",
    Health: "bg-rose-100 text-rose-700",
    Other: "bg-amber-100 text-amber-700",
};

const TodoCard = ({ item, onDelete, onToggle }: TodoCardProps) => {
    return (
        <div className={`relative group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${item.completed ? "opacity-60" : ""}`}>
            <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-3 ${categoryColors[item.category] ?? categoryColors["Other"]}`}>
                {item.category}
            </span>

            <h3 className={`text-gray-800 font-bold text-base mb-1 transition-all duration-300 ${item.completed ? "line-through text-gray-400" : ""}`}>
                {item.title}
            </h3>

            {item.description && (
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                    {item.description}
                </p>
            )}

            <p className="text-xs text-gray-300 mb-4">{item.createdAt}</p>

            <div className="flex gap-2">
                <button
                    onClick={() => onToggle(item)}
                    className={`flex-1 text-sm font-medium py-1.5 rounded-xl transition-all duration-200 cursor-pointer ${
                        item.completed
                            ? "bg-gray-100 text-gray-500 hover:bg-gray-200"
                            : "bg-[#118cd2] text-white hover:bg-[#0c74b0]"
                    }`}
                >
                    {item.completed ? "Undo" : "Done"}
                </button>
                <button
                    onClick={() => onDelete(item)}
                    className="flex-1 text-sm font-medium py-1.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-all duration-200 cursor-pointer"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TodoCard;
