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

    // Get user's deals (both as owner and as user)
    const deals = await db.deal.findMany({
      where: {
        OR: [
          { landOwnerId: session.user.id },
          { userId: session.user.id }
        ]
      },
      include: {
        landListing: {
          select: {
            id: true,
            title: true,
            landType: true,
            size: true,
            location: {
              village: true,
              district: true
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Transform the data for the frontend
    const formattedDeals = deals.map(deal => ({
      id: deal.id,
      type: deal.type,
      status: deal.status,
      totalPrice: deal.totalPrice,
      yearlyRent: deal.yearlyRent,
      profitShare: deal.profitShare,
      duration: deal.duration,
      landListing: deal.landListing,
      landLocation: deal.landListing.location,
      createdAt: deal.createdAt.toISOString(),
      message: deal.message
    }))

    return NextResponse.json(formattedDeals)
  } catch (error) {
    console.error('Error fetching user deals:', error)
    return NextResponse.json(
      { error: 'Failed to fetch deals' },
      { status: 500 }
    )
  }
}