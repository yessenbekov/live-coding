
import { createContext, useContext } from 'react'
import { makeAutoObservable } from 'mobx'

export class CounterStore {
  count = 0
  constructor() { makeAutoObservable(this) }
  inc(step = 1) { this.count += step }
  dec(step = 1) { this.count -= step }
  reset() { this.count = 0 }
}

export type Todo = { id: number; title: string; done: boolean }

export class TodoStore {
  todos: Todo[] = [
    { id: 1, title: 'Развернуть проект', done: true },
    { id: 2, title: 'Добавить фильтр по статусу', done: false },
  ]
  constructor() { makeAutoObservable(this) }
  add(title: string) {
    const id = Math.max(0, ...this.todos.map(t => t.id)) + 1
    this.todos.push({ id, title, done: false })
  }
  toggle(id: number) {
    const t = this.todos.find(t => t.id === id)
    if (t) t.done = !t.done
  }
  get doneCount() { return this.todos.filter(t => t.done).length }
}

class RootStore {
  counter = new CounterStore()
  todo = new TodoStore()
}

const RootStoreCtx = createContext<RootStore>(new RootStore())

export const RootStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <RootStoreCtx.Provider value={new RootStore()}>{children}</RootStoreCtx.Provider>
}

export function useStores() {
  return useContext(RootStoreCtx)
}
