import { MembershipPlan } from '@/types'

interface PlanCardProps {
  plan: MembershipPlan
}

export default function PlanCard({ plan }: PlanCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price)
  }

  const planColor = plan.metadata.plan_color || '#3b82f6'

  return (
    <div 
      className="card hover:scale-105 transition-all duration-300"
      style={{ borderColor: planColor + '40' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: planColor }}
        />
        {plan.metadata.plan_active && (
          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
            Active
          </span>
        )}
      </div>

      <h3 className="text-2xl font-bold text-white mb-2">{plan.metadata.plan_name}</h3>
      
      {plan.metadata.description && (
        <p className="text-gray-400 text-sm mb-4">{plan.metadata.description}</p>
      )}

      <div className="mb-6">
        <div className="text-3xl font-bold text-white">
          {formatPrice(plan.metadata.monthly_price)}
        </div>
        <div className="text-gray-400 text-sm">
          per {plan.metadata.duration_months} month{plan.metadata.duration_months > 1 ? 's' : ''}
        </div>
      </div>

      {plan.metadata.features && plan.metadata.features.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold text-white text-sm">Features:</h4>
          <ul className="space-y-1">
            {plan.metadata.features.map((feature, index) => (
              <li key={index} className="text-gray-400 text-sm flex items-center">
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-2" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}