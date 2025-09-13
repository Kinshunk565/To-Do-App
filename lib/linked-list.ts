// Custom Linked List implementation for managing todo items
export interface TodoItem {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

class ListNode {
  data: TodoItem
  next: ListNode | null

  constructor(data: TodoItem) {
    this.data = data
    this.next = null
  }
}

export class TodoLinkedList {
  private head: ListNode | null
  private size: number

  constructor() {
    this.head = null
    this.size = 0
  }

  // Add a new todo item to the end of the list
  append(todo: TodoItem): void {
    const newNode = new ListNode(todo)

    if (!this.head) {
      this.head = newNode
    } else {
      let current = this.head
      while (current.next) {
        current = current.next
      }
      current.next = newNode
    }
    this.size++
  }

  // Add a new todo item to the beginning of the list
  prepend(todo: TodoItem): void {
    const newNode = new ListNode(todo)
    newNode.next = this.head
    this.head = newNode
    this.size++
  }

  // Remove a todo item by ID
  remove(id: string): boolean {
    if (!this.head) return false

    if (this.head.data.id === id) {
      this.head = this.head.next
      this.size--
      return true
    }

    let current = this.head
    while (current.next && current.next.data.id !== id) {
      current = current.next
    }

    if (current.next) {
      current.next = current.next.next
      this.size--
      return true
    }

    return false
  }

  // Update a todo item by ID
  update(id: string, updates: Partial<TodoItem>): boolean {
    let current = this.head
    while (current) {
      if (current.data.id === id) {
        current.data = { ...current.data, ...updates }
        return true
      }
      current = current.next
    }
    return false
  }

  // Find a todo item by ID
  find(id: string): TodoItem | null {
    let current = this.head
    while (current) {
      if (current.data.id === id) {
        return current.data
      }
      current = current.next
    }
    return null
  }

  // Convert linked list to array for easy iteration
  toArray(): TodoItem[] {
    const result: TodoItem[] = []
    let current = this.head
    while (current) {
      result.push(current.data)
      current = current.next
    }
    return result
  }

  // Get the size of the list
  getSize(): number {
    return this.size
  }

  // Check if the list is empty
  isEmpty(): boolean {
    return this.size === 0
  }

  // Clear all items from the list
  clear(): void {
    this.head = null
    this.size = 0
  }
}
