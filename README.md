# React Booking Appointment Application

A production-ready, frontend-only booking appointment application built with React 18 and Vite.

## ✨ Features

- 📅 Book appointments with name, email, date, time, and service selection
- 🚫 Prevent double booking for the same date & time
- 📋 View all booked appointments in a responsive grid
- ❌ Delete or cancel appointments with confirmation
- ✅ Form validation with clear error messages
- 💾 Data persistence using browser localStorage (no backend required)
- 📱 Fully responsive design for mobile, tablet, and desktop
- 🎨 Modern UI with smooth animations and transitions

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📦 Deployment

This application is ready for deployment on multiple platforms:

### AWS Amplify

1. Push repository to GitHub
2. Connect GitHub repository to AWS Amplify
3. Configure build settings:
   - Build command: `npm run build`
   - Base directory: `/`
   - Output directory: `dist`
4. Deploy automatically

Configuration file: [amplify.yml](amplify.yml)

### Vercel

```bash
npm i -g vercel
vercel
```

Configuration file: [vercel.json](vercel.json)

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod
```

Configuration file: [netlify.toml](netlify.toml)

### Docker

```bash
# Build image
docker build -t react-booking-app .

# Run container
docker run -p 80:80 react-booking-app
```

Configuration files: [Dockerfile](Dockerfile), [nginx.conf](nginx.conf)

## 📁 Project Structure

```
reactbooking/
├── public/
│   └── _redirects              # Amplify/Netlify SPA routing
├── src/
│   ├── components/
│   │   ├── BookingForm.jsx     # Appointment booking form
│   │   ├── BookingList.jsx     # List of all bookings
│   │   └── Navbar.jsx          # Navigation header
│   ├── pages/
│   │   └── Home.jsx            # Main page component
│   ├── services/
│   │   └── bookingService.js   # localStorage operations
│   ├── styles/
│   │   └── app.css             # Global styles
│   ├── App.jsx                 # Root component
│   └── main.jsx                # Application entry point
├── .eslintrc.cjs               # ESLint configuration
├── amplify.yml                 # AWS Amplify config
├── netlify.toml                # Netlify config
├── vercel.json                 # Vercel config
├── Dockerfile                  # Docker configuration
├── nginx.conf                  # Nginx server config
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite build configuration
└── index.html                  # HTML template
```

## 🛠️ Technologies

- **React 18.3** - UI library
- **Vite 5.4** - Build tool and dev server
- **ESLint** - Code linting
- **localStorage API** - Client-side data persistence

## 📋 Available Services

- Consultation
- General Checkup
- Dental Cleaning
- Eye Examination
- Physical Therapy
- Vaccination
- Lab Tests
- Other

## 🔒 Security Features

- XSS Protection headers
- Content Security Policy
- No external dependencies for core functionality
- Client-side only (no server vulnerabilities)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

MIT

## 👤 Author

Your Name

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if this project helped you!
