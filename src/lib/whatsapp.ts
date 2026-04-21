import { formatIndianPhoneNumber } from '@/app/api/whatsapp/send/route'

export interface WhatsAppNotification {
  to: string
  message: string
  template?: string
}

export class WhatsAppService {
  private static instance: WhatsAppService

  static getInstance(): WhatsAppService {
    if (!WhatsAppService.instance) {
      WhatsAppService.instance = new WhatsAppService()
    }
    return WhatsAppService.instance
  }

  async sendNotification(notification: WhatsAppNotification): Promise<{
    success: boolean
    messageId?: string
    error?: string
  }> {
    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(notification),
      })

      const data = await response.json()

      if (data.success) {
        return {
          success: true,
          messageId: data.messageId
        }
      } else {
        return {
          success: false,
          error: data.error || 'Failed to send WhatsApp message'
        }
      }
    } catch (error) {
      console.error('WhatsApp notification error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  }

  // Predefined notification templates
  static templates = {
    newDealRequest: (landTitle: string, userName: string, dealType: string) => 
      `New ${dealType} request for "${landTitle}" from ${userName}. Please check your dashboard to review.`,

    dealAccepted: (landTitle: string, userName: string, dealType: string) =>
      `Congratulations! Your ${dealType} request for "${landTitle}" has been accepted by ${userName}. Please check your dashboard for next steps.`,

    dealRejected: (landTitle: string, userName: string, dealType: string) =>
      `Your ${dealType} request for "${landTitle}" has been rejected by ${userName}. Please check your dashboard for more details.`,

    newMessage: (senderName: string, landTitle?: string) =>
      `You have a new message from ${senderName}${landTitle ? ` regarding "${landTitle}"` : ''}. Please check your messages.`,

    listingCreated: (landTitle: string) =>
      `Your land listing "${landTitle}" has been created successfully. It will be verified by our team within 24 hours.`,

    listingVerified: (landTitle: string) =>
      `Great news! Your land listing "${landTitle}" has been verified and is now live on the platform.`,

    paymentReceived: (amount: string, landTitle: string) =>
      `Payment of ₹${amount} has been received for "${landTitle}". Please check your dashboard for details.`,

    reminder: (message: string) =>
      `Reminder: ${message}`
  }
}