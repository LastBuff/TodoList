import AddTodo from './component/TodoInput';
import TodoList from './component/TodoList';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-50 p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          TodoList with Zustand
        </h1>
        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}
