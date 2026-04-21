'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { MapPin, Search, Filter, Eye, DollarSign, Ruler } from 'lucide-react'

interface LandListing {
  id: string
  title: string
  description?: string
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
    name: string
    phone?: string
  }
  createdAt: string
}

export default function SearchPage() {
  const [lands, setLands] = useState<LandListing[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    landType: '',
    minSize: '',
    maxSize: '',
    minPrice: '',
    maxPrice: '',
    features: [] as string[]
  })

  useEffect(() => {
    fetchLands()
  }, [])

  const fetchLands = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/lands/search')
      if (response.ok) {
        const data = await response.json()
        setLands(data)
      }
    } catch (error) {
      console.error('Error fetching lands:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredLands = lands.filter(land => {
    const matchesSearch = !searchTerm || 
      land.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      land.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      land.location.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
      land.location.district.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesLandType = !filters.landType || land.landType === filters.landType
    const matchesSize = (!filters.minSize || land.size >= parseFloat(filters.minSize)) &&
                      (!filters.maxSize || land.size <= parseFloat(filters.maxSize))
    const matchesPrice = (!filters.minPrice || land.price >= parseFloat(filters.minPrice)) &&
                        (!filters.maxPrice || land.price <= parseFloat(filters.maxPrice))
    
    const matchesFeatures = filters.features.length === 0 || 
      filters.features.every(feature => {
        switch(feature) {
          case 'water': return land.waterAvailable
          case 'road': return land.roadAccess
          case 'electricity': return land.electricity
          default: return true
        }
      })

    return matchesSearch && matchesLandType && matchesSize && matchesPrice && matchesFeatures
  })

  const toggleFeature = (feature: string) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.includes(feature) 
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }))
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">Discover Lands</h1>
            <p className="text-muted-foreground">
              Find the perfect land for your needs
            </p>
          </div>

          {/* Search and Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Search & Filter
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by location, title, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Land Type</label>
                  <Select value={filters.landType} onValueChange={(value) => setFilters(prev => ({ ...prev, landType: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All types</SelectItem>
                      <SelectItem value="AGRICULTURE">Agriculture</SelectItem>
                      <SelectItem value="RESIDENTIAL">Residential</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Size (acres)</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Min"
                      type="number"
                      value={filters.minSize}
                      onChange={(e) => setFilters(prev => ({ ...prev, minSize: e.target.value }))}
                    />
                    <Input
                      placeholder="Max"
                      type="number"
                      value={filters.maxSize}
                      onChange={(e) => setFilters(prev => ({ ...prev, maxSize: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Price (₹)</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Min"
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => setFilters(prev => ({ ...prev, minPrice: e.target.value }))}
                    />
                    <Input
                      placeholder="Max"
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Features</label>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={filters.features.includes('water') ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleFeature('water')}
                    >
                      Water
                    </Button>
                    <Button
                      variant={filters.features.includes('road') ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleFeature('road')}
                    >
                      Road
                    </Button>
                    <Button
                      variant={filters.features.includes('electricity') ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => toggleFeature('electricity')}
                    >
                      Electricity
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">
                {filteredLands.length} {filteredLands.length === 1 ? 'Land' : 'Lands'} Found
              </h2>
              <Button variant="outline" onClick={fetchLands}>
                <Filter className="h-4 w-4 mr-2" />
                Reset Filters
              </Button>
            </div>

            {loading ? (
              <div className="text-center py-8">Loading lands...</div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLands.map((land) => (
                  <Card key={land.id} className="hover:shadow-lg transition-shadow">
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
                        {land.isVerified && (
                          <Badge variant="secondary">Verified</Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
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
                        {land.waterAvailable && <Badge variant="outline">Water</Badge>}
                        {land.roadAccess && <Badge variant="outline">Road Access</Badge>}
                        {land.electricity && <Badge variant="outline">Electricity</Badge>}
                        <Badge variant={land.landType === 'AGRICULTURE' ? 'default' : 'secondary'}>
                          {land.landType}
                        </Badge>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        Listed by {land.owner.name}
                      </div>

                      <div className="flex gap-2">
                        <Button className="flex-1" asChild>
                          <a href={`/lands/${land.id}`}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </a>
                        </Button>
                        <Button variant="outline" asChild>
                          <a href={`/lands/${land.id}/contact`}>
                            Contact
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {filteredLands.length === 0 && !loading && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No lands found matching your criteria.</p>
                <Button variant="outline" className="mt-4" onClick={fetchLands}>
                  View All Lands
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}