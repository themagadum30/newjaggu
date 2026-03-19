# TasteBits - QR Code Setup Guide

## Overview
Each table in your restaurant needs a unique QR code that links to the ordering page with the table identifier.

## QR Code URL Format

For production, each QR code should point to:
```
https://your-domain.com/?table=table-X
```

Replace `X` with the actual table number (e.g., `table-1`, `table-2`, etc.).

## How to Generate QR Codes

### Option 1: Online QR Code Generators (Recommended)
1. Visit a free QR code generator like:
   - https://www.qr-code-generator.com/
   - https://www.qrcode-monkey.com/
   - https://goqr.me/

2. For each table, create a QR code with the URL:
   - Table 1: `https://your-domain.com/?table=table-1`
   - Table 2: `https://your-domain.com/?table=table-2`
   - Table 3: `https://your-domain.com/?table=table-3`
   - And so on...

3. Download each QR code image

4. Print the QR codes and place them on the corresponding tables

### Option 2: Use QR Code API
You can generate QR codes programmatically using APIs like:
- Google Charts API: `https://chart.googleapis.com/chart?cht=qr&chs=300x300&chl=YOUR_URL`
- QR Server: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=YOUR_URL`

### Option 3: Bulk Generation Script
For generating multiple QR codes at once, you can use a Node.js script with the `qrcode` package.

## Testing QR Codes

### For Development Testing
The app includes demo buttons for Tables 1, 2, and 3 on the home page.

You can also test by manually navigating to:
- `http://localhost:5173/?table=table-1`
- `http://localhost:5173/?table=table-2`
- `http://localhost:5173/?table=table-3`

### For Production
1. Deploy your application to a hosting service (Vercel, Netlify, etc.)
2. Get your production URL
3. Generate QR codes using your production URL
4. Test each QR code before printing

## Table Management

To add more tables:
1. Open the Supabase dashboard or use SQL
2. Insert new records in the `tables` table:
```sql
INSERT INTO tables (table_number, qr_code, is_active)
VALUES (6, 'table-6', true);
```

## Admin Access

Access the admin dashboard at:
- Development: `http://localhost:5173/?admin=true`
- Production: `https://your-domain.com/?admin=true`

Consider password-protecting this URL in production for security.
