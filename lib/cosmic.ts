import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all members
export async function getMembers() {
  try {
    const response = await cosmic.objects
      .find({ type: 'members' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch members');
  }
}

// Fetch all membership plans
export async function getMembershipPlans() {
  try {
    const response = await cosmic.objects
      .find({ type: 'membership-plans' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch membership plans');
  }
}

// Fetch all equipment
export async function getEquipment() {
  try {
    const response = await cosmic.objects
      .find({ type: 'equipment' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch equipment');
  }
}

// Fetch equipment by category
export async function getEquipmentByCategory(category: string) {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'equipment',
        'metadata.category.key': category
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch equipment by category');
  }
}

// Fetch active membership plans
export async function getActiveMembershipPlans() {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'membership-plans',
        'metadata.plan_active': true
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch active membership plans');
  }
}