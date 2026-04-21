import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const landId = params.id

    const land = await db.landListing.findUnique({
      where: { id: landId },
      include: {
        location: true,
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        },
        documents: {
          select: {
            id: true,
            name: true,
            type: true,
            verified: true,
            url: true
          }
        },
        deals: {
          select: {
            id: true,
            type: true,
            status: true,
            totalPrice: true,
            yearlyRent: true,
            profitShare: true,
            duration: true,
            createdAt: true
          }
        }
      }
    })

    if (!land) {
      return NextResponse.json(
        { error: 'Land not found' },
        { status: 404 }
      )
    }

    // Transform the data for the frontend
    const formattedLand = {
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
        id: land.owner.id,
        name: land.owner.name,
        email: land.owner.email,
        phone: land.owner.phone
      },
      createdAt: land.createdAt.toISOString(),
      photos: land.photos ? land.photos.split(',') : [],
      documents: land.documents,
      deals: land.deals
    }

    return NextResponse.json(formattedLand)
  } catch (error) {
    console.error('Error fetching land:', error)
    return NextResponse.json(
      { error: 'Failed to fetch land' },
      { status: 500 }
    )
  }
}