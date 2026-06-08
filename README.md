# TA Inventory Management System

Sistem manajemen inventaris yang dirancang untuk membantu mengelola dan mengawasi barang-barang di sekolah atau organisasi.

## 📋 Deskripsi Project

Aplikasi ini menyediakan sistem manajemen inventaris barang dengan fokus pada tracking peminjaman dan accountability. Sistem ini memudahkan pencatatan barang yang dipinjam dan menentukan siapa yang bertanggung jawab apabila terjadi kerusakan pada barang yang dipinjam.

## ✨ Fitur Utama

- **Kelola Barang** - Tambah, edit, dan nonaktifkan barang inventaris
- **Pinjem Barang** - Sistem peminjaman barang dengan tracking siapa yang meminjam untuk keperluan accountability
- **Laporan Kerusakan** - Laporan kerusakan barang sehingga mudah menentukan siapa yang bertanggung jawab

## 🛠️ Tech Stack

- **Backend:** Node.js + TypeScript + Express.js
- **Database:** PostgreSQL + Prisma ORM
- **Authentication:** JWT-based
- **Notifikasi:** Firebase Cloud Messaging (FCM)

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (v16 atau lebih tinggi)
- PostgreSQL
- Firebase account (untuk file upload)

### Installation

```bash
# Install dependencies
npm install

# Setup environment variables
# Copy .env.example ke .env dan sesuaikan konfigurasi

# Jalankan database migrations
npx prisma migrate deploy

# Jalankan aplikasi
npm run dev
```

## 📁 Struktur Project

```
src/
├── controllers/    # Request handlers
├── services/       # Business logic
├── routes/         # API endpoints
├── middlewares/    # Express middlewares
├── dtos/          # Data transfer objects
├── exceptions/    # Error handling
├── utils/         # Helper functions
├── configs/       # Configuration files
└── index.ts       # Entry point
```

## 📚 API Routes

- **Auth** - Login dan registrasi pengguna
- **Users** - Manajemen data pengguna
- **Inventory** - Manajemen data barang
- **Loans** - Manajemen peminjaman barang
- **Damage Reports** - Laporan kerusakan barang
- **Notifications** - Sistem notifikasi

---

**Status:** Siap Dipakai
