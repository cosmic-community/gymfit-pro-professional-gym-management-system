import { getEquipment } from '@/lib/cosmic'
import { Equipment } from '@/types'
import EquipmentCard from '@/components/EquipmentCard'
import CategoryFilter from '@/components/CategoryFilter'

export default async function EquipmentPage() {
  const equipment = await getEquipment() as Equipment[]

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Equipment</h1>
        <p className="text-gray-400 text-lg">
          Monitor and manage all gym equipment with real-time status updates
        </p>
      </div>

      <CategoryFilter />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipment.map((item) => (
          <EquipmentCard key={item.id} equipment={item} />
        ))}
      </div>

      {equipment.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No equipment found.</p>
        </div>
      )}
    </div>
  )
}