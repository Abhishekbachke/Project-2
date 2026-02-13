# Invoice App - Complete Setup Guide

## Quick Start

### 1. Backend Setup (Server)

```bash
cd server

# Install dependencies
npm install

# Create .env file with database configuration
# DATABASE_URL="postgresql://user:password@localhost:5432/invoice_db"

# Run Prisma migrations
npm run prisma:migrate

# Seed sample data
npm run seed

# Start development server
npm run dev
```

Backend will be available at: `http://localhost:5000`

### 2. Frontend Setup (Client)

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## Database Setup

Make sure PostgreSQL is installed and running:

```bash
# Create database
createdb invoice_db

# Or if using PostgreSQL user password:
createdb -U postgres invoice_db
```

Update `server/.env` with your database credentials:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/invoice_db"
NODE_ENV="development"
PORT=5000
CLIENT_URL="http://localhost:5173"
```

## Testing the Application

1. Open browser: `http://localhost:5173`
2. Navigate to an invoice: `http://localhost:5173/invoices/1`
3. View invoice details
4. Add a payment using the "Add Payment" button
5. Watch the balance due update automatically

## Sample Data

The seed script creates 3 sample invoices:
- **INV-001**: Acme Corporation - $8,000 (DRAFT)
- **INV-002**: Tech Startup Inc. - $13,800 (DRAFT)
- **INV-003**: Global Enterprises Ltd. - $5,000 (PAID)

Run seed after migrations:
```bash
npm run seed
```

## Key Features Working

✅ Invoice listing and viewing
✅ Line items with calculations
✅ Total amounts and balance tracking
✅ Payment recording with validation
✅ Automatic status updates
✅ No overpayment allowed
✅ Responsive UI with Tailwind CSS
✅ Error handling and validation

## API Routes

```
GET    /api/invoices
GET    /api/invoices/:id
POST   /api/invoices
POST   /api/invoices/:id/payments
GET    /api/invoices/:id/payments
DELETE /api/invoices/:invoiceId/payments/:paymentId
POST   /api/invoices/:id/archive
POST   /api/invoices/:id/restore
```

## Troubleshooting

- **Database connection error**: Ensure PostgreSQL is running and `.env` has correct credentials
- **Port already in use**: Change PORT in `.env` or vite config
- **Module not found**: Run `npm install` in both server and client directories
- **CORS errors**: Verify `CLIENT_URL` in backend `.env` matches frontend port

Enjoy your Invoice App! 🚀
