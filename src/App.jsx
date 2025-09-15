/** React */
import { useState } from 'react'

/** Components */
import Todo from './components/Todo'
import Button from './components/Button'
import Counter from './components/Counter'

/** CSS */
import './App.css'

function App() {
  const [todos, setTodos] = useState([])

  const totalTodos = todos.length
  const uncheckedTodos = todos.filter((todo) => !todo.completed).length

  const addTodo = () => {
    const todo = {
      id: new Date().getTime(),
      title: prompt("Enter a new todo"),
      completed: false
    }

    console.log("Add todo!!!!", todo)
    setTodos([...todos, todo])
  }

  const deleteTodo = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)
  }

  const updateTodo = (id) => {
    const newTodos = todos.map((todo) => {
      return todo.id === id ? { ...todo, completed: !todo.completed } : todo
    })

    setTodos(newTodos)
  }

  const editTodo = (id, newTitle) => {
    const newTodos = todos.map((todo) => {
      return todo.id === id ? { ...todo, title: newTitle } : todo
    })

    setTodos(newTodos)
  }

  return (
    <>
      <div className="container center">
        <h1 className="center title">TODO App</h1>
        <Counter totalTodos={totalTodos} uncheckedTodos={uncheckedTodos} />
        <Button className="button center" text="Add todo" callBack={addTodo} />
        <ul id="todo-list" className="todo-list">
          {todos.length > 0 ? (
            todos.map((todo) => {
              return (
                <Todo
                  key={todo.id}
                  todo={todo}
                  onclickRemove={deleteTodo}
                  onToggle={updateTodo}
                  onEdit={editTodo}
                />
              )
            })
          ) : (
            <li>No todos</li>
          )}
        </ul>
      </div>
    </>
  )
}

export default App

