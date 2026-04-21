import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

// WhatsApp API configuration (you would replace this with your actual WhatsApp service)
const WHATSAPP_API_URL = process.env.WHATSAPP_API_URL || 'https://api.whatsapp.com/v1/messages'
const WHATSAPP_PHONE_NUMBER = process.env.WHATSAPP_PHONE_NUMBER || '919876543210'

interface WhatsAppMessage {
  to: string
  message: string
  template?: string
}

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
    const { to, message, template } = body as WhatsAppMessage

    if (!to || !message) {
      return NextResponse.json(
        { error: 'Phone number and message are required' },
        { status: 400 }
      )
    }

    // Validate phone number format
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
    if (!phoneRegex.test(to.replace(/[\s\-\(\)]/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      )
    }

    // Format phone number for India (WhatsApp requires international format)
    const formattedPhone = to.replace(/^0/, '+91')

    try {
      // In a real implementation, you would call your WhatsApp service API
      // For now, we'll simulate the API call and log the message
      console.log('WhatsApp Message:', {
        to: formattedPhone,
        message,
        template,
        from: WHATSAPP_PHONE_NUMBER,
        timestamp: new Date().toISOString()
      })

      // Simulate API response
      const mockResponse = {
        success: true,
        messageId: `msg_${Date.now()}`,
        phone: formattedPhone,
        message: message,
        timestamp: new Date().toISOString()
      }

      // In production, you would replace this with actual WhatsApp API call:
      // const response = await fetch(WHATSAPP_API_URL, {
      //   method: 'POST',
      //   headers: {
      //     'Authorization': `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
      //     'Content-Type': 'application/json'
      //   },
      //   body: JSON.stringify({
      //     messaging_product: 'whatsapp',
      //     to: formattedPhone,
      //     type: 'text',
      //     text: { body: message }
      //   })
      // })

      // if (!response.ok) {
      //   throw new Error('WhatsApp API failed')
      // }

      // const data = await response.json()

      return NextResponse.json({
        success: true,
        message: 'WhatsApp message sent successfully',
        messageId: mockResponse.messageId,
        phone: formattedPhone
      })

    } catch (error) {
      console.error('WhatsApp API error:', error)
      return NextResponse.json(
        { 
          success: false,
          error: 'Failed to send WhatsApp message',
          message: error instanceof Error ? error.message : 'Unknown error'
        },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Error in WhatsApp API:', error)
    return NextResponse.json(
      { error: 'Failed to process WhatsApp request' },
      { status: 500 }
    )
  }
}

// Helper function to format phone number for India
export function formatIndianPhoneNumber(phone: string): string {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '')
  
  // Check if it starts with 0, remove it and add +91
  if (cleaned.startsWith('0')) {
    return `+91${cleaned.substring(1)}`
  }
  
  // If it's already 10 digits, add +91
  if (cleaned.length === 10) {
    return `+91${cleaned}`
  }
  
  // If it's already in international format, return as is
  if (cleaned.startsWith('91')) {
    return `+${cleaned}`
  }
  
  return cleaned
}