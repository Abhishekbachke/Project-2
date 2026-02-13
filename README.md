# Invoice App

A full-stack invoice management application built with **Node.js (Express)**, **React (Vite)**, **Tailwind CSS**, and **PostgreSQL**.

## Features

✨ **Core Features**
- View invoice details with line items
- Track payments on invoices
- Automatic status updates (DRAFT → PAID)
- Prevent overpayment
- Clean, modern UI with Tailwind CSS
- Responsive design for all devices
- Full validation and error handling
- Archive/restore invoices

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Prisma ORM** - Database ORM
- **PostgreSQL** - Database
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Project Structure

```
invoice-app/
├── server/
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   ├── src/
│   │   ├── controllers/        # Business logic
│   │   ├── routes/             # API routes
│   │   ├── middleware/         # Custom middleware
│   │   ├── utils/              # Utilities & validation
│   │   ├── app.js              # Express app
│   │   └── server.js           # Server startup
│   ├── package.json
│   .env                        # DB connection & config
│
├── client/
│   ├── src/
│   │   ├── pages/              # React pages
│   │   ├── components/         # React components
│   │   ├── api/                # API utilities
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── tailwind.config.js
│
└── README.md
```

## Database Schema

### Invoice
- `id` - Auto-increment primary key
- `invoiceNumber` - Unique invoice identifier
- `customerName` - Customer name
- `issueDate` - Issue date
- `dueDate` - Due date
- `status` - DRAFT or PAID
- `total` - Total amount
- `amountPaid` - Amount paid so far
- `balanceDue` - Remaining balance
- `isArchived` - Archive status
- Relations: lineItems, payments

### LineItem
- `id` - Auto-increment primary key
- `invoiceId` - Foreign key to Invoice
- `description` - Item description
- `quantity` - Quantity
- `unitPrice` - Price per unit
- `lineTotal` - Calculated: quantity × unitPrice

### Payment
- `id` - Auto-increment primary key
- `invoiceId` - Foreign key to Invoice
- `amount` - Payment amount
- `paymentDate` - Date of payment

## API Endpoints

### Invoices
```
GET    /api/invoices              # List all invoices
GET    /api/invoices/:id          # Get invoice details
POST   /api/invoices              # Create invoice
PUT    /api/invoices/:id/line-items  # Update line items
POST   /api/invoices/:id/archive  # Archive invoice
POST   /api/invoices/:id/restore  # Restore invoice
```

### Payments
```
POST   /api/invoices/:id/payments              # Record payment
GET    /api/invoices/:id/payments              # Get all payments
DELETE /api/invoices/:invoiceId/payments/:paymentId  # Delete payment
```

## Business Rules

1. **Line Total**: Automatically calculated as `quantity × unitPrice`
2. **Invoice Total**: Sum of all line items
3. **Balance Due**: `total - amountPaid`
4. **No Overpayment**: Payment amount cannot exceed balance due
5. **Auto Status Update**: When balance due reaches 0, status automatically changes to PAID

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- PostgreSQL (v12+)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure database connection in `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/invoice_db"
   NODE_ENV="development"
   PORT=5000
   CLIENT_URL="http://localhost:5173"
   ```

4. Create PostgreSQL database:
   ```bash
   createdb invoice_db
   ```

5. Run Prisma migrations:
   ```bash
   npm run prisma:migrate
   ```

6. Seed sample data (optional):
   ```bash
   npm run seed
   ```

7. Start the server:
   ```bash
   npm run dev
   ```

   Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

   Frontend runs on `http://localhost:5173`

## Usage

### Create an Invoice
```bash
curl -X POST http://localhost:5000/api/invoices \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceNumber": "INV-001",
    "customerName": "Acme Corp",
    "issueDate": "2024-01-01",
    "dueDate": "2024-02-01",
    "lineItems": [
      {
        "description": "Service",
        "quantity": 10,
        "unitPrice": 100
      }
    ]
  }'
```

### Record Payment
```bash
curl -X POST http://localhost:5000/api/invoices/1/payments \
  -H "Content-Type: application/json" \
  -d '{"amount": 500}'
```

### View Invoice Details
Navigate to `http://localhost:5173/invoices/1` in your browser.

## Frontend Pages

### Invoice Details Page (`/invoices/:id`)
Displays:
- **Header Section**: Invoice number, customer name, status badge, dates
- **Line Items Table**: Description, quantity, unit price, line total
- **Totals Section**: Total, amount paid, balance due
- **Payments Section**: Payment history and add payment form

## Error Handling

The application includes comprehensive error handling:
- Input validation
- HTTP status codes
- User-friendly error messages
- Try-catch blocks in async operations
- Form validation feedback

## Styling

- **Tailwind CSS** for utility-first styling
- Clean, modern design with professional color scheme
- Responsive grid layouts
- Smooth transitions and hover effects
- Status badges with color coding
- Mobile-friendly card-based layout

## Development

### Run Both Servers
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

### Build for Production

Backend:
```bash
# Backend runs as-is in production
npm start
```

Frontend:
```bash
npm run build
npm run preview
```

## Environment Variables

### Server (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)
- `CLIENT_URL` - Frontend URL for CORS

## Future Enhancements

- Authentication & authorization
- Multiple invoice export formats (PDF, Excel)
- Invoice templates
- Recurring invoices
- Invoice search and filtering
- Payment reminders
- Invoice analytics dashboard
- Multi-currency support
- Document storage

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Verify database exists: `createdb invoice_db`

### CORS Errors
- Verify `CLIENT_URL` matches frontend port
- Check CORS configuration in `app.js`

### Port Already in Use
- Change `PORT` in `.env` (backend)
- Change port in `vite.config.js` (frontend)

## License

MIT

## Support

For issues and questions, please create an issue in the repository.

---

**Made with ❤️ using Node.js, React, and Tailwind CSS**
# Project-2
