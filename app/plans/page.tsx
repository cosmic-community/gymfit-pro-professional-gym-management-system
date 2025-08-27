import { getMembershipPlans } from '@/lib/cosmic'
import { MembershipPlan } from '@/types'
import PlanCard from '@/components/PlanCard'

export default async function PlansPage() {
  const plans = await getMembershipPlans() as MembershipPlan[]

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Membership Plans</h1>
        <p className="text-gray-400 text-lg">
          Choose the perfect membership plan for your fitness journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>

      {plans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No membership plans found.</p>
        </div>
      )}
    </div>
  )
}