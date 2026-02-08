# Educraft Global Impact - Web Platform

Educraft Global Impact is a purpose-driven education and development organization committed to nurturing creativity, cultural heritage, leadership, and innovation among children and young people. This platform serves as their digital headquarters, showcasing vocational training, cultural initiatives, and community impact.

## 🚀 Tech Stack

- **Framework:** React.js (Vite)
- **Routing:** React Router v6/v7 (using `createBrowserRouter`)
- **Styling:** Tailwind CSS v4 (Alpha/Beta features)
- **Icons:** Lucide React
- **Development:** Modern Functional Components & Hooks

## 🎨 Design System

The project utilizes a custom brand-aligned theme configured via Tailwind CSS v4:
- **Primary (Indigo):** `#1e3a8a` - Used for main branding and navigation.
- **Secondary (Emerald):** `#059669` - Used for positive actions and impact sections.
- **Accent (Amber):** `#f59e0b` - Used for call-to-actions and highlights.

## 📁 Project Structure

```text
src/
├── components/          # Reusable UI (Navbar, Footer, Layout)
├── data/                # Static data arrays (Gallery images, services)
├── pages/
│   ├── home/            # Modular Home page sections (Hero, FocusGrid, etc.)
│   ├── About.jsx        # Mission, Vision, and Leadership
│   ├── Services.jsx     # Vocational training & Certification details
│   ├── Initiatives.jsx  # DIY, Culture, and Award projects
│   ├── Gallery.jsx      # Dynamic image grid layout
│   └── Contact.jsx      # Functional WhatsApp-integrated form
├── App.jsx              # Router configuration
└── index.css            # Tailwind v4 @theme and custom @layers

✨ Key Features
 * Dynamic Navigation: Sticky, backdrop-blur navbar with active link tracking.
 * WhatsApp Integration: The contact form automatically generates a formatted WhatsApp message to the official contact number (+234 8068341006).
 * Responsive "Bento" Gallery: A CSS Grid-based gallery that intelligently spans columns for visual interest.
 * Modular Hero: High-contrast hero section with brand-aware inset overlays and CSS-managed background images.
 * Mobile First: Fully responsive design tested across all device breakpoints.
🛠️ Installation & Setup
 * Clone the repository:
   git clone [https://github.com/Arnold-A-ex/educraft-global.git](https://github.com/Arnold-A-ex/educraft-global.git)

 * Install dependencies:
   npm install

 * Set up Tailwind v4:
   Ensure your index.css contains the @theme block for the custom colors and the bg-hero variable.
 * Run the development server:
   npm run dev

📜 Content Guidelines
The content in this project is based on the Educraft Global Impact Organizational Profile.
 * Vocational Focus: Cybersecurity, Web Design, Fashion Design, Photography.
 * Accreditation: All vocational modules are aligned with NABTEB Modular Trade Certificates.
 * Cultural Ethos: Centered around the "Omoluabi" philosophy of integrity and creativity.
© 2026 Educraft Global Impact. All Rights Reserved.