# Deployment Instructions

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
Global-opinion-Analyzer/
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   ├── ClaimForm.tsx # Main input form
│   │   ├── WorldMap.tsx  # Interactive map
│   │   ├── GlobalTruthIndex.tsx # Global consensus display
│   │   └── CountryDetails.tsx   # Country-specific details
│   ├── services/
│   │   └── analysisService.ts   # Mock AI analysis service
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── lib/
│   │   └── utils.ts             # Utility functions
│   ├── data/
│   │   └── countries.ts         # Country data and coordinates
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles and Tailwind
├── public/
│   └── vite.svg                 # Application icon
├── package.json                  # Dependencies and scripts
├── tailwind.config.js           # Tailwind CSS configuration
├── vite.config.ts               # Vite build configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## 🌐 Features

- **Interactive World Map**: Click on countries to see detailed analysis
- **Global Truth Index**: Visual representation of global consensus
- **Cultural Context**: Understanding of why different regions think differently
- **Responsive Design**: Works on all devices
- **Mock AI Service**: Simulates real AI analysis (easily replaceable)

## 🔧 Customization

- **Add Real APIs**: Replace `MockAnalysisService` with actual AI services
- **Extend Countries**: Add more countries to `countriesData`
- **Custom Themes**: Modify Tailwind CSS variables
- **Additional Metrics**: Add more analysis features

## 📱 Demo Claims to Try

- "Climate change is the biggest threat to humanity"
- "Social media has improved human communication"
- "Democracy is the best form of government"
- "Capitalism benefits society more than socialism"
- "Technology makes us more connected"
- "Education should be free for everyone"

## 🎯 Next Steps

1. **Real AI Integration**: Connect to Perplexity AI or similar services
2. **More Countries**: Expand from 15 to 192 countries
3. **Historical Data**: Track opinion changes over time
4. **User Accounts**: Save and share analysis results
5. **Export Features**: Download results as PDF/CSV
6. **Social Sharing**: Share findings on social media

## 🚀 Deployment

The application is ready to deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Just run `npm run build` and deploy the `dist` folder!
