# 🏕️ CampHub Backend API

RESTful API untuk CampHub - Platform sewa perlengkapan outdoor terpercaya. Dibangun dengan Laravel 11 + MySQL.

## 🚀 Tech Stack

- **Framework**: Laravel 11
- **PHP**: 8.2+
- **Database**: MySQL 8.0
- **Authentication**: Laravel Sanctum (JWT)
- **Deployment**: Docker + Podman Compose
- **Testing**: PHPUnit

## 📁 Project Structure

```
app/
├── Http/
│   └── Controllers/
│       ├── AuthController.php
│       ├── BankAccountController.php
│       ├── BrandController.php
│       ├── BundleController.php
│       ├── CategoryController.php
│       ├── CouponController.php
│       ├── InventoryMovementController.php
│       ├── ItemController.php
│       ├── PaymentController.php
│       ├── RentalController.php
│       └── ReservationController.php
├── Models/
│   ├── BankAccount.php
│   ├── Brand.php
│   ├── Bundle.php
│   ├── BundleItem.php
│   ├── Category.php
│   ├── Coupon.php
│   ├── InventoryMovement.php
│   ├── Item.php
│   ├── Payment.php
│   ├── Rental.php
│   ├── RentalCoupon.php
│   ├── RentalItem.php
│   ├── Reservation.php
│   └── User.php
├── Providers/
│   ├── AppServiceProvider.php
│   └── AuthServiceProvider.php
└── ...

database/
├── migrations/           # 16 migration files
├── seeders/             # 17 seeder files
└── factories/

routes/
├── api.php              # API routes
├── web.php
└── console.php

config/
├── database.php
├── auth.php
├── sanctum.php
└── ...
```

## 📦 Installation

### Via Docker (Recommended)

```bash
cd podman

# Start containers
podman-compose up -d

# Install dependencies
podman-compose exec backend composer install

# Generate key
podman-compose exec backend php artisan key:generate

# Run migrations & seeders
podman-compose exec backend php artisan migrate:fresh --seed

# Check container status
podman-compose ps
```

### Manual Installation

```bash
cd be

# Install dependencies
composer install

# Copy environment
cp .env.example .env

# Generate key
php artisan key:generate

# Configure database di .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=camphub
DB_USERNAME=root
DB_PASSWORD=

# Run migrations
php artisan migrate:fresh --seed

# Start server
php artisan serve --port=8301
```

## 🔧 Environment Variables

```bash
APP_NAME=CampHub
APP_ENV=local
APP_KEY=base64:...
APP_DEBUG=true
APP_URL=http://localhost:8301

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=outdoorrentdb
DB_USERNAME=outdoorrent
DB_PASSWORD=password123

SANCTUM_STATEFUL_DOMAINS=localhost,localhost:3000,127.0.0.1:3000
SESSION_DRIVER=cookie
```

## 🗄️ Database Schema

### 16 Tables

1. **users** - User accounts (admin, customer)
2. **categories** - Item categories
3. **brands** - Product brands
4. **items** - Rental items
5. **bundles** - Product bundles
6. **bundle_items** - Items dalam bundle
7. **rentals** - Rental transactions
8. **rental_items** - Items dalam rental
9. **coupons** - Discount coupons
10. **rental_coupons** - Coupons applied to rentals
11. **payments** - Payment transactions
12. **bank_accounts** - Payment bank accounts
13. **reservations** - Item reservations
14. **inventory_movements** - Stock movements
15. **personal_access_tokens** - Sanctum tokens
16. **cache**, **jobs** - Laravel system tables

### 17 Seeders (154+ Records)

```bash
# Seed data includes:
- 3 Users (admin, customer)
- 5 Brands
- 5 Categories
- 15 Items
- 3 Bundles + items
- 5 Coupons
- 3 Bank Accounts
- 5 Rentals + items
- 5 Payments
- 3 Reservations
- 5 Inventory Movements
```

## 🛣️ API Routes

### Authentication
```
POST   /api/v1/login          # Login
POST   /api/v1/register       # Register
POST   /api/v1/logout         # Logout
GET    /api/v1/me             # Current user
```

### Items
```
GET    /api/v1/items                    # List items
GET    /api/v1/items/uuid/{uuid}        # Get by UUID
POST   /api/v1/items                    # Create
PUT    /api/v1/items/uuid/{uuid}        # Update
DELETE /api/v1/items/uuid/{uuid}        # Delete
```

### Categories
```
GET    /api/v1/categories               # List
GET    /api/v1/categories/uuid/{uuid}   # Get by UUID
POST   /api/v1/categories               # Create
PUT    /api/v1/categories/uuid/{uuid}   # Update
DELETE /api/v1/categories/uuid/{uuid}   # Delete
```

