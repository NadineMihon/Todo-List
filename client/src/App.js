import { useState, useEffect, useCallback } from 'react';
import { useGetTodoList } from "./hooks/useGetTodoList";
import { TodoList } from './components/TodoList';
import { AddTodoItem } from './components/AddTodoItem';

import './App.css';

function App() {
  const [todoList, setTodoList] = useState([]);

  const getTodoList = useGetTodoList();

  const updateTodoList = useCallback(() => {
    getTodoList().then((result) => setTodoList(result.todos));
  }, [getTodoList]);

  useEffect(() => {
    updateTodoList();
  }, [updateTodoList]);

  return (
    <div className="App">
      <h1>Мои задачи</h1>
      <TodoList todoList={todoList} updateTodoList={updateTodoList} setTodoList={setTodoList}/>
      <br />
      <br />
      <AddTodoItem updateTodoList={updateTodoList} />
    </div>
  );
}

export default App;
