# LandConnect - Virtual Land Bank Platform

![LandConnect Logo](public/logo.svg)

**LandConnect** is a comprehensive virtual land bank platform that connects farmers/landowners with users looking for land leasing, pre-locking, or partnership opportunities. Built with Next.js 16, TypeScript, and Prisma, this platform provides a seamless experience for land discovery, management, and transaction processing.

## 🌟 Features

### Core Functionality
- **Multi-Role User System**: Three-tier user roles (Farmer/User, Regular User, Admin)
- **Land Discovery & Search**: Advanced search and filtering capabilities
- **Transaction Management**: Lease requests, pre-locking, and partnership deals
- **Real-time Messaging**: Direct communication between landowners and users
- **Document Management**: Secure document upload and verification system
- **Payment Integration**: UPI-based payment processing for transactions
- **WhatsApp Integration**: Automated notifications and updates

### User Roles
- **Farmers/Landowners**: List land properties, manage deals, communicate with users
- **Users**: Discover land, request leases/partnerships, manage deals
- **Admins**: Platform management, document verification, user support

### Deal Types
- **Lease**: Long-term land rental agreements
- **Pre-locking**: Advance booking for future land use
- **Partnership**: Collaborative farming ventures with profit sharing

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- Bun (recommended) or npm
- SQLite database (included by default)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jitenkr2030/VLB.git
   cd VLB
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Add the following variables to your `.env.local`:
   ```
   DATABASE_URL="file:./db/custom.db"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   WHATSAPP_API_URL="https://your-whatsapp-api-url"
   WHATSAPP_PHONE_NUMBER="919876543210"
   WHATSAPP_API_TOKEN="your-whatsapp-api-token"
   ```

4. **Run database migrations**
   ```bash
   bun run db:push
   ```

5. **Start the development server**
   ```bash
   bun run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
VLB/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── lands/         # Land management APIs
│   │   │   ├── deals/         # Deal management APIs
│   │   │   └── whatsapp/      # WhatsApp integration
│   │   ├── auth/              # Authentication pages
│   │   ├── dashboard/         # User dashboard
│   │   ├── lands/             # Land listing pages
│   │   └── create-land/      # Land creation page
│   ├── components/            # React components
│   │   ├── ui/                # shadcn/ui components
│   │   └── layout/            # Layout components
│   ├── lib/                   # Utility libraries
│   │   ├── db.ts              # Database connection
│   │   ├── auth.ts            # NextAuth configuration
│   │   └── whatsapp.ts        # WhatsApp service
│   └── types/                 # TypeScript type definitions
├── prisma/                    # Database schema
├── public/                    # Static assets
├── examples/                  # Example implementations
└── docs/                      # Documentation
```

## 🛠 Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **Lucide Icons** - Beautiful icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma ORM** - Database ORM with SQLite
- **NextAuth.js v4** - Authentication and session management
- **Zustand** - Client-side state management
- **TanStack Query** - Server state management

### Database
- **SQLite** - Lightweight database (development)
- **Prisma Client** - Type-safe database access

## 📊 Database Schema

The platform uses a comprehensive database schema with the following main entities:

### Core Models
- **User**: User management with role-based access
- **LandListing**: Land property listings with features and location
- **Deal**: Transaction management (lease, pre-locking, partnership)
- **Agreement**: Legal agreements and contracts
- **Message**: Real-time messaging system
- **Document**: Document upload and verification
- **Payment**: Payment processing and tracking
- **Location**: Geographic data and coordinates

### Key Relationships
- Users can own multiple land listings
- Land listings can have multiple deals
- Deals include messages, agreements, and payments
- Documents are linked to users and land listings

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/user/profile` - User profile

### Land Management
- `POST /api/lands/create` - Create new land listing
- `GET /api/lands/search` - Search and filter land listings
- `GET /api/lands/my-listings` - User's land listings
- `GET /api/lands/[id]` - Get specific land listing

### Deal Management
- `POST /api/lands/[id]/deals` - Create deal request
- `GET /api/deals/my-deals` - User's deals
- `PUT /api/deals/[id]` - Update deal status

### Messaging
- `GET /api/messages/my-messages` - User messages
- `POST /api/messages/send` - Send message

### WhatsApp Integration
- `POST /api/whatsapp/send` - Send WhatsApp notifications

## 🎨 UI/UX Features

### Responsive Design
- Mobile-first approach
- Optimized for all device sizes
- Touch-friendly interactions

### User Interface
- Clean, modern design using shadcn/ui
- Consistent color scheme and typography
- Intuitive navigation and layout

### Interactive Elements
- Real-time search and filtering
- Dynamic forms with validation
- Loading states and error handling
- Toast notifications for user feedback

## 🚀 Deployment

### Development
```bash
bun run dev
```

### Production
```bash
bun run build
bun start
```

### Environment Variables
Create a `.env.local` file with the following variables:
```
DATABASE_URL="file:./db/custom.db"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret"
WHATSAPP_API_URL="https://your-whatsapp-api-url"
WHATSAPP_PHONE_NUMBER="919876543210"
WHATSAPP_API_TOKEN="your-production-token"
```

## 📱 WhatsApp Integration

The platform includes WhatsApp integration for automated notifications:

### Features
- Deal status updates
- New message notifications
- Payment confirmations
- Listing verification alerts

### Configuration
Set up environment variables for WhatsApp API:
```env
WHATSAPP_API_URL="https://api.whatsapp.com/v1/messages"
WHATSAPP_PHONE_NUMBER="919876543210"
WHATSAPP_API_TOKEN="your-api-token"
```

## 🔐 Security Features

- **Authentication**: NextAuth.js with secure session management
- **Authorization**: Role-based access control
- **Input Validation**: Comprehensive form validation
- **Rate Limiting**: API endpoint protection
- **CORS**: Proper cross-origin resource sharing configuration

## 📈 Performance Optimization

- **Next.js 16**: Latest React framework with App Router
- **Code Splitting**: Automatic code and asset optimization
- **Image Optimization**: Next.js Image component
- **Caching**: Efficient data caching strategies
- **Database Optimization**: Prisma query optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Prisma](https://prisma.io/) - Database ORM
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Lucide](https://lucide.dev/) - Icon library

## 📞 Support

For support and inquiries:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

---

**Built with ❤️ using modern web technologies**