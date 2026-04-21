'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MapPin, DollarSign, TrendingUp, MessageSquare, Eye, Plus, Clock } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  role: 'FARMER' | 'USER' | 'ADMIN'
}

interface LandListing {
  id: string
  title: string
  landType: 'AGRICULTURE' | 'RESIDENTIAL'
  size: number
  price: number
  location: {
    village: string
    district: string
  }
  isActive: boolean
  isVerified: boolean
  createdAt: string
  deals: Array<{
    id: string
    type: string
    status: string
    createdAt: string
  }>
}

interface Deal {
  id: string
  type: 'LEASE' | 'ADVANCE_LOCK' | 'PARTNERSHIP'
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED'
  totalPrice?: number
  yearlyRent?: number
  profitShare?: number
  duration?: number
  landListing: {
    id: string
    title: string
    landType: 'AGRICULTURE' | 'RESIDENTIAL'
    size: number
    location: {
      village: string
      district: string
    }
  }
  createdAt: string
  message: string
}

interface Message {
  id: string
  content: string
  type: 'text' | 'image' | 'document'
  sender: {
    name: string
  }
  createdAt: string
  deal?: {
    id: string
    type: string
    status: string
  }
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [landListings, setLandListings] = useState<LandListing[]>([])
  const [deals, setDeals] = useState<Deal[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Get user info
      const userResponse = await fetch('/api/user/profile')
      if (userResponse.ok) {
        const userData = await userResponse.json()
        setUser(userData)
      }

      // Get user's land listings
      const landsResponse = await fetch('/api/lands/my-listings')
      if (landsResponse.ok) {
        const landsData = await landsResponse.json()
        setLandListings(landsData)
      }

      // Get user's deals
      const dealsResponse = await fetch('/api/deals/my-deals')
      if (dealsResponse.ok) {
        const dealsData = await dealsResponse.json()
        setDeals(dealsData)
      }

      // Get messages
      const messagesResponse = await fetch('/api/messages/my-messages')
      if (messagesResponse.ok) {
        const messagesData = await messagesResponse.json()
        setMessages(messagesData)
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'secondary'
      case 'ACCEPTED': return 'default'
      case 'REJECTED': return 'destructive'
      case 'COMPLETED': return 'outline'
      case 'CANCELLED': return 'destructive'
      default: return 'secondary'
    }
  }

  const getStats = () => {
    const totalLands = landListings.length
    const activeLands = landListings.filter(land => land.isActive).length
    const pendingDeals = deals.filter(deal => deal.status === 'PENDING').length
    const acceptedDeals = deals.filter(deal => deal.status === 'ACCEPTED').length
    const totalMessages = messages.length

    return {
      totalLands,
      activeLands,
      pendingDeals,
      acceptedDeals,
      totalMessages
    }
  }

  const stats = getStats()

