import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const landId = params.id
    const body = await request.json()
    const {
      dealType,
      totalPrice,
      yearlyRent,
      advanceAmount,
      profitShare,
      duration,
      startDate,
      endDate,
      message
    } = body

    // Validate required fields
    if (!dealType || !duration || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get the land listing
    const landListing = await db.landListing.findUnique({
      where: { id: landId }
    })

    if (!landListing) {
      return NextResponse.json(
        { error: 'Land not found' },
        { status: 404 }
      )
    }

    // Check if user is trying to make a deal with their own land
    if (landListing.ownerId === session.user.id) {
      return NextResponse.json(
        { error: 'You cannot create a deal for your own land' },
        { status: 400 }
      )
    }

    // Create the deal
    const deal = await db.deal.create({
      data: {
        type: dealType,
        status: 'PENDING',
        totalPrice,
        yearlyRent,
        advanceAmount,
        profitShare,
        duration: parseInt(duration),
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        landOwnerId: landListing.ownerId,
        userId: session.user.id,
        landListingId: landId,
        message
      }
    })

    // Create initial agreement (will be filled later)
    await db.agreement.create({
      data: {
        type: dealType === 'LEASE' ? 'LEASE' : 'PARTNERSHIP',
        content: 'Agreement will be generated upon deal acceptance',
        landOwnerId: landListing.ownerId,
        userId: session.user.id,
        dealId: deal.id
      }
    })

    return NextResponse.json({
      message: 'Deal request created successfully',
      deal: {
        id: deal.id,
        type: deal.type,
        status: deal.status,
        createdAt: deal.createdAt.toISOString()
      }
    })
  } catch (error) {
    console.error('Error creating deal:', error)
    return NextResponse.json(
      { error: 'Failed to create deal' },
      { status: 500 }
    )
  }
}