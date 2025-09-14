import { useState } from 'react';
import { useTodoStore } from '../store/todoStore';

export default function AddTodo() {
  const [text, setText] = useState('');
  const addTodo = useTodoStore(state => state.addTodo);

  const handleAdd = () => {
    if (!text.trim()) return;
    addTodo({ id: Date.now(), text });
    setText('');
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
        className="flex-1 p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-3 rounded-lg shadow hover:bg-blue-600 transition-colors"
      >
        Add
      </button>
    </div>
  );
}
