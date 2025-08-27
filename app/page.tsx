import { getMembers, getMembershipPlans, getEquipment } from '@/lib/cosmic'
import { Member, MembershipPlan, Equipment } from '@/types'
import MemberCard from '@/components/MemberCard'
import PlanCard from '@/components/PlanCard'
import EquipmentCard from '@/components/EquipmentCard'
import StatsCard from '@/components/StatsCard'
import Link from 'next/link'

export default async function Home() {
  const [members, membershipPlans, equipment] = await Promise.all([
    getMembers(),
    getMembershipPlans(),
    getEquipment()
  ])

  const membersData = members as Member[]
  const plansData = membershipPlans as MembershipPlan[]
  const equipmentData = equipment as Equipment[]

  // Calculate stats
  const activeMembers = membersData.filter(m => m.metadata.membership_status.key === 'active').length
  const operationalEquipment = equipmentData.filter(e => e.metadata.status === 'Operational').length
  const activePlans = plansData.filter(p => p.metadata.plan_active).length

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">
          GymFit Pro
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Professional gym management system for tracking members, equipment, and membership plans
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatsCard
          title="Active Members"
          value={activeMembers}
          total={membersData.length}
          color="green"
        />
        <StatsCard
          title="Operational Equipment"
          value={operationalEquipment}
          total={equipmentData.length}
          color="blue"
        />
        <StatsCard
          title="Active Plans"
          value={activePlans}
          total={plansData.length}
          color="purple"
        />
      </div>

      {/* Members Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Members</h2>
          <Link href="/members" className="btn btn-primary">
            View All Members
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {membersData.slice(0, 6).map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Membership Plans Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Membership Plans</h2>
          <Link href="/plans" className="btn btn-primary">
            View All Plans
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plansData.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </section>

      {/* Equipment Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Equipment</h2>
          <Link href="/equipment" className="btn btn-primary">
            View All Equipment
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipmentData.slice(0, 6).map((item) => (
            <EquipmentCard key={item.id} equipment={item} />
          ))}
        </div>
      </section>
    </div>
  )
}