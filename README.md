# Framez 📱

**Framez** is a modern social media mobile application built with React Native and Expo. Connect with friends, share your thoughts, and discover what's happening around you - all in one beautiful, intuitive interface.

## ✨ Features

### 🔐 Authentication
- **User Registration**: Create an account with email, username, and password
- **Secure Login**: Email and password authentication
- **Session Management**: Persistent sessions with automatic token refresh
- **Protected Routes**: Automatic redirection for authenticated/unauthenticated users
- **Password Recovery**: Forgot password functionality

### 📱 Core Features
- **Posts Feed**: View all posts from users in chronological order
- **Create Posts**: Share text and images with the community
- **User Profiles**: View and manage your profile information
- **Real-time Updates**: Pull-to-refresh functionality
- **Navigation**: Bottom tab navigation with Home, Create Post, and Profile tabs

### 🎨 User Interface
- **Modern Design**: Clean, intuitive UI with consistent color scheme
- **Responsive Layout**: Optimized for various screen sizes
- **Loading States**: Smooth loading indicators
- **Toast Notifications**: User-friendly error and success messages
- **Empty States**: Helpful messages when no content is available

## 🛠️ Tech Stack

### Frontend
- **React Native** (0.81.5) - Cross-platform mobile framework
- **Expo** (~54.0.23) - Development platform and toolchain
- **Expo Router** (~6.0.14) - File-based routing system
- **TypeScript** (5.9.2) - Type-safe JavaScript
- **React** (19.1.0) - UI library

### Backend & Database
- **Supabase** - Backend-as-a-Service (BaaS)
  - Authentication
  - PostgreSQL Database
  - Real-time subscriptions

### UI Components & Libraries
- **@expo/vector-icons** - Icon library (Ionicons)
- **react-native-toast-message** - Toast notifications
- **@react-native-async-storage/async-storage** - Local storage
- **react-native-safe-area-context** - Safe area handling

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (installed globally or via npx)
- **Supabase Account** - For backend services
- **iOS Simulator** (for macOS) or **Android Emulator** (for testing)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Framez
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Supabase**
   
   Update `supabase.tsx` with your Supabase credentials:
   ```typescript
   export const supabase = createClient(
     "YOUR_SUPABASE_URL",
     "YOUR_SUPABASE_ANON_KEY",
     {
       auth: {
         storage,
         autoRefreshToken: true,
         persistSession: true,
         detectSessionInUrl: false,
       },
     }
   );
   ```

   > ⚠️ **Security Note**: For production, use environment variables instead of hardcoding credentials.

4. **Set up Supabase Database**
   
   Create the following tables in your Supabase project:

   **`user_profile` table:**
   ```sql
   CREATE TABLE user_profile (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     username TEXT NOT NULL,
     email TEXT UNIQUE NOT NULL,
     location TEXT,
     status BOOLEAN DEFAULT true,
     bio TEXT,
     phone TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   ```

   **`posts` table:**
   ```sql
   CREATE TABLE posts (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     content TEXT,
     image_url TEXT,
     user_email TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     FOREIGN KEY (user_email) REFERENCES auth.users(email)
   );
   ```

5. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

6. **Run on your preferred platform**
   ```bash
   # iOS Simulator (macOS only)
   npm run ios
   
   # Android Emulator
   npm run android
   
   # Web browser
   npm run web
   ```

## 📁 Project Structure

```
Framez/
├── app/                          # Main application directory (file-based routing)
│   ├── _layout.tsx              # Root layout with AuthProvider
│   ├── index.tsx                 # Landing/home page
│   ├── login.tsx                 # Login page
│   ├── signup.tsx                # Sign up page
│   ├── forgotpassword.tsx         # Password recovery page
│   └── (protected)/              # Protected routes group
│       ├── _layout.tsx           # Protected layout (auth guard)
│       ├── posts.tsx             # Posts feed page
│       ├── post.tsx              # Create post page
│       └── userprofile.tsx       # User profile page
├── components/                   # Reusable components
│   ├── contexts/
│   │   └── Authentication.tsx    # Auth context provider
│   ├── Navigation.tsx            # Bottom tab navigation
│   ├── Input.tsx                 # Custom input component
│   └── CustomCheckbox.tsx        # Custom checkbox component
├── assets/                        # Static assets
│   └── images/                   # Image files
├── supabase.tsx                  # Supabase client configuration
├── app.json                       # Expo configuration
├── package.json                  # Dependencies and scripts
└── tsconfig.json                 # TypeScript configuration
```

