import { getMembers } from '@/lib/cosmic'
import { Member } from '@/types'
import MemberCard from '@/components/MemberCard'

export default async function MembersPage() {
  const members = await getMembers() as Member[]

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Members</h1>
        <p className="text-gray-400 text-lg">
          Manage all gym members and their membership information
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      {members.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No members found.</p>
        </div>
      )}
    </div>
  )
}