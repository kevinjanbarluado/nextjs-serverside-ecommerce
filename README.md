# Next.js Server-Side E-Commerce

![Preview](docs/images/preview.png)

A modern e-commerce Product Listing Page (PLP) built with Next.js 15, TypeScript, and Tailwind CSS. Features advanced filtering, sorting, search functionality, and interactive product galleries.

## Features

- **Product Listing Page** - Display products with images, names, prices, and ratings
- **Advanced Filtering** - Filter by category, brand, price range, and rating
- **Smart Sorting** - Sort by price, rating, name, and popularity
- **Real-time Search** - Search products with instant results
- **Interactive Gallery** - Clickable image thumbnails on product detail pages
- **Responsive Design** - Mobile-first design with scroll-to-top button
- **Docker Support** - Both development and production Docker configurations

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Source**: [DummyJSON API](https://dummyjson.com)
- **Containerization**: Docker & Docker Compose

## Docker Setup (Recommended)

### Prerequisites
- Docker
- Docker Compose

**No Node.js installation required!** Everything runs in Docker containers.

### Development Mode (Hot Reload)

For development with instant changes and hot reload:

```bash
# Start development server with hot reload
docker-compose -f docker-compose.dev.yml up -d --build

# View logs
docker-compose -f docker-compose.dev.yml logs -f

# Stop development server
docker-compose -f docker-compose.dev.yml down
```

**Access**: http://localhost:3000
- Changes reflect immediately
- Hot reload enabled
- Full development features

### Production Mode

For production-ready deployment:

```bash
# Start production server
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop production server
docker-compose down
```

**Access**: http://localhost:3000
- Optimized build
- Production-ready
- Smaller bundle size

## Local Development (Alternative)

If you prefer to run locally without Docker:

### Prerequisites
- Node.js 18+
- npm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

**Access**: http://localhost:3000


## Key Features Explained

### Filtering System
- **Categories**: Filter by product categories
- **Brands**: Filter by product brands
- **Price Range**: Set minimum and maximum price
- **Rating**: Filter by minimum star rating

### Sorting Options
- **Price**: Low to High / High to Low
- **Rating**: Highest to Lowest
- **Name**: A to Z / Z to A
- **Popularity**: Based on stock levels

### Interactive Elements
- **Image Gallery**: Click thumbnails to change main product image
- **Mobile Scroll-to-Top**: Floating button for easy navigation
- **Responsive Cards**: Clean, modern product card design

## Configuration

### Environment Variables
No environment variables required - uses public DummyJSON API.

### Docker Configuration
- **Development**: `docker-compose.dev.yml` - Hot reload enabled
- **Production**: `docker-compose.yml` - Optimized build

## Mobile Features

- **Responsive Design**: Works on all screen sizes
- **Touch-Friendly**: Optimized for mobile interactions
- **Scroll-to-Top**: Floating button for easy navigation
- **Single-Line Titles**: Clean, readable product names

## Deployment

### Docker Deployment
```bash
# Build and deploy
docker-compose up -d --build

# Scale for production
docker-compose up -d --scale app=3
```

### Vercel Deployment
```bash
# Deploy to Vercel
vercel --prod
```

## Performance

- **Static Generation**: Pre-rendered pages for better performance
- **Image Optimization**: Next.js Image component with lazy loading
- **Bundle Optimization**: Tree-shaking and code splitting
- **Docker Optimization**: Multi-stage builds for smaller images

## Disclaimer

This project is a demonstration e-commerce application built to showcase technical skills in building a modern Product Listing Page using Next.js, TypeScript, and Docker.
