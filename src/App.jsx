import React, { use, useState } from 'react'

function App() {
  const [newItem, setNewItem] = useState('')
  const [todos, setTodos] = useState([])

  function handleSubmit(e){
    e.preventDefault()

    if (newItem.trim === '') return

    const newTodo = {
      id: Date.now(),
      text: newItem,
      completed: false
    }

    setTodos([...todos,newTodo])

    setNewItem('')
  }

  function handleDelete(id){
    setTodos(todos.filter(todo=> todo.id !== id))
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="new-item">New Item</label>
        <input type="text"
        value={newItem}
        onChange={e => setNewItem(e.target.value)}
        />
      </div>
      <button className='btn'>Add</button>
    </form>

    <h1 className='header'>Todo List</h1>
    <ul className='list'>
      {todos.map(todo=>(
          <li key={todo.id}>
        <label htmlFor="">
          <input type="checkbox" /> {todo.text}
        </label>
        <button className='btn-delete' 
        onClick={()=> handleDelete(todo.id)}
        >Delete</button>
      </li>
      ))}
    </ul>
    </>
  )
}

export default App