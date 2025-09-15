/** Components */
import Button from '../Button'
import EditButton from '../EditButton'

const Todo = ({ todo, onclickRemove, onToggle, onEdit }) => {
  return (
    <li className="todo-container">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.title}</span>
      <EditButton
        className="todo-edit"
        callBack={() => {
          const newTitle = prompt('Edit todo:', todo.title)
          if (newTitle !== null && newTitle.trim() !== '') {
            onEdit(todo.id, newTitle.trim())
          }
        }}
      />
      <Button
        text="X"
        className="todo-delete"
        callBack={() => onclickRemove(todo.id)}
      />
    </li>
  )
}

export default Todo
