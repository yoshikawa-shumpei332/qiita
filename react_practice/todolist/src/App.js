import React, { useState, useEffect } from 'react';
import './App.css';

// 個々のTodoListコンポーネント
const TodoList = ({ list, onUpdateList, onDeleteList }) => {
  const [newTaskText, setNewTaskText] = useState('');

  // タスクを追加
  const handleAddTask = () => {
    if (newTaskText.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: newTaskText,
      completed: false
    };
    // 更新されたタスク配列を持つ新しいリストオブジェクトを作成
    const updatedList = { ...list, tasks: [...list.tasks, newTask] };
    onUpdateList(updatedList); // 親コンポーネントのStateを更新
    setNewTaskText('');
  };

  // タスクを削除
  const handleDeleteTask = (taskId) => {
    const updatedTasks = list.tasks.filter(task => task.id !== taskId);
    const updatedList = { ...list, tasks: updatedTasks };
    onUpdateList(updatedList);
  };

  // タスクの完了/未完了を切り替え
  const handleToggleTask = (taskId) => {
    const updatedTasks = list.tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    const updatedList = { ...list, tasks: updatedTasks };
    onUpdateList(updatedList);
  };

  return (
    <div className="todo-list">
      <div className="todo-list-header">
        <h3>{list.title}</h3>
        <button onClick={() => onDeleteList(list.id)} className="delete-list-btn">削除</button>
      </div>
      <div className="add-task-form">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="新しいタスク"
        />
        <button onClick={handleAddTask}>追加</button>
      </div>
      <ul>
        {list.tasks.map(task => (
          <li key={task.id}>
            <span
              className={task.completed ? 'completed' : ''}
              onClick={() => handleToggleTask(task.id)}
            >
              {task.text}
            </span>
            <button onClick={() => handleDeleteTask(task.id)} className="delete-task-btn">✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
};


// アプリケーション全体
function App() {
  const [taskLists, setTaskLists] = useState(() => {
    try {
      const savedLists = localStorage.getItem('taskLists');
      return savedLists ? JSON.parse(savedLists) : [];
    } catch (error) {
      console.error("Failed to parse taskLists from localStorage", error);
      return [];
    }
  });

  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    localStorage.setItem('taskLists', JSON.stringify(taskLists));
  }, [taskLists]);

  const handleAddTaskList = () => {
    if (newListName.trim() === '') return;
    const newList = {
      id: Date.now(),
      title: newListName,
      tasks: []
    };
    setTaskLists([...taskLists, newList]);
    setNewListName('');
  };
  
  const handleDeleteTaskList = (listId) => {
    setTaskLists(taskLists.filter(list => list.id !== listId));
  };

  // 特定のリストを更新するための関数
  const handleUpdateList = (updatedList) => {
    setTaskLists(
      taskLists.map(list => (list.id === updatedList.id ? updatedList : list))
    );
  };

  return (
    <div className="App">
      <h1>My Todo Lists 📝</h1>
      <div className="add-list-form">
        <input
          type="text"
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
          placeholder="新しいリスト名（例：仕事、買い物）"
          onKeyPress={(e) => e.key === 'Enter' && handleAddTaskList()}
        />
        <button onClick={handleAddTaskList}>リストを追加</button>
      </div>
      <div className="task-lists-container">
        {taskLists.map(list => (
          <TodoList
            key={list.id}
            list={list}
            onUpdateList={handleUpdateList}
            onDeleteList={handleDeleteTaskList}
          />
        ))}
      </div>
    </div>
  );
}

export default App;