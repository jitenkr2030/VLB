import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Map, Users, TrendingUp, Shield } from 'lucide-react'

export default function Home() {
  return (
    <MainLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight lg:text-6xl">
              LandConnect
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              भूमि खरीदने की बजाय जमीन discover + control + manage करें
              <br />
              <span className="text-lg">India's premier land management platform</span>
            </p>
          </div>
          <div className="flex justify-center space-x-4">
            <Button size="lg" asChild>
              <a href="/auth/signup">Get Started</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/search">Browse Lands</a>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="text-center">
              <Map className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Land Discovery</CardTitle>
              <CardDescription>
                Discover agricultural and residential lands with advanced filtering
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Smart Deals</CardTitle>
              <CardDescription>
                Create lease, advance lock, and partnership deals with ease
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Investment Tracking</CardTitle>
              <CardDescription>
                Track land value growth and calculate ROI
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-2" />
              <CardTitle>Secure Agreements</CardTitle>
              <CardDescription>
                Generate legally binding agreements automatically
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* User Types Section */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Who Are You?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">👨‍🌾</span>
                  <span>Farmer</span>
                </CardTitle>
                <CardDescription>
                  List your lands, manage deals, and track earnings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <a href="/farmer/dashboard">Farmer Dashboard</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">👨‍💻</span>
                  <span>User</span>
                </CardTitle>
                <CardDescription>
                  Discover lands, create deals, and manage investments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <a href="/dashboard">User Dashboard</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">🛠️</span>
                  <span>Admin</span>
                </CardTitle>
                <CardDescription>
                  Manage verifications, users, and platform analytics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <a href="/admin/dashboard">Admin Panel</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-4 bg-muted rounded-lg p-8">
          <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
          <p className="text-muted-foreground">
            Join thousands of users managing their land intelligently
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" asChild>
              <a href="/auth/signup">Create Account</a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/auth/signin">Sign In</a>
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}