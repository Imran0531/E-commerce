# 📦 Inventory Management System

A modern **Inventory Management System** built with:

- **Next.js 13 (App Router)** – performance-optimized, type-safe API routes  
- **TypeScript** – end-to-end type safety  
- **MongoDB (Mongoose)** – scalable NoSQL database  
- **AG Grid React** – advanced data grids  
- **Ant Design** – enterprise UI components  

---

## 🚀 Features

- ✅ Product Management (CRUD)  
- ✅ Supplier Management  
- ✅ Stock Transactions & Adjustments  
- ✅ Low Stock Alerts  
- ✅ Inventory Analytics (charts & reports)  
- ✅ Bulk Operations (import/export, updates)  
- ✅ Image Uploads  
- ✅ Advanced Filters  

---

## 🛠️ Prerequisites

- [Node.js 18+](https://nodejs.org/)  
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)  
- [MongoDB](https://www.mongodb.com/try/download/community) (or Docker)  
- (Optional) [MongoDB Compass](https://www.mongodb.com/products/compass) GUI  

---

## ⚙️ Installation

### 1. Clone the repo
```sh
git clone https://github.com/your-username/inventory-management.git
cd inventory-management
2. Install dependencies
npm install

3. Setup MongoDB
Option A — Local Install

Install MongoDB Community Server

Start the MongoDB service:

net start MongoDB   # Windows
brew services start mongodb-community  # macOS


Test with:

mongosh

Option B — Docker
docker run -d --name mongo-local -p 27017:27017 -v mongo-data:/data/db mongo:6

4. Configure environment variables

Create a .env.local file in the project root:

MONGODB_URI=mongodb://127.0.0.1:27017/ecom_inventory
NEXT_PUBLIC_APP_NAME=Inventory Pro

5. Run the development server
npm run dev


Open 👉 http://localhost:3000

📂 Project Structure
app/
 ├── (dashboard)/dashboard/page.tsx
 ├── (inventory)/inventory/page.tsx
 ├── (products)/products/page.tsx
 ├── (suppliers)/suppliers/page.tsx
 ├── layout.tsx
 └── api/
     ├── products/
     │   ├── route.ts
     │   ├── [id]/route.ts
     │   ├── [id]/stock/route.ts
     │   └── low-stock/route.ts
     ├── suppliers/
     │   ├── route.ts
     │   └── [id]/route.ts
     ├── stock-transactions/route.ts
     └── analytics/
         ├── inventory/route.ts
         ├── stock-movements/route.ts
         └── categories/route.ts
components/
 ├── Dashboard/...
 ├── Products/...
 ├── Inventory/...
 ├── Suppliers/...
 └── common/...
lib/
 ├── db.ts
 ├── models/
 │   ├── Product.ts
 │   ├── Supplier.ts
 │   └── StockTransaction.ts
 └── utils/...

📊 Example API Usage
Get all products
curl http://localhost:3000/api/products

Add new product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Product\",\"sku\":\"SKU123\",\"price\":49.99,\"currentStock\":100}"

🧪 Testing

Use Postman
 or Insomnia
 for API testing

Use MongoDB Compass to browse data

📦 Deployment

For production, use MongoDB Atlas
 instead of local DB

Set MONGODB_URI in .env.production

Deploy via Vercel
 or Docker

👨‍💻 Tech Stack

Frontend: Next.js 13, React 18, Ant Design, AG Grid

Backend: Next.js API Routes, TypeScript

Database: MongoDB, Mongoose

Styling: Ant Design + optional Tailwind CSS

📜 License

MIT License © 2025 S K IMRAN