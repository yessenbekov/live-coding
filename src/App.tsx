
import { Counter } from './components/Counter'
import { TodoList } from './components/TodoList'

export default function App() {
  return (
    <div style={{ fontFamily: 'ui-sans-serif, system-ui', margin: 24, lineHeight: 1.5 }}>
      <h1>Live Coding: React + TypeScript + MobX</h1>
      <p>Готовый шаблон для интервью. Ниже два простых задания:</p>
      <ol>
        <li><b>Counter:</b> добавить кнопку reset и инкремент по шагу из input.</li>
        <li><b>TodoList:</b> добавить фильтр по статусу и счетчик выполненных задач.</li>
      </ol>
      <hr />
      <Counter />
      <hr />
      <TodoList />
    </div>
  )
}
