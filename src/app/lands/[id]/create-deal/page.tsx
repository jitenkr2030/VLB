'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, DollarSign, Calendar, Users } from 'lucide-react'

interface LandDetail {
  id: string
  title: string
  landType: 'AGRICULTURE' | 'RESIDENTIAL'
  size: number
  price: number
  rentPrice?: number
  location: {
    village: string
    district: string
    state: string
  }
  owner: {
    name: string
    phone?: string
  }
}

interface FormData {
  dealType: 'LEASE' | 'ADVANCE_LOCK' | 'PARTNERSHIP'
  totalPrice?: string
  yearlyRent?: string
  advanceAmount?: string
  profitShare?: string
  duration?: string
  startDate?: string
  endDate?: string
  message: string
}

export default function CreateDealPage() {
  const params = useParams()
  const landId = params.id as string
  const [dealType, setDealType] = useState<'LEASE' | 'ADVANCE_LOCK' | 'PARTNERSHIP'>('LEASE')
  const [land, setLand] = useState<LandDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    dealType: 'LEASE',
    totalPrice: '',
    yearlyRent: '',
    advanceAmount: '',
    profitShare: '',
    duration: '',
    startDate: '',
    endDate: '',
    message: ''
  })

  useEffect(() => {
    fetchLandDetail()
  }, [landId])

  const fetchLandDetail = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/lands/${landId}`)
      if (response.ok) {
        const data = await response.json()
        setLand(data)
      }
    } catch (error) {
      console.error('Error fetching land detail:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch(`/api/lands/${landId}/deals`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          totalPrice: formData.totalPrice ? parseFloat(formData.totalPrice) : undefined,
          yearlyRent: formData.yearlyRent ? parseFloat(formData.yearlyRent) : undefined,
          advanceAmount: formData.advanceAmount ? parseFloat(formData.advanceAmount) : undefined,
          profitShare: formData.profitShare ? parseFloat(formData.profitShare) : undefined,
          duration: formData.duration ? parseInt(formData.duration) : undefined,
        }),
      })

      if (response.ok) {
        alert('Deal request submitted successfully!')
        window.location.href = `/lands/${landId}`
      } else {
        const error = await response.json()
        alert(`Error: ${error.message || 'Failed to create deal'}`)
      }
    } catch (error) {
      console.error('Error creating deal:', error)
      alert('Failed to create deal')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </MainLayout>
    )
  }

  if (!land) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Land not found</div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-4">
            <Button variant="ghost" asChild>
              <a href={`/lands/${landId}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Land
              </a>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Create Deal Request</h1>
              <p className="text-muted-foreground">
                For: {land.title} in {land.location.village}, {land.location.district}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Deal Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Deal Type</CardTitle>
                <CardDescription>
                  Select the type of deal you want to propose
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Card 
                    className={`cursor-pointer transition-all ${
                      dealType === 'LEASE' ? 'ring-2 ring-primary' : 'hover:shadow-md'
                    }`}
                    onClick={() => setDealType('LEASE')}
                  >
                    <CardHeader className="text-center">
                      <CardTitle className="text-lg">Lease</CardTitle>
                      <CardDescription>
                        Rent the land for a specific period
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card 
                    className={`cursor-pointer transition-all ${
                      dealType === 'ADVANCE_LOCK' ? 'ring-2 ring-primary' : 'hover:shadow-md'
                    }`}
                    onClick={() => setDealType('ADVANCE_LOCK')}
                  >
                    <CardHeader className="text-center">
                      <CardTitle className="text-lg">Advance Lock</CardTitle>
                      <CardDescription>
                        Lock the land with advance payment
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  <Card 
                    className={`cursor-pointer transition-all ${
                      dealType === 'PARTNERSHIP' ? 'ring-2 ring-primary' : 'hover:shadow-md'
                    }`}
                    onClick={() => setDealType('PARTNERSHIP')}
                  >
                    <CardHeader className="text-center">
                      <CardTitle className="text-lg">Partnership</CardTitle>
                      <CardDescription>
                        Partner for farming or development
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </CardContent>
            </Card>

            {/* Deal Details */}
            <Card>
              <CardHeader>
                <CardTitle>Deal Details</CardTitle>
                <CardDescription>
                  {dealType === 'LEASE' && 'Enter lease terms and rental amount'}
                  {dealType === 'ADVANCE_LOCK' && 'Enter advance payment and lock period'}
                  {dealType === 'PARTNERSHIP' && 'Enter partnership terms and profit share'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dealType === 'LEASE' && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Duration (years) *</label>
                        <Input
                          type="number"
                          placeholder="e.g., 3"
                          value={formData.duration}
                          onChange={(e) => handleInputChange('duration', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Yearly Rent (₹) *</label>
                        <Input
                          type="number"
                          placeholder="e.g., 25000"
                          value={formData.yearlyRent}
                          onChange={(e) => handleInputChange('yearlyRent', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Start Date *</label>
                      <Input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange('startDate', e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}

                {dealType === 'ADVANCE_LOCK' && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Advance Amount (₹) *</label>
                        <Input
                          type="number"
                          placeholder="e.g., 100000"
                          value={formData.advanceAmount}
                          onChange={(e) => handleInputChange('advanceAmount', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Lock Period (months) *</label>
                        <Input
                          type="number"
                          placeholder="e.g., 6"
                          value={formData.duration}
                          onChange={(e) => handleInputChange('duration', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Total Price (₹) *</label>
                      <Input
                        type="number"
                        placeholder="e.g., 500000"
                        value={formData.totalPrice}
                        onChange={(e) => handleInputChange('totalPrice', e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}

                {dealType === 'PARTNERSHIP' && (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Investment (₹) *</label>
                        <Input
                          type="number"
                          placeholder="e.g., 200000"
                          value={formData.totalPrice}
                          onChange={(e) => handleInputChange('totalPrice', e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Profit Share (%) *</label>
                        <Input
                          type="number"
                          placeholder="e.g., 30"
                          value={formData.profitShare}
                          onChange={(e) => handleInputChange('profitShare', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Partnership Duration (years) *</label>
                      <Input
                        type="number"
                        placeholder="e.g., 5"
                        value={formData.duration}
                        onChange={(e) => handleInputChange('duration', e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="text-sm font-medium mb-2 block">Message to Owner *</label>
                  <Textarea
                    placeholder="Explain why you're interested in this deal and any additional terms..."
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    rows={4}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Deal Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Land:</span>
                  <span>{land.title}</span>
                </div>
                <div className="flex justify-between">
                  <span>Deal Type:</span>
                  <Badge variant="secondary">{dealType}</Badge>
                </div>
                {dealType === 'LEASE' && formData.yearlyRent && (
                  <div className="flex justify-between">
                    <span>Yearly Rent:</span>
                    <span>₹{parseFloat(formData.yearlyRent).toLocaleString()}</span>
                  </div>
                )}
                {dealType === 'ADVANCE_LOCK' && formData.advanceAmount && (
                  <div className="flex justify-between">
                    <span>Advance Amount:</span>
                    <span>₹{parseFloat(formData.advanceAmount).toLocaleString()}</span>
                  </div>
                )}
                {dealType === 'PARTNERSHIP' && formData.profitShare && (
                  <div className="flex justify-between">
                    <span>Profit Share:</span>
                    <span>{formData.profitShare}%</span>
                  </div>
                )}
                {formData.duration && (
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{formData.duration} {formData.duration === '1' ? 'year' : 'years'}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline">
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Deal Request'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  )
}