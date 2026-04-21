'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { MapPin, Upload, Plus, X } from 'lucide-react'

interface FormData {
  title: string
  description: string
  landType: 'AGRICULTURE' | 'RESIDENTIAL'
  size: string
  sizeUnit: string
  price: string
  rentPrice: string
  village: string
  district: string
  state: string
  pincode: string
  waterAvailable: boolean
  roadAccess: boolean
  electricity: boolean
  photos: string[]
}

export default function CreateLandPage() {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    landType: 'AGRICULTURE',
    size: '',
    sizeUnit: 'acre',
    price: '',
    rentPrice: '',
    village: '',
    district: '',
    state: '',
    pincode: '',
    waterAvailable: false,
    roadAccess: false,
    electricity: false,
    photos: []
  })
  
  const [loading, setLoading] = useState(false)
  const [photoFiles, setPhotoFiles] = useState<File[]>([])

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setPhotoFiles(prev => [...prev, ...files])
    
    // Create URLs for preview
    const urls = files.map(file => URL.createObjectURL(file))
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, ...urls]
    }))
  }

  const removePhoto = (index: number) => {
    setPhotoFiles(prev => prev.filter((_, i) => i !== index))
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/lands/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          size: parseFloat(formData.size),
          price: parseFloat(formData.price),
          rentPrice: formData.rentPrice ? parseFloat(formData.rentPrice) : null,
        }),
      })

      if (response.ok) {
        alert('Land listing created successfully!')
        // Redirect to dashboard or search page
        window.location.href = '/search'
      } else {
        const error = await response.json()
        alert(`Error: ${error.message || 'Failed to create listing'}`)
      }
    } catch (error) {
      console.error('Error creating land listing:', error)
      alert('Failed to create land listing')
    } finally {
      setLoading(false)
    }
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold">List Your Land</h1>
              <p className="text-muted-foreground">
                Create a listing for your agricultural or residential property
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                  <CardDescription>
                    Enter the basic details about your land
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Title *</label>
                    <Input
                      placeholder="e.g., Prime Agricultural Land Near Highway"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Description *</label>
                    <Textarea
                      placeholder="Describe your land, soil quality, current usage, etc."
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Land Type *</label>
                      <Select value={formData.landType} onValueChange={(value) => handleInputChange('landType', value as 'AGRICULTURE' | 'RESIDENTIAL')}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="AGRICULTURE">Agricultural</SelectItem>
                          <SelectItem value="RESIDENTIAL">Residential</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Size Unit *</label>
                      <Select value={formData.sizeUnit} onValueChange={(value) => handleInputChange('sizeUnit', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="acre">Acre</SelectItem>
                          <SelectItem value="decimal">Decimal</SelectItem>
                          <SelectItem value="hectare">Hectare</SelectItem>
                          <SelectItem value="sqft">Square Feet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Size *</label>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="e.g., 5.5"
                        value={formData.size}
                        onChange={(e) => handleInputChange('size', e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Total Price (₹) *</label>
                      <Input
                        type="number"
                        placeholder="e.g., 500000"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Yearly Rent (₹) - Optional</label>
                    <Input
                      type="number"
                      placeholder="e.g., 25000"
                      value={formData.rentPrice}
                      onChange={(e) => handleInputChange('rentPrice', e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Location Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Location Information
                  </CardTitle>
                  <CardDescription>
                    Enter the exact location details of your land
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Village *</label>
                      <Input
                        placeholder="Village name"
                        value={formData.village}
                        onChange={(e) => handleInputChange('village', e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">District *</label>
                      <Input
                        placeholder="District name"
                        value={formData.district}
                        onChange={(e) => handleInputChange('district', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">State *</label>
                      <Input
                        placeholder="State name"
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Pincode *</label>
                      <Input
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={(e) => handleInputChange('pincode', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Available Features</CardTitle>
                  <CardDescription>
                    Select the features available at your land
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.waterAvailable}
                        onChange={(e) => handleInputChange('waterAvailable', e.target.checked)}
                        className="rounded"
                      />
                      <span>Water Available</span>
                    </label>

                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.roadAccess}
                        onChange={(e) => handleInputChange('roadAccess', e.target.checked)}
                        className="rounded"
                      />
                      <span>Road Access</span>
                    </label>

                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.electricity}
                        onChange={(e) => handleInputChange('electricity', e.target.checked)}
                        className="rounded"
                      />
                      <span>Electricity</span>
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Photo Upload */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    Photos
                  </CardTitle>
                  <CardDescription>
                    Upload photos of your land (maximum 5 photos)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload">
                      <Button variant="outline" className="cursor-pointer" asChild>
                        <span className="flex items-center gap-2">
                          <Plus className="h-4 w-4" />
                          Upload Photos
                        </span>
                      </Button>
                    </label>
                  </div>

                  {formData.photos.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {formData.photos.map((photo, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={photo}
                            alt={`Land photo ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {photoFiles.length >= 5 && (
                    <p className="text-sm text-muted-foreground">
                      Maximum 5 photos allowed
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <Button type="button" variant="outline">
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Creating...' : 'Create Listing'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}