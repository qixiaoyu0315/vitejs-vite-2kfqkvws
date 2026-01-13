import { useState } from 'react';
import './App.css';

// 定义 Todo 项的类型
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]); // 任务列表状态
  const [inputValue, setInputValue] = useState(''); // 输入框状态

  // 添加任务的方法
  const handleAdd = () => {
    if (!inputValue.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue(''); // 清空输入框
  };
  //切换勾选状态
  const toggleComplete = (id: number) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(newTodos);
  };
  //删除任务
  const deleteTodo = (id: number) => {
    const newTodes = todos.filter((todo) => todo.id !== id);
    setTodos(newTodes);
  };

  return (
    <div className="app-container">
      <div className="glass-card">
        <h1>Todo List</h1>
        <div className="input-box">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="写点什么..."
          />
          <button onClick={handleAdd}>添加</button>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              {/* 使用 span 包裹文字，并加上 todo-text 类 */}
              <span
                className="todo-text"
                onClick={() => toggleComplete(todo.id)}
              >
                {todo.completed ? '✅' : '⬜'} {todo.text}
              </span>

              {/* 删除按钮 */}
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                删除
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
