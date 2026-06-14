# 📋 Task Manager API

REST API sederhana untuk manajemen tugas, dibangun dengan Node.js, Express, dan MySQL.  
Proyek ini merupakan bagian dari pembelajaran Full-stack Development.

## ✨ Fitur
- ✅ CRUD Task: Create, Read, Update, Delete
- ✅ Database: MySQL dengan Prisma ORM
- ✅ Validasi input dasar & error handling
- ✅ Struktur kode modular & siap dikembangkan

## 🛠️ Tech Stack
| Kategori | Teknologi |
|----------|-----------|
| Runtime | Node.js v24 |
| Framework | Express.js |
| Database | MySQL (XAMPP) |
| ORM | Prisma 6 |
| Tools | Git, npm, Thunder Client |

## 🚀 Cara Menjalankan (Local)

### Prasyarat
- Node.js >= 18
- MySQL running (XAMPP/WAMP atau lainnya)
- npm

### Langkah Instalasi
```bash
# 1. Clone repo
git clone https://github.com/USERNAME/task-api.git
cd task-api

# 2. Install dependencies
npm install

# 3. Setup environment
copy .env.example .env
# Edit .env: sesuaikan DATABASE_URL dengan konfigurasi MySQL kamu

# 4. Migrasi database
npx prisma migrate dev --name init

# 5. Jalankan server
npm run dev