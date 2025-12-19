# Lesson Plan Website

A web-based lesson plan management system designed for educators to create, edit, save, and download lesson plans in PDF format. Supports both English and Arabic languages with RTL layout.

## Features

- User account management (signup, login, logout)
- Create lesson plans from a multi-step form
- Edit and download lesson plans as PDF
- Save and view past lesson plans per user
- Comprehensive user profile management
- Multi-language support (English/Arabic) with RTL layout
- Responsive design for all devices

## Technology Stack

- **Frontend**: React 18 with TypeScript, Vite
- **Styling**: Tailwind CSS with RTL support
- **State Management**: React Context API
- **Form Handling**: React Hook Form
- **Internationalization**: react-i18next
- **PDF Generation**: React-PDF, jsPDF
- **Backend**: Netlify Functions (serverless)
- **Database**: MongoDB Atlas
- **Deployment**: Netlify

## Project Structure

```
lesson-plan-website/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── auth/            # Authentication components
│   │   ├── profile/         # User profile components
│   │   ├── lesson-plans/    # Lesson plan components
│   │   └── i18n/            # Internationalization
│   ├── pages/               # Page components
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API services
│   ├── utils/               # Utility functions
│   ├── styles/              # CSS and styling
│   └── translations/        # Language files
├── functions/               # Netlify Functions
├── public/                  # Static assets
└── docs/                    # Documentation
```

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Git

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd lesson-plan-website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run E2E tests with Cypress

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8888/.netlify/functions
VITE_MONGODB_URI=your-mongodb-connection-string
VITE_JWT_SECRET=your-jwt-secret
```

## Deployment

This project is configured for deployment on Netlify:

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Configure environment variables in Netlify dashboard
5. Deploy!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please refer to the project documentation or create an issue in the repository.