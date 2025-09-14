import { useTodoStore } from '../store/todoStore';
import TodoDel from './TodoDel';

export default function TodoList() {
  const todos = useTodoStore(state => state.todos);

  return (
    <ul className="space-y-2">
      {todos.map(todo => (
        <li
          key={todo.id}
          className="flex justify-between items-center p-3 bg-white rounded-lg shadow hover:bg-gray-50 transition-colors"
        >
          <span className="break-words">{todo.text}</span>
          <TodoDel id={todo.id} />
        </li>
      ))}
    </ul>
  );
}
