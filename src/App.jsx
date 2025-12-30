import { useState, useEffect } from 'react'
import './App.css'

function App() {
    const [todo, setTodo] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("전체");
    const [todoList, setTodoList] = useState(() => {
    const saved = localStorage.getItem("my-todo");
    return saved ? JSON.parse(saved) : [];
});

useEffect(() => {
    localStorage.setItem("my-todo", JSON.stringify(todoList));
}, [todoList]);

const formatTime = () => {
    return new Intl.DateTimeFormat('ko-KR', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true
    }).format(new Date());
};

const addList = (selectedCat) => {
    if (todo === "") return;
    setTodoList([...todoList, { 
    id: Date.now(), text: todo, completed: false, cat: selectedCat, date: formatTime() 
    }]);
    setTodo("");
};

const deleteList = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
};

const toggleComplete = (id) => {
    setTodoList(todoList.map((item) => 
    item.id === id ? { ...item, completed: !item.completed } : item
    ));
};

const filteredList = todoList.filter(item => {
    const isCategoryMatch = category === "전체" || item.cat === category;
    const isSearchMatch = item.text.toLowerCase().includes(searchTerm.toLowerCase());
    return isCategoryMatch && isSearchMatch;
});

    return (
    <div className="container">
        <h1>To-Do Search</h1>
        {/* 검색창 추가 */}
        <div className="search-group">
            <input 
                type="text" 
                className="search-input"
                placeholder="할 일 검색..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    
        <div className="category-filters">
        {["전체", "공부", "운동", "쇼핑"].map(cat => (
            <button key={cat} className={category === cat ? "active" : ""} onClick={() => setCategory(cat)}>{cat}</button>
        ))}
        </div>

        <div className="input-group">
            <input value={todo} onChange={(e) => setTodo(e.target.value)} placeholder="새로운 할 일..." />
            <div className="add-buttons">
                <button onClick={() => addList("공부")}>공부</button>
                <button onClick={() => addList("운동")}>운동</button>
                <button onClick={() => addList("쇼핑")}>쇼핑</button>
            </div>
        </div>

        <ul>
            {filteredList.length > 0 ? (
                filteredList.map((item) => (
                <li key={item.id} className={item.completed ? 'completed' : ''}>
                    <div className="todo-content" onClick={() => toggleComplete(item.id)}>
                    <div className="todo-text"><small className="cat-tag">[{item.cat}]</small> {item.text}</div>
                        <div className="todo-date">{item.date}</div>
                    </div>
                    <button className="del-btn" onClick={() => deleteList(item.id)}>삭제</button>
                </li>
            ))
            ) : (
            <p className="no-result">검색 결과가 없습니다.</p>
        )}
        </ul>
    </div>
    );
}

export default App;