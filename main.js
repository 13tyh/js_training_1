const todoInput = document.getElementById('todo-text'); // テキスト入力欄を取得
const addButton = document.getElementById('add-button'); // 追加ボタンを取得
const todoForm = document.getElementById('todo-form'); // フォーム全体を取得
const todoList = document.getElementById('todo-list'); // リスト表示エリアを取得
const filterCheckbox = document.getElementById('show-completed'); // 完了済み表示チェックボックスを取得

let filterChecked = false; // イベントリスナー追加済みフラグ

const todos = [
  // todoデータを管理する配列
  {
    id: 1, // todoの識別ID
    title: '寝ること', // todoのタイトル
    completed: false, // 完了状態（false=未完了）
  },
  {
    id: 2, // todoの識別ID
    title: '食べること', // todoのタイトル
    completed: true, // 完了状態（true=完了済み）
  },
];

todoForm.addEventListener('submit', (e) => {
  // フォーム送信時の処理
  e.preventDefault(); // デフォルトのフォーム送信を停止
  if (todoInput.value === '') return; // 空の場合は何もしない
  const newTodo = {
    // 新しいtodoオブジェクトを作成
    id: Date.now(), // 現在時刻をIDとして使用（ユニークにするため）
    title: todoInput.value, // 入力された文字列
    completed: false, // 初期状態は未完了
  };
  todos.push(newTodo); // 配列todosに追加
  renderTodos(); // 画面を再描画
});

// todoのインデックスを検索する共通関数
const findTodoIndex = (todoId) => todos.findIndex((t) => t.id === todoId);

// ボタンを作成する共通関数
function createButton(text, onClick) {
  const button = document.createElement('button');
  button.textContent = text;
  button.addEventListener('click', onClick);
  return button;
}

function renderTodos() {
  // 画面を描画する関数

  if (!filterChecked) {
    // まだイベントリスナーが設定されていない場合のみ追加
    filterCheckbox.addEventListener('change', () => {
      // チェックボックスの変更時
      renderTodos(); // 画面を再描画（フィルタを反映）
    });
    filterChecked = true; // フラグを立てる
  }
  todoInput.value = ''; // 入力欄をクリア
  todoList.innerHTML = ''; // リストを空にする
  const visibleTodos = filterCheckbox.checked // チェックされているか判定
    ? todos.filter((todo) => todo.completed) // trueなら完了済みのみ抽出
    : todos; // falseなら全て表示

  visibleTodos.forEach((todo) => {
    // 表示する各todoを処理
    const li = document.createElement('li'); // li要素を新規作成
    const span = document.createElement('span'); // テキスト用のspan要素を作成
    span.textContent = todo.title; // spanにタイトルをセット

    // 完了状態に応じてスタイルとボタンテキストを設定
    if (todo.completed) {
      li.classList.add('is-completed'); // is-completedクラスを追加
    }

    // 完了/未完了切り替えボタン
    const updateButton = createButton(
      todo.completed ? '未完了' : '完了',
      () => {
        const index = findTodoIndex(todo.id);
        if (index !== -1) {
          todos[index].completed = !todos[index].completed; // completedを反転
          renderTodos(); // 画面を再描画
        }
      },
    );

    // 削除ボタン
    const deleteButton = createButton('削除', () => {
      const index = findTodoIndex(todo.id);
      if (index !== -1) {
        todos.splice(index, 1); // その位置から1個削除
        renderTodos(); // 画面を再描画
      }
    });

    li.appendChild(span); // liにspanを追加
    li.appendChild(updateButton); // liに完了ボタンを追加
    li.appendChild(deleteButton); // liに削除ボタンを追加
    todoList.appendChild(li); // 作ったliをリストに追加
  });
}

renderTodos(); // 最初の1回目を描画
