import { Equipment } from '@/types'

interface EquipmentCardProps {
  equipment: Equipment
}

export default function EquipmentCard({ equipment }: EquipmentCardProps) {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Operational':
        return 'status-operational'
      case 'Under Maintenance':
        return 'status-maintenance'
      case 'Out of Order':
        return 'status-out-of-order'
      default:
        return 'status-operational'
    }
  }

  return (
    <div className="card hover:border-primary-500 transition-all duration-200">
      {equipment.metadata.equipment_photo && (
        <div className="mb-4">
          <img
            src={`${equipment.metadata.equipment_photo.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
            alt={equipment.metadata.equipment_name}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      )}

      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-semibold text-white">
            {equipment.metadata.equipment_name}
          </h3>
          <span className={`status-badge ${getStatusClass(equipment.metadata.status)}`}>
            {equipment.metadata.status}
          </span>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Category</span>
            <span className="text-white">{equipment.metadata.category.value}</span>
          </div>
          
          {equipment.metadata.brand && (
            <div className="flex justify-between">
              <span className="text-gray-400">Brand</span>
              <span className="text-white">{equipment.metadata.brand}</span>
            </div>
          )}
          
          {equipment.metadata.model && (
            <div className="flex justify-between">
              <span className="text-gray-400">Model</span>
              <span className="text-white">{equipment.metadata.model}</span>
            </div>
          )}
          
          {equipment.metadata.location && (
            <div className="flex justify-between">
              <span className="text-gray-400">Location</span>
              <span className="text-white">{equipment.metadata.location}</span>
            </div>
          )}
          
          {equipment.metadata.last_maintenance && (
            <div className="flex justify-between">
              <span className="text-gray-400">Last Maintenance</span>
              <span className="text-white">
                {new Date(equipment.metadata.last_maintenance).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        {equipment.metadata.notes && (
          <div className="pt-2 border-t border-gray-700">
            <p className="text-gray-400 text-sm">{equipment.metadata.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}