  if (loading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading dashboard...</div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back, {user?.name}!
              </p>
            </div>
            <Button asChild>
              <a href="/create-land">
                <Plus className="h-4 w-4 mr-2" />
                List New Land
              </a>
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{stats.totalLands}</CardTitle>
                <CardDescription>Total Lands</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{stats.activeLands}</CardTitle>
                <CardDescription>Active Listings</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{stats.pendingDeals}</CardTitle>
                <CardDescription>Pending Deals</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{stats.acceptedDeals}</CardTitle>
                <CardDescription>Accepted Deals</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{stats.totalMessages}</CardTitle>
                <CardDescription>Messages</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="lands">My Lands</TabsTrigger>
              <TabsTrigger value="deals">My Deals</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {deals.slice(0, 5).map(deal => (
                      <div key={deal.id} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <p className="font-medium text-sm">{deal.landListing.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {deal.type} • {new Date(deal.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={getStatusColor(deal.status)}>
                          {deal.status}
                        </Badge>
                      </div>
                    ))}
                    {deals.length === 0 && (
                      <p className="text-sm text-muted-foreground">No recent activity</p>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full" asChild>
                      <a href="/search">Browse Lands</a>
                    </Button>
                    <Button variant="outline" className="w-full" asChild>
                      <a href="/create-land">List New Land</a>
                    </Button>
                    <Button variant="outline" className="w-full" asChild>
                      <a href="/dashboard/deals">View All Deals</a>
                    </Button>
                    <Button variant="outline" className="w-full" asChild>
                      <a href="/dashboard/messages">Messages</a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* My Lands Tab */}
            <TabsContent value="lands" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">My Land Listings</h2>
                <Button asChild>
                  <a href="/create-land">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Land
                  </a>
                </Button>
              </div>

              {landListings.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {landListings.map(land => (
                    <Card key={land.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{land.title}</CardTitle>
                            <CardDescription className="mt-2">
                              <div className="flex items-center gap-1 text-sm">
                                <MapPin className="h-4 w-4" />
                                {land.location.village}, {land.location.district}
                              </div>
                            </CardDescription>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            {land.isVerified && (
                              <Badge variant="secondary">Verified</Badge>
                            )}
                            <Badge variant={land.isActive ? 'default' : 'secondary'}>
                              {land.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            <span>{land.size} acres</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4" />
                            <span>₹{land.price.toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          Listed on {new Date(land.createdAt).toLocaleDateString()}
                        </div>

                        <div className="text-sm text-muted-foreground">
                          {land.deals.length} {land.deals.length === 1 ? 'deal' : 'deals'}
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <a href={`/lands/${land.id}`}>View</a>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <a href={`/lands/${land.id}/edit`}>Edit</a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You haven't listed any lands yet.</p>
                    <Button asChild>
                      <a href="/create-land">List Your First Land</a>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* My Deals Tab */}
            <TabsContent value="deals" className="space-y-6">
              <h2 className="text-xl font-semibold">My Deals</h2>

              {deals.length > 0 ? (
                <div className="space-y-4">
                  {deals.map(deal => (
                    <Card key={deal.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{deal.landListing.title}</CardTitle>
                            <CardDescription className="mt-2">
                              {deal.landLocation.village}, {deal.landLocation.district}
                            </CardDescription>
                          </div>
                          <Badge variant={getStatusColor(deal.status)}>
                            {deal.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Type:</span> {deal.type}
                          </div>
                          <div>
                            <span className="font-medium">Duration:</span> {deal.duration} years
                          </div>
                          {deal.yearlyRent && (
                            <div className="text-green-600">
                              <span className="font-medium">Rent:</span> ₹{deal.yearlyRent.toLocaleString()}/year
                            </div>
                          )}
                          {deal.profitShare && (
                            <div className="text-blue-600">
                              <span className="font-medium">Profit Share:</span> {deal.profitShare}%
                            </div>
                          )}
                        </div>

                        <div className="text-sm text-muted-foreground">
                          Created on {new Date(deal.createdAt).toLocaleDateString()}
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <a href={`/deals/${deal.id}`}>View Details</a>
                          </Button>
                          {deal.status === 'PENDING' && (
                            <Button variant="outline" size="sm">
                              <MessageSquare className="h-4 w-4 mr-2" />
                              Contact
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You don't have any deals yet.</p>
                    <Button asChild>
                      <a href="/search">Browse Lands to Find Deals</a>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Messages Tab */}
            <TabsContent value="messages" className="space-y-6">
              <h2 className="text-xl font-semibold">Messages</h2>

              {messages.length > 0 ? (
                <div className="space-y-4">
                  {messages.map(message => (
                    <Card key={message.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">From: {message.sender.name}</CardTitle>
                            <CardDescription className="mt-2">
                              {message.type === 'text' ? 'Text message' : 
                               message.type === 'image' ? 'Image' : 'Document'}
                              {message.deal && (
                                <span className="ml-2">• Deal: {message.deal.type}</span>
                              )}
                            </CardDescription>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(message.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm">{message.content}</p>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Reply
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You don't have any messages yet.</p>
                    <p className="text-sm text-muted-foreground">
                      Messages will appear here when you communicate with other users.
                    </p>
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