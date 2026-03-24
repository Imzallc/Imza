# Imza Backend API

Backend API for the Imza Real Estate Application built with Node.js, Express, and Firebase Firestore.

## Features

- 🔐 JWT-based authentication
- 📦 RESTful API for properties, services, team members, and inquiries
- 🖼️ Image upload to Firebase Storage
- ✅ Input validation
- 🔒 Protected admin routes
- 🌐 CORS enabled

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` folder:

```bash
cp .env.example .env
```

Then edit `.env` with your Firebase credentials:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
CORS_ORIGIN=http://localhost:5173
```

### 3. Get Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to **Project Settings** > **Service Accounts**
4. Click **Generate New Private Key**
5. Download the JSON file
6. Copy the values to your `.env` file:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `private_key` → `FIREBASE_PRIVATE_KEY` (keep the quotes and newlines)
   - `client_email` → `FIREBASE_CLIENT_EMAIL`
   - `storageBucket` → `FIREBASE_STORAGE_BUCKET`

### 4. Start the Server

Development mode (with auto-restart):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout

### Properties

- `GET /api/properties` - Get all properties (public)
- `GET /api/properties/:id` - Get single property (public)
- `POST /api/properties` - Create property (protected)
- `PUT /api/properties/:id` - Update property (protected)
- `DELETE /api/properties/:id` - Delete property (protected)

### Services

- `GET /api/services` - Get all services (public)
- `GET /api/services/:id` - Get single service (public)
- `POST /api/services` - Create service (protected)
- `PUT /api/services/:id` - Update service (protected)
- `DELETE /api/services/:id` - Delete service (protected)

### Team Members

- `GET /api/team` - Get all team members (public)
- `GET /api/team/:id` - Get single team member (public)
- `POST /api/team` - Create team member (protected)
- `PUT /api/team/:id` - Update team member (protected)
- `DELETE /api/team/:id` - Delete team member (protected)

### Inquiries

- `POST /api/inquiries` - Submit inquiry (public)
- `GET /api/inquiries` - Get all inquiries (protected)
- `GET /api/inquiries/:id` - Get single inquiry (protected)
- `PATCH /api/inquiries/:id/status` - Update inquiry status (protected)
- `DELETE /api/inquiries/:id` - Delete inquiry (protected)

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── firebase.js          # Firebase configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── propertyController.js
│   │   ├── serviceController.js
│   │   ├── teamController.js
│   │   └── inquiryController.js
│   ├── middleware/
│   │   ├── auth.js              # JWT middleware
│   │   └── upload.js            # File upload middleware
│   ├── routes/
│   │   ├── auth.js
│   │   ├── properties.js
│   │   ├── services.js
│   │   ├── team.js
│   │   └── inquiries.js
│   ├── utils/
│   │   └── validators.js        # Input validation
│   └── server.js                # Main server file
├── .env
├── .env.example
├── .gitignore
└── package.json
```

## Next Steps

After setting up the backend, you need to:

1. ✅ Configure Firebase (see next section)
2. ✅ Create admin user in Firestore
3. ✅ Update frontend to use the API
4. ✅ Test the complete flow
