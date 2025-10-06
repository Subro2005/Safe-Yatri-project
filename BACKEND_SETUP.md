# Safe Yatri Backend Setup Guide

This document explains how to set up the complete backend for Safe Yatri using Supabase.

## Database Schema Overview

The backend uses Supabase PostgreSQL database with the following tables:

### 1. Profiles Table
Stores user profile information extending Supabase Auth
- User details (name, phone)
- Emergency contacts
- Timestamps

### 2. Journeys Table
Tracks all user journeys
- Start/end locations
- Journey status (active, completed, cancelled)
- Distance and speed statistics
- Alert counts

### 3. Alerts Table
Stores all safety alerts generated during journeys
- Alert types: speed, weather, danger_zone, traffic
- Severity levels: info, warning, danger
- Location data (latitude/longitude)
- Speed information

### 4. Accident Zones Table
Database of known accident-prone areas
- Location information
- Historical accident counts
- Severity ratings (1-10)
- Common causes and risk factors

### 5. Weather Alerts Table
Real-time weather hazard information
- Weather types: fog, rain, storm, snow, hail, wind
- Severity levels: low, medium, high
- Active status and expiration times

## Setup Instructions

### Step 1: Run Database Migration

Execute the following SQL in your Supabase SQL Editor:

```sql
-- Copy and paste the content from the migration file below
-- This will create all necessary tables with proper Row Level Security
```

### Step 2: Verify Environment Variables

Make sure your `.env` file contains:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 3: Enable Row Level Security

All tables have RLS enabled with these policies:

**Profiles:**
- Users can view/update their own profile
- Users can insert their own profile on signup

**Journeys:**
- Users can view/insert/update only their own journeys

**Alerts:**
- Users can view/insert only their own alerts

**Accident Zones:**
- All authenticated users can view active zones
- Authenticated users can insert new zones (for community reporting)

**Weather Alerts:**
- All authenticated users can view active, non-expired alerts
- Authenticated users can insert alerts

## API Services

The backend includes the following service layers:

### 1. Auth Service (`authService.ts`)
- Sign up / Sign in / Sign out
- Profile management
- Session handling

### 2. Journey Service (`journeyService.ts`)
- Create and manage journeys
- Get active journey
- Update journey statistics
- Complete journeys

### 3. Alert Service (`alertService.ts`)
- Create safety alerts
- Get journey-specific alerts
- Get user alert history

### 4. Accident Zone Service (`accidentZoneService.ts`)
- Get active accident zones
- Find nearby dangerous areas
- Distance calculations

### 5. Weather Service (`weatherService.ts`)
- Get active weather alerts
- Find nearby weather hazards
- Location-based filtering

## React Hooks

### useAuth Hook
Access authentication state and methods throughout the app
```typescript
const { user, profile, loading, signIn, signUp, signOut } = useAuth();
```

### useJourney Hook
Manage journey lifecycle and statistics
```typescript
const {
  activeJourney,
  journeyHistory,
  startJourney,
  updateJourneyStats,
  completeJourney
} = useJourney();
```

### useAlerts Hook
Handle safety alerts during journeys
```typescript
const {
  alerts,
  createAlert,
  clearAlerts
} = useAlerts(journeyId);
```

## Integration with UI

To integrate the backend with your existing UI components:

1. Wrap your app with `AuthProvider` in `main.tsx`
2. Use the hooks in your components to access backend data
3. Call service methods when user actions occur
4. Update UI based on real-time data from Supabase

## Sample Data

The migration includes sample data for:
- 5 major accident zones across Indian cities
- 3 current weather alerts
- All with realistic Indian location data

## Security Features

- Row Level Security on all tables
- User data isolation
- Authenticated-only access
- Proper foreign key constraints
- Indexes for performance

## Next Steps

1. Run the migration SQL in Supabase
2. Test authentication flow
3. Start a journey and verify it's saved
4. Create alerts and see them in the database
5. Query accident zones and weather alerts

## Support

For issues or questions about the backend setup, refer to:
- Supabase Documentation: https://supabase.com/docs
- Safe Yatri Project Documentation
