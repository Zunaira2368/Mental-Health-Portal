# MindCare Mental Health Portal - Laravel + MySQL Backend

This project includes a complete Laravel backend with MySQL integration.

## Project Structure

```
project/
├── backend/           # Laravel API (PHP)
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/    # API Controllers
│   │   └── Models/             # Eloquent Models
│   ├── routes/
│   │   └── api.php             # API Routes
│   ├── database/
│   │   ├── migrations/          # Database migrations
│   │   └── seeders/             # Database seeders
│   ├── config/                  # Configuration files
│   └── .env.example             # Environment variables template
│
├── src/               # Frontend (React + TypeScript)
│   ├── lib/
│   │   └── api.ts              # API client for Laravel
│   └── pages/                   # UI pages
```

## Setup Instructions

### 1. Prerequisites

- PHP 8.1+
- Composer
- MySQL 5.7+ or 8.0+
- Node.js 18+ (for frontend)
- npm or yarn

### 2. Setup MySQL Database

1. Create a MySQL database:
```sql
CREATE DATABASE mentalhealthdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Import your existing database:
```bash
mysql -u root -p mentalhealthdb < database/mentalhealthdb.sql
```

3. Apply additional migrations if needed:
```bash
mysql -u root -p mentalhealthdb < backend/database/migrations/add_missing_tables_to_mysql.sql
```

### 3. Setup Laravel Backend

1. Navigate to backend folder:
```bash
cd backend
```

2. Install PHP dependencies:
```bash
composer install
```

3. Copy environment file:
```bash
cp .env.example .env
```

4. Generate application key:
```bash
php artisan key:generate
```

5. Configure MySQL connection in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mentalhealthdb
DB_USERNAME=root
DB_PASSWORD=your_password
```

6. Start Laravel development server:
```bash
php artisan serve
```

The API will be available at: http://localhost:8000/api

### 4. Setup Frontend

1. Navigate to project root:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Configure API URL in `.env`:
```env
VITE_API_URL=http://localhost:8000/api
```

4. Start development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/change-password` - Change password

### Admins
- `GET /api/admins` - List all admins
- `GET /api/admins/dashboard` - Dashboard statistics
- `POST /api/admins` - Create admin
- `GET /api/admins/{id}` - Get admin
- `PUT /api/admins/{id}` - Update admin
- `DELETE /api/admins/{id}` - Delete admin

### Therapists
- `GET /api/therapists` - List all therapists
- `POST /api/therapists` - Create therapist
- `GET /api/therapists/{id}` - Get therapist
- `PUT /api/therapists/{id}` - Update therapist
- `DELETE /api/therapists/{id}` - Delete therapist
- `GET /api/therapists/{id}/patients` - Get therapist's patients
- `GET /api/therapists/{id}/sessions` - Get therapist's sessions
- `GET /api/therapists/{id}/dashboard` - Therapist dashboard

### Patients
- `GET /api/patients` - List all patients
- `POST /api/patients` - Create patient
- `GET /api/patients/unassigned` - Get unassigned patients
- `GET /api/patients/{id}` - Get patient
- `PUT /api/patients/{id}` - Update patient
- `DELETE /api/patients/{id}` - Delete patient
- `POST /api/patients/{id}/assign-therapist` - Assign therapist
- `GET /api/patients/{id}/sessions` - Get patient's sessions
- `GET /api/patients/{id}/wellbeing` - Get wellbeing records
- `GET /api/patients/{id}/dashboard` - Patient dashboard

### Sessions
- `GET /api/sessions` - List sessions (with filters)
- `POST /api/sessions` - Create session
- `GET /api/sessions/stats` - Session statistics
- `GET /api/sessions/{id}` - Get session
- `PUT /api/sessions/{id}` - Update session
- `DELETE /api/sessions/{id}` - Delete session

### Wellbeing
- `GET /api/wellbeing` - List wellbeing records
- `POST /api/wellbeing` - Create/update wellbeing record
- `GET /api/wellbeing/patient/{patientId}/today` - Today's record
- `GET /api/wellbeing/patient/{patientId}/stats` - Wellbeing statistics
- `GET /api/wellbeing/{id}` - Get record
- `PUT /api/wellbeing/{id}` - Update record
- `DELETE /api/wellbeing/{id}` - Delete record

## Database Tables

Your MySQL database should have these tables:

| Table | Description |
|-------|-------------|
| `admin` | Admin accounts |
| `therapist` | Therapist profiles |
| `patient` | Patient records |
| `sessions` | Therapy session records |
| `mood_tracker` | Patient mood tracking |
| `appointments` | Appointment scheduling |
| `appointment_details` | Appointment details |
| `daily_wellbeing` | Daily wellbeing records |

## Default Login Credentials

- **Admin**: admin@mindcare.com / Admin@123

## Production Deployment

### Backend
1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false`
3. Configure your MySQL production database
4. Set up a web server (Nginx/Apache) pointing to `backend/public`
5. Run `php artisan optimize`

### Frontend
1. Build production bundle: `npm run build`
2. Serve the `dist` folder with your web server
3. Update `VITE_API_URL` to your production API URL

## Switching from Supabase

The project previously used Supabase. To switch completely to Laravel+MySQL:

1. Update all frontend imports from `lib/supabase` to `lib/api`
2. The frontend now uses the `api.ts` service which calls Laravel endpoints
3. Remove `src/lib/supabase.ts` if no longer needed

## Troubleshooting

### CORS Issues
The Laravel backend includes CORS middleware. If you still have issues, check `backend/app/Http/Middleware/Cors.php`.

### Database Connection
Make sure MySQL is running and credentials in `.env` are correct.

### API Not Found
Ensure Laravel server is running (`php artisan serve`) and the API URL in frontend `.env` is correct.
