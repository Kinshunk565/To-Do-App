"use client"

import type { TodoItem } from "@/lib/linked-list"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface TodoItemProps {
  todo: TodoItem
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TodoItemComponent({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <Card className="p-4 transition-all duration-200 hover:shadow-md">
      <div className="flex items-center gap-3">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={() => onToggle(todo.id)}
          className="data-[state=checked]:bg-secondary data-[state=checked]:border-secondary"
        />
        <span className={cn("flex-1 text-sm leading-relaxed", todo.completed && "line-through text-muted-foreground")}>
          {todo.text}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(todo.id)}
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  )
}
