// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Member interface
export interface Member extends CosmicObject {
  type: 'members';
  metadata: {
    full_name: string;
    email: string;
    phone: string;
    date_of_birth?: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    membership_plan?: MembershipPlan;
    join_date: string;
    membership_status: {
      key: 'active' | 'expired' | 'suspended';
      value: 'Active' | 'Expired' | 'Suspended';
    };
    emergency_contact_name?: string;
    emergency_contact_phone?: string;
  };
}

// Membership Plan interface
export interface MembershipPlan extends CosmicObject {
  type: 'membership-plans';
  metadata: {
    plan_name: string;
    description?: string;
    monthly_price: number;
    duration_months: number;
    features: string[];
    plan_color?: string;
    plan_active: boolean;
  };
}

// Equipment interface
export interface Equipment extends CosmicObject {
  type: 'equipment';
  metadata: {
    equipment_name: string;
    equipment_photo?: {
      url: string;
      imgix_url: string;
    };
    category: {
      key: 'cardio' | 'strength' | 'free_weights' | 'functional';
      value: 'Cardio' | 'Strength Training' | 'Free Weights' | 'Functional Training';
    };
    brand?: string;
    model?: string;
    purchase_date?: string;
    status: 'Operational' | 'Under Maintenance' | 'Out of Order';
    location?: string;
    last_maintenance?: string;
    notes?: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}

// Type literals
export type MembershipStatus = 'Active' | 'Expired' | 'Suspended';
export type EquipmentStatus = 'Operational' | 'Under Maintenance' | 'Out of Order';
export type EquipmentCategory = 'Cardio' | 'Strength Training' | 'Free Weights' | 'Functional Training';

// Type guards
export function isMember(obj: CosmicObject): obj is Member {
  return obj.type === 'members';
}

export function isEquipment(obj: CosmicObject): obj is Equipment {
  return obj.type === 'equipment';
}

export function isMembershipPlan(obj: CosmicObject): obj is MembershipPlan {
  return obj.type === 'membership-plans';
}