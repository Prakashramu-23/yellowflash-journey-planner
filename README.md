# 🚄 Yellow Flash - Journey Planner Application

Yellow Flash is a fast, reliable, and secure train ticket booking and journey planning web application built for the modern Indian commuter. Experience seamless travel planning, instant e-ticketing, and secure payments right from your browser.

## 🌟 Key Features

- **Seamless Booking Experience**: Effortlessly search for trains between cities, select travel dates, and choose seat classes.
- **Instant E-Tickets**: Generate downloadable e-tickets with integrated QR codes for easy verification during travel.
- **Secure Mock Payments**: Includes simulated UPI and card payment flows with real-time UPI QR code generation.
- **User Authentication**: Secure user registration, login, and profile management functionality.
- **Booking History**: Keep track of upcoming trips and easily cancel or view details of past bookings.
- **Responsive Design**: A premium, beautiful UI that works perfectly across desktops, tablets, and mobile devices.
- **Help & Support Desk**: Comprehensive FAQ section, contact details, and customer support information.

## 🛠️ Technology Stack

This application is built with a modern frontend stack to ensure top-notch performance and maintainability:

- **Frontend Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) for robust type-safe code
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for beautiful, responsive utility-first styling
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (using Radix UI primitives)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) for e-ticket downloads
- **QR Codes**: [react-qr-code](https://www.npmjs.com/package/react-qr-code)

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Ensure you have Node.js (version 16 or higher) and npm installed on your machine.

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   ```

2. **Navigate to the project directory**
   ```bash
   cd journey-planner-main
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
src/
├── assets/          # Static assets like images and icons
├── components/      # Reusable UI components (Navbar, Footer, ui/, etc.)
├── hooks/           # Custom React hooks (e.g., toast alerts)
├── lib/             # Utility functions and mock authentication logic
├── pages/           # Core application pages (Index, Booking, Login, etc.)
├── App.tsx          # Main application component and routing configuration
└── main.tsx         # Application entry point
```

## 🌐 Deployment

Yellow Flash is ready to be deployed to any modern static hosting provider like Vercel, Netlify, or GitHub Pages.

1. Create a production build:
   ```bash
   npm run build
   ```
2. The compiled assets will be available in the `dist/` directory, ready to be deployed to your preferred hosting platform.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

**© 2026 Yellow Flash. All rights reserved. | Made with ❤️ in India**
