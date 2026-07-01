# Dr. Akanksha Auti Dental Website

Premium dental specialist website with an appointment booking system and a fully functional admin management portal.

## Features

- **Responsive Dental Website**: Premium aesthetics, smooth animations, and optimized performance.
- **Doctor Profile & Treatments**: Detailed information about Dr. Akanksha Auti and her specialties.
- **Appointment Booking**: Users can request appointments and upload relevant medical documents.
- **User Authentication**: Secure login and registration powered by Supabase.
- **My Bookings**: Patients can view their appointment history, check statuses, and download their medical files.
- **Admin Dashboard**: Full CRUD management of appointments, statuses, and patients.
- **Booking Management**: Approve, reject, complete, or delete appointments.
- **Supabase Integration**: Secure PostgreSQL database and Storage backend.
- **File Upload Storage**: Private Supabase buckets for secure handling of medical documents.

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend (Supabase)
- **Authentication**: Supabase Auth (Email)
- **Database**: Supabase PostgreSQL (RLS Secured)
- **Storage**: Supabase Storage (Private Buckets)

## Installation Guide

Follow these steps to run the project locally.

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd dental-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create environment file
Copy the example environment file to create your local `.env.local`:
```bash
cp .env.example .env.local
```

### 4. Add Supabase Credentials
Open `.env.local` and add your project variables:
```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_SUPABASE_SERVICE_KEY=your_supabase_service_role_key_here
VITE_ADMIN_EMAIL=your_admin_email_here
```

### 5. Run the project
Start the development server:
```bash
npm run dev
```

## Deployment Guide

This project is configured for seamless deployment on **Vercel**.

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and create a new project from your GitHub repository.
3. In the Vercel project settings, navigate to **Environment Variables** and add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SUPABASE_SERVICE_KEY`
   - `VITE_ADMIN_EMAIL`
4. The build command will automatically be detected as `npm run build` and output directory as `dist`.
5. Click **Deploy**.

## Security

All routes and databases are protected by Supabase Row Level Security (RLS). 
- **User Data**: Patients can only access their own appointments and uploaded documents.
- **Admin Data**: Only the exact email address defined in `VITE_ADMIN_EMAIL` can access the `/admin/*` routes and manage global appointments.
