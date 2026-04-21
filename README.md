# LandConnect - Virtual Land Bank Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

LandConnect is a comprehensive virtual land bank platform designed to help farmers list their land properties and enable users to discover, lease, or collaborate with landowners. This platform serves as a digital intermediary for land discovery, control, and management without facilitating actual land purchases.

## 🌟 Features

### Core Functionality
- **Three-Tier User System**: Farmers/Landowners, Regular Users, and Admins
- **Land Listing Management**: Create, search, and filter land properties
- **Deal Management**: Lease requests, advance lock options, and partnership proposals
- **Automated Agreements**: Digital contract generation and management
- **Payment Integration**: Secure payment processing for transactions
- **WhatsApp Integration**: Real-time notifications and communication
- **Document Verification**: Land title verification and document management

### User Roles
- **👨‍🌾 Farmer/Landowner**: List land properties, manage deals, and communicate with users
- **👤 Regular User**: Discover land, create deal requests, and manage partnerships
- **👨‍💼 Admin**: Platform management, verification, and oversight

### Deal Types
- **Lease**: Long-term land rental agreements
- **Advance Lock**: Pre-booking land for future use
- **Partnership**: Collaborative farming ventures

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- SQLite (for development)
- WhatsApp Business API account (for notifications)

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
   
   Add the following to your `.env.local` file:
   ```env
   DATABASE_URL="file:./db/custom.db"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-nextauth-secret"
   WHATSAPP_API_URL="https://your-whatsapp-api-url"
   WHATSAPP_PHONE_NUMBER="919876543210"
   WHATSAPP_API_TOKEN="your-whatsapp-api-token"
   ```

4. **Set up the database**
   ```bash
   bun run db:push
   ```

5. **Run the development server**
   ```bash
   bun run dev
   # or
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000) in your browser**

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
│   │   ├── dashboard/         # User dashboards
│   │   ├── lands/             # Land listing pages
│   │   └── create-land/      # Land creation page
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   └── layout/           # Layout components
│   ├── lib/                  # Utility libraries
│   │   ├── auth.ts          # Authentication configuration
│   │   ├── db.ts            # Database connection
│   │   └── whatsapp.ts      # WhatsApp service
│   └── types/               # TypeScript type definitions
├── prisma/                  # Database schema
├── public/                 # Static assets
└── examples/               # Example implementations
```

## 🛠 Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Modern React component library
- **Lucide Icons** - Beautiful icons

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma ORM** - Database ORM with SQLite
- **NextAuth.js v4** - Authentication and session management
- **Zustand** - Client state management
- **TanStack Query** - Server state management

### Infrastructure
- **SQLite** - Database for development
- **Caddy** - Reverse proxy and gateway
- **WebSocket** - Real-time communication

## 📊 Database Schema

The platform uses a comprehensive database schema with the following main entities:

### Core Models
- **User**: Three-tier user system (Farmer, User, Admin)
- **LandListing**: Property listings with detailed information
- **Deal**: Lease, advance lock, and partnership agreements
- **Agreement**: Automated contract generation
- **Message**: Communication between users
- **Document**: Document verification and management
- **Payment**: Transaction processing

### Key Features
- **Location Management**: Village, district, state with coordinates
- **Land Types**: Agriculture and residential properties
- **Deal Status Tracking**: Pending, Accepted, Rejected, Completed, Cancelled
- **Verification System**: Document verification workflow

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/user/profile` - User profile

### Land Management
- `POST /api/lands/create` - Create land listing
- `GET /api/lands/search` - Search and filter lands
- `GET /api/lands/my-listings` - User's land listings
- `GET /api/lands/[id]` - Get specific land listing

### Deal Management
- `POST /api/deals/create` - Create deal request
- `GET /api/deals/my-deals` - User's deals
- `PUT /api/deals/[id]/status` - Update deal status

### Communication
- `POST /api/messages/send` - Send message
- `GET /api/messages/my-messages` - User's messages

### WhatsApp Integration
- `POST /api/whatsapp/send` - Send WhatsApp notification

## 📱 User Interface

### Dashboard Features
- **Farmer Dashboard**: Land listings, deal management, earnings overview
- **User Dashboard**: Saved lands, active deals, partnership opportunities
- **Admin Dashboard**: User management, verification queue, platform analytics

### Key Components
- **Land Cards**: Rich property information with images
- **Deal Request Forms**: Customized deal creation
- **Message System**: Real-time communication
- **Notification System**: WhatsApp and in-app notifications

## 🔒 Security Features

- **Authentication**: NextAuth.js with JWT tokens
- **Authorization**: Role-based access control
- **Data Validation**: Comprehensive input validation
- **File Upload**: Secure image and document handling
- **Rate Limiting**: API endpoint protection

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
Required environment variables for production:
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="your-production-url"
NEXTAUTH_SECRET="your-nextauth-secret"
WHATSAPP_API_URL="your-whatsapp-api-url"
WHATSAPP_PHONE_NUMBER="your-whatsapp-phone"
WHATSAPP_API_TOKEN="your-whatsapp-api-token"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Prisma](https://prisma.io/) for the excellent ORM
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Email: support@landconnect.com
- WhatsApp: +91 98765 43210

## 🔮 Future Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Integration with government land records
- [ ] AI-powered land recommendations
- [ ] Blockchain-based smart contracts
- [ ] Real-time land mapping
- [ ] Weather and crop data integration