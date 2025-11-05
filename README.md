# 🏠 StayMate - PG and Roommate Finder

StayMate is a complete **MERN stack web application** designed for college students to find Paying Guest (PG) accommodations or roommates. Built with modern technologies and a beautiful UI.

## ✨ Features

### 🏡 PG Listings
- Browse verified PG accommodations with detailed information
- Filter by city, rent range, amenities (Wi-Fi, AC, Food, Distance)
- View detailed PG information with images
- Rate PGs from 1-5 stars
- Contact owners via chat modal
- Add PGs to favorites

### 👯 Find Roommate
- Browse roommate posts with preferences
- Filter by city, gender preference, rent share
- Chat with potential roommates
- Save favorite posts

### ❤️ Favorites
- Save your favorite PGs and roommate posts
- Easy management of saved items
- Quick access to your preferences

### 🎨 Modern UI/UX
- Beautiful, responsive design
- Dark/light theme support
- Fast loading with optimizations
- Mobile-friendly interface

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- RESTful API architecture
- CORS enabled

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router DOM** for navigation
- **Axios** for API calls
- **React Hot Toast** for notifications
- **Lucide React** for icons

## 📁 Project Structure

```
staymate/
├── backend/
│   ├── models/
│   │   ├── PGListing.js
│   │   └── RoommatePost.js
│   ├── routes/
│   │   ├── pglistings.js
│   │   └── roommates.js
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── RatingStars.jsx
│   │   │   ├── ChatModal.jsx
│   │   │   ├── PGFilters.jsx
│   │   │   └── RoommateFilters.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── PGListings.jsx
│   │   │   ├── FindRoommate.jsx
│   │   │   └── Favorites.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── favorites.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (locally installed or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd staymate
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Environment Variables**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/staymate
   NODE_ENV=development
   ```

   For MongoDB Atlas:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   ```

4. **Seed the Database**
   ```bash
   npm run seed
   ```

5. **Start Backend Server**
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`

6. **Install Frontend Dependencies**
   
   Open a new terminal:
   ```bash
   cd frontend
   npm install
   ```

7. **Start Frontend Development Server**
   ```bash
   npm run dev
   ```
   Application will run on `http://localhost:3000`

## 🎯 API Endpoints

### PG Listings
- `GET /api/pglistings` - Get all PG listings (with filters)
- `GET /api/pglistings/:id` - Get single PG listing
- `POST /api/pglistings/:id/rate` - Rate a PG listing
- `GET /api/pglistings/stats/count` - Get total PG count

### Roommate Posts
- `GET /api/roommates` - Get all roommate posts (with filters)
- `GET /api/roommates/:id` - Get single roommate post
- `GET /api/roommates/stats/count` - Get total roommate count

### Health Check
- `GET /api/health` - API health check

## 🔐 Filter Parameters

### PG Listings
- `city`: Filter by city (Mumbai, Pune, Delhi, Bangalore, Hyderabad)
- `minRent`: Minimum rent
- `maxRent`: Maximum rent
- `wifi`: true/false
- `ac`: true/false
- `foodAvailable`: true/false
- `distance`: "1 km", "2 km", "5 km"

### Roommate Posts
- `city`: Filter by city
- `genderPreference`: Male, Female, Any
- `minRent`: Minimum rent share
- `maxRent`: Maximum rent share

## 📊 Features in Detail

### Rating System
- Users can rate PGs from 1-5 stars
- Average rating displayed on listings
- Visual star rating component
- Real-time rating updates

### Chat Feature
- Simple, intuitive chat modal
- Dummy messages for demonstration
- Easy to integrate with real chat service

### Favorites Management
- Save PGs and roommate posts
- Persistent storage with localStorage
- Quick access from favorites page

### Responsive Design
- Mobile-first approach
- Works on all screen sizes
- Touch-friendly interface

## 🎨 UI Components

- **Navbar**: Sticky navigation with active states
- **Hero Section**: Beautiful landing with call-to-action
- **Stats Cards**: Real-time counts from database
- **Filter Components**: Advanced filtering options
- **PG Cards**: Rich cards with images and details
- **Roommate Cards**: Clean post cards with information
- **Modals**: Detailed view and chat modals
- **Toast Notifications**: User feedback system
- **Loaders**: Loading states for better UX

## 🔄 Data Models

### PGListing
```javascript
{
  pgName: String,
  rent: Number,
  address: String,
  city: String,
  ownerName: String,
  contactNumber: String,
  amenities: {
    wifi: Boolean,
    ac: Boolean,
    foodAvailable: Boolean,
    distance: String
  },
  ratings: [{ userId: String, value: Number }],
  imageUrl: String,
  location: String
}
```

### RoommatePost
```javascript
{
  name: String,
  genderPreference: String,
  rentShare: Number,
  location: String,
  city: String,
  contactNumber: String,
  description: String
}
```

## 🚧 Future Enhancements

- [ ] User authentication and profiles
- [ ] Real-time chat integration
- [ ] Google Maps integration
- [ ] Advanced search and filtering
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] PG owner dashboard
- [ ] Reviews and comments
- [ ] Payment integration
- [ ] Admin panel

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for college students

## 📞 Support

For support, email support@staymate.com or create an issue in the repository.

---

**Happy House Hunting! 🏠✨**
