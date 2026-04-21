import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    // Get all active and verified land listings
    const landListings = await db.landListing.findMany({
      where: {
        isActive: true,
        isVerified: true
      },
      include: {
        location: true,
        owner: {
          select: {
            name: true,
            phone: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Transform the data for the frontend
    const formattedLands = landListings.map(land => ({
      id: land.id,
      title: land.title,
      description: land.description,
      landType: land.landType,
      size: land.size,
      price: land.price,
      rentPrice: land.rentPrice,
      sizeUnit: land.sizeUnit,
      waterAvailable: land.waterAvailable,
      roadAccess: land.roadAccess,
      electricity: land.electricity,
      isActive: land.isActive,
      isVerified: land.isVerified,
      location: {
        village: land.location.village,
        district: land.location.district,
        state: land.location.state,
        pincode: land.location.pincode
      },
      owner: {
        name: land.owner.name,
        phone: land.owner.phone
      },
      createdAt: land.createdAt.toISOString()
    }))

    return NextResponse.json(formattedLands)
  } catch (error) {
    console.error('Error fetching lands:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lands' },
      { status: 500 }
    )
  }
}