## 🔑 Key Features Explained

### Authentication Flow
1. Users can sign up with email, username, and password
2. Upon signup, a user profile is automatically created
3. Users are automatically signed in after registration
4. Session is managed via Supabase Auth with automatic refresh
5. Protected routes redirect unauthenticated users to login

### Navigation System
- **Bottom Tab Navigation**: Fixed at the bottom of protected screens
  - **Home Icon**: Navigate to posts feed (`/posts`)
  - **Post Icon**: Navigate to create post page (`/post`)
  - **Profile Icon**: Navigate to user profile (`/userprofile`)

### Post Management
- **Create Posts**: Users can create posts with:
  - Text content (required if no image)
  - Image URL (optional)
  - Automatic timestamp
- **View Posts**: Posts feed displays:
  - All posts from all users
  - Username and avatar
  - Relative timestamps (e.g., "2h ago")
  - Post content and images
  - Pull-to-refresh functionality

### User Profile
- Displays user information from `user_profile` table
- Shows email, location, join date
- Profile status (Online/Offline)
- Settings options
- Logout functionality

## 🗄️ Database Schema

### `user_profile` Table
| Column      | Type    | Description                    |
|-------------|---------|--------------------------------|
| id          | UUID    | Primary key                    |
| username    | TEXT    | Unique username                |
| email       | TEXT    | User email (unique)           |
| location    | TEXT    | User location                 |
| status      | BOOLEAN | Online/offline status         |
| bio         | TEXT    | User biography (optional)     |
| phone       | TEXT    | Phone number (optional)        |
| created_at  | TIMESTAMP | Account creation date        |

### `posts` Table
| Column      | Type    | Description                    |
|-------------|---------|--------------------------------|
| id          | UUID    | Primary key                    |
| content     | TEXT    | Post text content             |
| image_url   | TEXT    | Image URL (optional)          |
| user_email  | TEXT    | Author email (foreign key)    |
| created_at  | TIMESTAMP | Post creation date          |

## 🎯 Usage

### For Users

1. **Sign Up**: Create a new account with your email and username
2. **Login**: Sign in with your credentials
3. **View Posts**: Browse the posts feed to see what others are sharing
4. **Create Post**: Tap the "+" icon to create a new post with text and/or image
5. **View Profile**: Access your profile to view and manage your information
6. **Logout**: Sign out from your account

### For Developers

#### Running the App
```bash
# Start Expo development server
npm start

# Run on specific platform
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web browser
```

#### Linting
```bash
npm run lint
```

## 🔒 Security Considerations

⚠️ **Important**: The current implementation has Supabase credentials hardcoded in `supabase.tsx`. For production:

1. **Use Environment Variables**:
   ```typescript
   import Constants from 'expo-constants';
   
   const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl;
   const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey;
   ```

2. **Create `.env` file** (and add to `.gitignore`):
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Update `app.json`**:
   ```json
   {
     "expo": {
       "extra": {
         "supabaseUrl": process.env.SUPABASE_URL,
         "supabaseAnonKey": process.env.SUPABASE_ANON_KEY
       }
     }
   }
   ```

## 🐛 Troubleshooting

### Common Issues

1. **"Failed to load posts" error**
   - Check Supabase connection
   - Verify `posts` table exists and has correct schema
   - Check Row Level Security (RLS) policies in Supabase

2. **Authentication not working**
   - Verify Supabase credentials in `supabase.tsx`
   - Check Supabase Auth settings
   - Ensure email confirmation is disabled for development

3. **Navigation not working**
   - Verify routes exist in `app/(protected)/` directory
   - Check `handleTabPress` functions in each page

4. **Images not loading**
   - Verify image URLs are valid and accessible
   - Check network permissions
   - For production, consider using Supabase Storage for image uploads

## 🚧 Future Enhancements

- [ ] Image upload using Supabase Storage
- [ ] Like and comment functionality
- [ ] User search and follow system
- [ ] Push notifications
- [ ] Dark mode support
- [ ] Edit and delete posts
- [ ] Real-time post updates
- [ ] User avatars and profile pictures
- [ ] Post sharing functionality

## 📝 Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is part of the HNG Internship program.

## 👥 Authors

- Developed as part of HNG Internship Stage 4

## 🙏 Acknowledgments

- Expo team for the amazing development platform
- Supabase for the backend infrastructure
- React Native community for excellent documentation and support

---

**Made with ❤️ using React Native and Expo**
