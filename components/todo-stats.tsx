interface TodoStatsProps {
  total: number
  completed: number
  pending: number
}

export function TodoStats({ total, completed, pending }: TodoStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="text-center">
        <div className="text-2xl font-bold text-primary">{total}</div>
        <div className="text-sm text-muted-foreground">Total</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-secondary">{completed}</div>
        <div className="text-sm text-muted-foreground">Completed</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-accent">{pending}</div>
        <div className="text-sm text-muted-foreground">Pending</div>
      </div>
    </div>
  )
}
