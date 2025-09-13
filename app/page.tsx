"use client"

import { useState, useEffect } from "react"
import { TodoLinkedList, type TodoItem } from "@/lib/linked-list"
import { TodoItemComponent } from "@/components/todo-item"
import { AddTodoForm } from "@/components/add-todo-form"
import { TodoStats } from "@/components/todo-stats"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

export default function TodoApp() {
  const [todoList] = useState(() => new TodoLinkedList())
  const [todos, setTodos] = useState<TodoItem[]>([])

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos")
    if (savedTodos) {
      const parsedTodos: TodoItem[] = JSON.parse(savedTodos)
      parsedTodos.forEach((todo) => {
        todoList.append({
          ...todo,
          createdAt: new Date(todo.createdAt),
        })
      })
      setTodos(todoList.toArray())
    }
  }, [todoList])

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const addTodo = (text: string) => {
    const newTodo: TodoItem = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date(),
    }

    todoList.prepend(newTodo)
    setTodos(todoList.toArray())
  }

  const toggleTodo = (id: string) => {
    const todo = todoList.find(id)
    if (todo) {
      todoList.update(id, { completed: !todo.completed })
      setTodos(todoList.toArray())
    }
  }

  const deleteTodo = (id: string) => {
    todoList.remove(id)
    setTodos(todoList.toArray())
  }

  const clearCompleted = () => {
    const completedTodos = todos.filter((todo) => todo.completed)
    completedTodos.forEach((todo) => todoList.remove(todo.id))
    setTodos(todoList.toArray())
  }

  const clearAll = () => {
    todoList.clear()
    setTodos([])
  }

  const stats = {
    total: todos.length,
    completed: todos.filter((todo) => todo.completed).length,
    pending: todos.filter((todo) => !todo.completed).length,
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2 text-balance">To-Do App</h1>
          <p className="text-muted-foreground text-pretty">Built with TypeScript and Custom Linked Lists</p>
        </div>

        <TodoStats {...stats} />

        <div className="space-y-4">
          <AddTodoForm onAdd={addTodo} />

          {todos.length > 0 && (
            <div className="flex gap-2 justify-end">
              {stats.completed > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearCompleted}
                  className="text-destructive hover:text-destructive bg-transparent"
                >
                  Clear Completed
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={clearAll}
                className="text-destructive hover:text-destructive bg-transparent"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Clear All
              </Button>
            </div>
          )}

          <div className="space-y-2">
            {todos.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-lg mb-2">No tasks yet!</p>
                <p className="text-sm">Add your first task above to get started.</p>
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItemComponent key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
              ))
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            Linked List Operations: {todoList.getSize()} items •{todoList.isEmpty() ? " Empty" : " Active"}
          </p>
        </div>
      </div>
    </div>
  )
}
