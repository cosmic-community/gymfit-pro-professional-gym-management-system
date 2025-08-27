interface StatsCardProps {
  title: string
  value: number
  total: number
  color: 'green' | 'blue' | 'purple'
}

export default function StatsCard({ title, value, total, color }: StatsCardProps) {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0
  
  const colorClasses = {
    green: 'text-green-500 bg-green-500',
    blue: 'text-primary-500 bg-primary-500',
    purple: 'text-purple-500 bg-purple-500',
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-300">{title}</h3>
        <div className={`w-3 h-3 rounded-full ${colorClasses[color].split(' ')[1]}`} />
      </div>
      
      <div className="flex items-end space-x-2">
        <span className={`text-3xl font-bold ${colorClasses[color].split(' ')[0]}`}>
          {value}
        </span>
        <span className="text-gray-400 text-sm pb-1">/ {total}</span>
      </div>
      
      <div className="mt-2 text-sm text-gray-400">
        {percentage}% of total
      </div>
    </div>
  )
}