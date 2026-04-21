import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      title,
      description,
      landType,
      size,
      sizeUnit,
      price,
      rentPrice,
      village,
      district,
      state,
      pincode,
      waterAvailable,
      roadAccess,
      electricity,
      photos = []
    } = body

    // Validate required fields
    if (!title || !description || !landType || !size || !price || 
        !village || !district || !state || !pincode) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create location first
    const location = await db.location.create({
      data: {
        village,
        district,
        state,
        pincode
      }
    })

    // Create land listing
    const landListing = await db.landListing.create({
      data: {
        title,
        description,
        landType,
        size: parseFloat(size),
        sizeUnit,
        price: parseFloat(price),
        rentPrice: rentPrice ? parseFloat(rentPrice) : null,
        waterAvailable: Boolean(waterAvailable),
        roadAccess: Boolean(roadAccess),
        electricity: Boolean(electricity),
        locationId: location.id,
        ownerId: session.user.id,
        isActive: true,
        isVerified: false, // Will be verified by admin
        photos: photos.join(','), // Store as comma-separated URLs
        documentUrls: '' // Will be updated when documents are uploaded
      }
    })

    // Create initial document for land ownership verification
    await db.document.create({
      data: {
        name: 'Land Ownership Document',
        type: 'LAND_TITLE',
        url: '', // Will be updated when document is uploaded
        verified: false,
        userId: session.user.id,
        landListingId: landListing.id
      }
    })

    return NextResponse.json({
      message: 'Land listing created successfully',
      landListing: {
        id: landListing.id,
        title: landListing.title,
        location: {
          village: location.village,
          district: location.district,
          state: location.state
        }
      }
    })
  } catch (error) {
    console.error('Error creating land listing:', error)
    return NextResponse.json(
      { error: 'Failed to create land listing' },
      { status: 500 }
    )
  }
}