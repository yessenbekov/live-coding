
import { observer } from 'mobx-react-lite'
import { useStores } from '../stores/root'
import { useState } from 'react'

export const TodoList = observer(() => {
  const { todo } = useStores()
  const [title, setTitle] = useState('')

  return (
    <section>
      <h2>TodoList</h2>
      <form onSubmit={(e) => { e.preventDefault(); if (title.trim()) { todo.add(title.trim()); setTitle('') } }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Новая задача" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todo.todos.map(t => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => todo.toggle(t.id)} /> {t.title}
            </label>
          </li>
        ))}
      </ul>
      <p><b>Выполнено:</b> {todo.doneCount}</p>
    </section>
  )
})
