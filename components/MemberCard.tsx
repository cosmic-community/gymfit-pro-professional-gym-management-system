import { Member } from '@/types'

interface MemberCardProps {
  member: Member
}

export default function MemberCard({ member }: MemberCardProps) {
  const statusClass = member.metadata.membership_status.key === 'active' 
    ? 'status-active' 
    : member.metadata.membership_status.key === 'expired' 
    ? 'status-expired' 
    : 'status-suspended'

  return (
    <div className="card hover:border-primary-500 transition-all duration-200">
      <div className="flex items-center space-x-4 mb-4">
        {member.metadata.profile_photo ? (
          <img
            src={`${member.metadata.profile_photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={member.metadata.full_name}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
            <span className="text-xl font-semibold text-gray-300">
              {member.metadata.full_name.charAt(0)}
            </span>
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white">{member.metadata.full_name}</h3>
          <p className="text-gray-400 text-sm">{member.metadata.email}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Status</span>
          <span className={`status-badge ${statusClass}`}>
            {member.metadata.membership_status.value}
          </span>
        </div>
        
        {member.metadata.membership_plan && (
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Plan</span>
            <span className="text-white text-sm font-medium">
              {member.metadata.membership_plan.metadata.plan_name}
            </span>
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Join Date</span>
          <span className="text-white text-sm">
            {new Date(member.metadata.join_date).toLocaleDateString()}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Phone</span>
          <span className="text-white text-sm">{member.metadata.phone}</span>
        </div>
      </div>
    </div>
  )
}