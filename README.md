# 3D Personal Portfolio

Ultra-immersive cinematic 3D personal portfolio website built with React, Three.js, and Node.js.

## 🚀 Features

- **Continuous 3D World**: Living WebGL universe that responds to user interaction
- **Cinematic Camera**: GSAP ScrollTrigger choreography through spatial zones
- **Advanced CSS 3D UI**: Glassmorphism panels with depth stacking and neon effects
- **5 Spatial Zones**: Intro, About, Skills, Projects, Contact
- **Postprocessing Pipeline**: Bloom, vignette, depth of field effects
- **Smooth Scrolling**: Lenis integration with parallax and inertia
- **MERN Backend**: Full-stack contact system with MongoDB
- **Performance Optimized**: Adaptive quality, lazy loading, GPU-friendly shaders
- **Mobile Responsive**: Optimized for all devices

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Three.js + React Three Fiber
- GSAP + ScrollTrigger
- Framer Motion
- Tailwind CSS
- Lenis smooth scrolling
- Zustand state management

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Rate limiting & security
- Input validation & sanitization

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 3d-personal-portfolio
   ```

2. **Install dependencies**
   ```bash
   # Root dependencies
   npm install

   # Client dependencies
   cd client && npm install

   # Server dependencies
   cd ../server && npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment file
   cp .env.example .env

   # Update MongoDB connection string in .env
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running locally
   mongod
   ```

## 🚀 Development

```bash
# Start both frontend and backend
npm run dev

# Or start individually:
# Frontend (http://localhost:5173)
cd client && npm run dev

# Backend (http://localhost:5000)
cd server && npm run dev
```

## 📱 Production Build

```bash
# Build frontend
cd client && npm run build

# Start production servers
cd .. && npm run start
```

## 🚀 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set build command: `cd client && npm run build`
3. Set output directory: `client/dist`
4. Add environment variables

### Backend (Render/Railway)
1. Connect your GitHub repository
2. Set build command: `cd server && npm install`
3. Set start command: `cd server && npm start`
4. Add environment variables
5. Set up MongoDB Atlas database

### Database (MongoDB Atlas)
1. Create a free cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_ATLAS_URI` in environment variables

## 📁 Project Structure

```
/client
  ├── src/
  │   ├── canvas/          # 3D world components
  │   ├── components/      # UI components
  │   ├── sections/        # UI overlay sections
  │   ├── hooks/           # Custom React hooks
  │   ├── store/           # Zustand state management
  │   ├── utils/           # Utility functions
  │   └── shaders/         # GLSL shaders
  ├── public/              # Static assets
  └── package.json

/server
  ├── src/
  │   ├── config/          # Database configuration
  │   ├── controllers/     # Route controllers
  │   ├── models/          # MongoDB models
  │   ├── routes/          # API routes
  │   ├── middleware/      # Express middleware
  │   └── server.js        # Main server file
  └── package.json
```

## 🎯 API Endpoints

### Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Hello, I'd like to discuss a project..."
}
```

## 🎨 Customization

### Personal Information
- Update content in `/client/src/sections/` components
- Modify 3D zones in `/client/src/canvas/zones/`
- Customize colors in `/client/src/index.css`

### Styling
- CSS variables in `/client/src/index.css`
- Tailwind config in `/client/tailwind.config.js`
- 3D UI effects in component styles

### 3D World
- Modify zones in `/client/src/canvas/zones/`
- Adjust camera settings in `/client/src/canvas/World.jsx`
- Customize postprocessing in `/client/src/App.jsx`

## 📊 Performance

- **Lazy Loading**: Components load on demand
- **Adaptive Quality**: Reduces effects on lower-end devices
- **GPU Optimization**: Efficient shaders and rendering
- **Code Splitting**: Optimized bundle sizes
- **SEO Friendly**: Server-side rendering ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by award-winning WebGL portfolios
- Built with modern web technologies
- Designed for immersive user experiences
