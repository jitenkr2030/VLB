'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MapPin, DollarSign, Ruler, Phone, Mail, Calendar, Eye, MessageSquare } from 'lucide-react'

interface LandDetail {
  id: string
  title: string
  description: string
  landType: 'AGRICULTURE' | 'RESIDENTIAL'
  size: number
  price: number
  rentPrice?: number
  sizeUnit: string
  waterAvailable: boolean
  roadAccess: boolean
  electricity: boolean
  isActive: boolean
  isVerified: boolean
  location: {
    village: string
    district: string
    state: string
    pincode: string
  }
  owner: {
    id: string
    name: string
    email?: string
    phone?: string
  }
  createdAt: string
  photos: string[]
  documents: Array<{
    id: string
    name: string
    type: string
    verified: boolean
    url: string
  }>
  deals: Array<{
    id: string
    type: 'LEASE' | 'ADVANCE_LOCK' | 'PARTNERSHIP'
    status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED'
    totalPrice?: number
    yearlyRent?: number
    profitShare?: number
    duration?: number
    createdAt: string
  }>
}

export default function LandDetailPage() {
  const params = useParams()
  const landId = params.id as string
  const [land, setLand] = useState<LandDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('details')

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
      } else {
        console.error('Failed to fetch land detail')
      }
    } catch (error) {
      console.error('Error fetching land detail:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleContactOwner = () => {
    // This would typically open a chat interface or WhatsApp
    alert(`Contacting ${land?.owner.name}... This would open WhatsApp chat.`)
  }

  const handleCreateDeal = (dealType: 'LEASE' | 'ADVANCE_LOCK' | 'PARTNERSHIP') => {
    // Navigate to deal creation page
    window.location.href = `/lands/${landId}/create-deal?type=${dealType}`
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading land details...</div>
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
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold">{land.title}</h1>
                <p className="text-muted-foreground">
                  Listed on {new Date(land.createdAt).toLocaleDateString()}
                </p>
              </div>
              {land.isVerified && (
                <Badge variant="secondary">Verified</Badge>
              )}
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="owner">Owner Info</TabsTrigger>
              <TabsTrigger value="deals">Deals</TabsTrigger>
            </TabsList>

            {/* Details Tab */}
            <TabsContent value="details" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Basic Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4" />
                        <span>{land.size} {land.sizeUnit}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span>₹{land.price.toLocaleString()}</span>
                      </div>
                      {land.rentPrice && (
                        <div className="flex items-center gap-2 text-green-600">
                          <DollarSign className="h-4 w-4" />
                          <span>₹{land.rentPrice.toLocaleString()}/year</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {land.waterAvailable && <Badge variant="outline">Water Available</Badge>}
                      {land.roadAccess && <Badge variant="outline">Road Access</Badge>}
                      {land.electricity && <Badge variant="outline">Electricity</Badge>}
                      <Badge variant={land.landType === 'AGRICULTURE' ? 'default' : 'secondary'}>
                        {land.landType}
                      </Badge>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Description</h4>
                      <p className="text-sm text-muted-foreground">{land.description}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Location */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Location
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Address</h4>
                      <p className="text-sm text-muted-foreground">
                        {land.location.village}, {land.location.district}<br />
                        {land.location.state} - {land.location.pincode}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Contact</h4>
                      <div className="space-y-2">
                        {land.owner.phone && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-4 w-4" />
                            <span>{land.owner.phone}</span>
                          </div>
                        )}
                        {land.owner.email && (
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4" />
                            <span>{land.owner.email}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button className="w-full" onClick={handleContactOwner}>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Contact Owner
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Photos */}
              {land.photos.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Photos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {land.photos.map((photo, index) => (
                        <div key={index} className="aspect-square rounded-lg overflow-hidden">
                          <img
                            src={photo}
                            alt={`Land photo ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Documents */}
              {land.documents.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {land.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-2 border rounded">
                          <div>
                            <span className="font-medium">{doc.name}</span>
                            <Badge variant={doc.verified ? 'default' : 'secondary'} className="ml-2">
                              {doc.verified ? 'Verified' : 'Pending'}
                            </Badge>
                          </div>
                          {doc.url && (
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Owner Info Tab */}
            <TabsContent value="owner" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Owner Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium">Name</h4>
                      <p className="text-muted-foreground">{land.owner.name}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Member Since</h4>
                      <p className="text-muted-foreground">{new Date(land.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {land.owner.phone && (
                    <div>
                      <h4 className="font-medium">Phone</h4>
                      <p className="text-muted-foreground">{land.owner.phone}</p>
                    </div>
                  )}

                  {land.owner.email && (
                    <div>
                      <h4 className="font-medium">Email</h4>
                      <p className="text-muted-foreground">{land.owner.email}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button onClick={handleContactOwner}>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Contact via WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Deals Tab */}
            <TabsContent value="deals" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Create Deal</CardTitle>
                  <CardDescription>
                    Choose the type of deal you want to create with this land
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleCreateDeal('LEASE')}>
                      <CardHeader className="text-center">
                        <CardTitle className="text-lg">Lease</CardTitle>
                        <CardDescription>
                          Rent the land for a specific period
                        </CardDescription>
                      </CardHeader>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleCreateDeal('ADVANCE_LOCK')}>
                      <CardHeader className="text-center">
                        <CardTitle className="text-lg">Advance Lock</CardTitle>
                        <CardDescription>
                          Lock the land with advance payment
                        </CardDescription>
                      </CardHeader>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleCreateDeal('PARTNERSHIP')}>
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

              {/* Existing Deals */}
              {land.deals.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Existing Deals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {land.deals.map((deal) => (
                        <div key={deal.id} className="flex items-center justify-between p-4 border rounded">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium capitalize">{deal.type.replace('_', ' ')}</span>
                              <Badge variant={
                                deal.status === 'PENDING' ? 'secondary' :
                                deal.status === 'ACCEPTED' ? 'default' :
                                deal.status === 'REJECTED' ? 'destructive' : 'outline'
                              }>
                                {deal.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Created on {new Date(deal.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  )
}