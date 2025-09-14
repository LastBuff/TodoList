import { useTodoStore } from '../store/todoStore';

interface TodoDelProps {
  id: number;
}

export default function TodoDel({ id }: TodoDelProps) {
  const removeTodo = useTodoStore(state => state.removeTodo);

  return (
    <button
      onClick={() => removeTodo(id)}
      className="text-red-500 hover:text-red-700 transition-colors font-semibold"
      title="Delete Todo"
    >
      Delete
    </button>
  );
}
