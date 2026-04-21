import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Get user's land listings
    const landListings = await db.landListing.findMany({
      where: {
        ownerId: session.user.id
      },
      include: {
        location: true,
        deals: {
          select: {
            id: true,
            type: true,
            status: true,
            createdAt: true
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
      landType: land.landType,
      size: land.size,
      price: land.price,
      location: {
        village: land.location.village,
        district: land.location.district
      },
      isActive: land.isActive,
      isVerified: land.isVerified,
      createdAt: land.createdAt.toISOString(),
      deals: land.deals
    }))

    return NextResponse.json(formattedLands)
  } catch (error) {
    console.error('Error fetching user land listings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch land listings' },
      { status: 500 }
    )
  }
}