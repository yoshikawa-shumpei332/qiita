import React, { useState } from 'react'; // ① useState をインポート
import './App.css';

function App() {
  // ② Stateの定義
  // todos: ToDoリストの項目を保存する配列
  // setTodos: todosを更新するための関数
  const [todos, setTodos] = useState([]); // 初期値は空の配列

  // ③ 新しいToDoを入力するためのState
  const [newTodoText, setNewTodoText] = useState(''); // 初期値は空の文字列

  // ④ ToDoを追加する関数
  const handleAddTodo = () => {
    // 入力欄が空の場合は何もしない
    if (newTodoText.trim() === '') {
      return;
    }

    // 新しいToDoオブジェクトを作成（idはユニークな値としてDate.now()を使用）
    const newTodo = {
      id: Date.now(), // 現在のタイムスタンプをIDにする（簡易的）
      text: newTodoText,
    };

    // todos配列に新しいToDoを追加し、Stateを更新
    // ...todos は既存のtodosを全て展開する（コピーする）
    setTodos([...todos, newTodo]);

    // 入力欄をクリアする
    setNewTodoText('');
  };

  // ⑤ ToDoを削除する関数
  const handleDeleteTodo = (idToDelete) => {
    // 削除したいID以外のToDoだけをフィルタリングして新しい配列を作成
    const updatedTodos = todos.filter(todo => todo.id !== idToDelete);
    // Stateを更新
    setTodos(updatedTodos);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>React ToDoリスト</h1>

        {/* ⑥ ToDo入力フォーム */}
        <div>
          <input
            type="text"
            value={newTodoText} // inputの表示値をStateと同期
            onChange={(e) => setNewTodoText(e.target.value)} // 入力値が変更されたらStateを更新
            placeholder="新しいToDoを入力"
          />
          <button onClick={handleAddTodo}>追加</button> {/* クリックでToDo追加関数を呼び出す */}
        </div>

        {/* ⑦ ToDoリストの表示 */}
        <ul>
          {/* todos配列の各項目を<li>として表示 */}
          {todos.map(todo => (
            <li key={todo.id}> {/* keyはReactが要素を識別するために必要 */}
              <span>{todo.text}</span>
              <button onClick={() => handleDeleteTodo(todo.id)}>削除</button> {/* クリックでToDo削除関数を呼び出す */}
            </li>
          ))}
          {todos.length === 0 && <p>ToDoがありません。追加してみましょう！</p>} {/* ToDoがない場合の表示 */}
        </ul>
      </div>
    </div>
  );
}

export default App; // このコンポーネントを他のファイルで使えるようにエクスポート