### Brands
```
GET    /api/v1/brands                   # List
GET    /api/v1/brands/uuid/{uuid}       # Get by UUID
POST   /api/v1/brands                   # Create
PUT    /api/v1/brands/uuid/{uuid}       # Update
DELETE /api/v1/brands/uuid/{uuid}       # Delete
```

### Rentals
```
GET    /api/v1/rentals                  # List
GET    /api/v1/rentals/uuid/{uuid}      # Get by UUID
POST   /api/v1/rentals                  # Create
PUT    /api/v1/rentals/uuid/{uuid}      # Update status
DELETE /api/v1/rentals/uuid/{uuid}      # Delete
```

### Payments
```
GET    /api/v1/payments                 # List
GET    /api/v1/payments/uuid/{uuid}     # Get by UUID
POST   /api/v1/payments                 # Create + upload proof
PUT    /api/v1/payments/uuid/{uuid}     # Update status
DELETE /api/v1/payments/uuid/{uuid}     # Delete
```

### Bundles
```
GET    /api/v1/bundles                  # List
GET    /api/v1/bundles/{uuid}           # Get by UUID
POST   /api/v1/bundles                  # Create
PUT    /api/v1/bundles/{uuid}           # Update
DELETE /api/v1/bundles/{uuid}           # Delete
POST   /api/v1/bundles/{uuid}/items     # Add items
DELETE /api/v1/bundles/{uuid}/items/{id} # Remove item
```

### Coupons
```
GET    /api/v1/coupons                  # List
GET    /api/v1/coupons/{id}             # Get by ID
POST   /api/v1/coupons                  # Create
PUT    /api/v1/coupons/{id}             # Update
DELETE /api/v1/coupons/{id}             # Delete
POST   /api/v1/coupons/check            # Validate coupon
```

### Bank Accounts
```
GET    /api/v1/bank-accounts            # List
POST   /api/v1/bank-accounts            # Create
PUT    /api/v1/bank-accounts/uuid/{uuid} # Update
DELETE /api/v1/bank-accounts/uuid/{uuid} # Delete
```

### Reservations
```
GET    /api/v1/reservations             # List
POST   /api/v1/reservations             # Create
PUT    /api/v1/reservations/uuid/{uuid} # Update
DELETE /api/v1/reservations/uuid/{uuid} # Delete
```

### Inventory Movements
```
GET    /api/v1/inventory-movements      # List
POST   /api/v1/inventory-movements      # Create
```

### Users
```
GET    /api/v1/users                    # List
GET    /api/v1/users/uuid/{uuid}        # Get by UUID
```

## 🔐 Authentication

Menggunakan Laravel Sanctum dengan JWT tokens:

```bash
# Login request
POST /api/v1/login
{
  "email": "admin@example.com",
  "password": "password"
}

# Response
{
  "success": true,
  "message": "Login successful",
  "token": "1|xyz...",
  "user": {
    "id": 1,
    "uuid": "...",
    "name": "Admin",
    "email": "admin@example.com"
  }
}

# Authenticated requests
Authorization: Bearer 1|xyz...
```

## 🧪 Testing

```bash
# Run all tests
php artisan test

# Run specific test
php artisan test --filter=ItemTest

# With coverage
php artisan test --coverage
```

## 📝 API Response Format

Success:
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

Error:
```json
{
  "success": false,
  "message": "Error message",
  "errors": {...}
}
```

## 🚢 Deployment

### Docker Compose

```yaml
services:
  backend:
    build: ./backend
    ports:
      - "8301:80"
    environment:
      - DB_HOST=mysql
      - DB_DATABASE=outdoorrentdb
    volumes:
      - ./be:/var/www/html

  mysql:
    image: mysql:8.0
    ports:
      - "3306:3306"
    environment:
      MYSQL_DATABASE: outdoorrentdb
      MYSQL_USER: outdoorrent
      MYSQL_PASSWORD: password123
```

### Production

```bash
# Optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Migrations
php artisan migrate --force

# Set permissions
chmod -R 775 storage bootstrap/cache
```

## 📊 Database Maintenance

```bash
# Reset database
php artisan migrate:fresh --seed

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Check database connection
php artisan db:show

# View migrations status
php artisan migrate:status
```

## 🛡️ Security

- CORS configured untuk frontend
- Sanctum token authentication
- CSRF protection
- SQL injection prevention (Eloquent ORM)
- Input validation & sanitization
- Rate limiting on API routes

## 📄 License

MIT License

## 👥 Authors

- **CampHub Team** - [GitHub](https://github.com/fakhirula/camphub)

---

Built with ❤️ using Laravel 11
