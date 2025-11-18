# Virtual Religion Builder

A comprehensive desktop application for creating and simulating intricate belief systems with evolving doctrines, divine pantheons, sacred rituals, and rich cultural traditions.

## Features

### Core Systems

- **Divine Pantheon Management**: Create and manage gods with detailed attributes including domains, alignments, symbols, and relationships
- **Ritual System**: Define sacred ceremonies with customizable steps, frequencies, and requirements
- **Festival Calendar**: Track seasonal celebrations and holy days throughout the year
- **Doctrine System**: Establish core beliefs that naturally drift and evolve over time
- **Sacred Texts**: Chronicle holy writings, prayers, hymns, prophecies, and myths
- **Demographics Tracking**: Monitor follower counts, growth rates, and devotion levels
- **Timeline System**: Watch your religion's history unfold with automatic event generation

### Advanced Features

- **Time Simulation**: Advance time to see your religion evolve organically
  - Doctrine drift based on controversy levels
  - Demographic changes influenced by deity worship and rituals
  - Random historical events (miracles, persecutions, expansions)
  - Automatic schism generation from doctrinal disputes

- **Dynamic Evolution**:
  - Deity influence changes based on worship and associations
  - Ritual performance tracking
  - Festival celebration counts
  - Follower demographics with devotion levels

- **Schisms & Sects**: Breakaway denominations form naturally from doctrinal disagreements

- **Data Persistence**:
  - Auto-save every 30 seconds
  - IndexedDB for local storage
  - Export religions to JSON files
  - Import shared religions

## Technology Stack

- **Electron**: Cross-platform desktop application framework
- **React**: Modern UI component library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Zustand**: Lightweight state management
- **Dexie**: IndexedDB wrapper for data persistence

## Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- Windows 11 (primary target platform)

### Development Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run in Development Mode**:
   ```bash
   npm run dev
   ```
   This starts the Vite dev server on http://localhost:5173

3. **Run as Electron App** (Development):
   ```bash
   npm run electron:dev
   ```
   This runs both the Vite dev server and Electron concurrently

### Building for Production

1. **Build the Application**:
   ```bash
   npm run build:vite
   ```

2. **Package as Windows Executable**:
   ```bash
   npm run build:win
   ```

   The installer will be created in the `release/` directory.

3. **Install on Windows 11**:
   - Navigate to the `release/` folder
   - Run the generated `.exe` installer
   - Follow the installation wizard
   - Launch "Virtual Religion Builder" from your Start Menu

## User Guide

### Getting Started

1. **Create a New Religion**:
   - Click "New Religion" on the welcome screen
   - Enter a name and description
   - Click "Create"

2. **Build Your Pantheon**:
   - Navigate to the "Pantheon" section
   - Click "Add Deity"
   - Fill in deity details:
     - Name, title, and symbol
     - Domains (war, wisdom, death, etc.)
     - Alignment and color
     - Description, appearance, and personality
     - Power level and initial influence

3. **Define Rituals**:
   - Go to "Rituals"
   - Create ceremonies with:
     - Frequency (daily, weekly, monthly, etc.)
     - Steps and requirements
     - Associated deities
     - Significance level

4. **Establish Festivals**:
   - Navigate to "Festivals"
   - Create seasonal celebrations
   - Define activities and traditions
   - Set timing and duration

5. **Create Doctrines**:
   - Go to "Doctrines"
   - Define core beliefs
   - Set importance and adherence levels
   - Mark controversial doctrines (higher chance of drift)

6. **Write Sacred Texts**:
   - Navigate to "Sacred Texts"
   - Create scriptures, prayers, hymns, etc.
   - Associate with deities and doctrines

### Simulating Evolution

1. **Advance Time**:
   - Go to "Overview"
   - Enter years to advance (1-1000)
   - Click "Advance Time"
   - Or use quick buttons (+1, +10, +50, +100)

2. **Observe Changes**:
   - **Doctrines**: May drift and evolve (check "Doctrines" for drift history)
   - **Demographics**: Follower counts change based on growth
   - **Events**: Random events appear in the timeline
   - **Schisms**: Controversial doctrines may cause splits
   - **Deity Influence**: Changes based on worship and rituals

3. **Track History**:
   - Navigate to "Timeline" to see all events
   - View impact ratings for each event
   - Monitor sects in "Demographics"

### Data Management

- **Auto-Save**: Religions save automatically every 30 seconds
- **Manual Save**: Click the "Save" button in the sidebar
- **Export**: Click "Export" to download a JSON file
- **Import**: On the welcome screen, click "Import" and select a JSON file
- **Load**: Click "Load Religion" to see all saved religions

## Project Structure

```
virtual-religion-builder/
├── electron/              # Electron main process
│   └── main.ts
├── src/
│   ├── components/        # React components
│   │   ├── views/        # Main view components
│   │   ├── WelcomeScreen.tsx
│   │   └── MainLayout.tsx
│   ├── db/               # Database layer
│   │   └── database.ts
│   ├── store/            # State management
│   │   └── religionStore.ts
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── utils/            # Utility functions
│   │   └── timeSimulation.ts
│   ├── App.tsx           # Root component
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Tips & Best Practices

1. **Start Small**: Begin with 2-3 deities, a few rituals, and core doctrines
2. **Use Controversy**: Set higher controversial levels on doctrines you want to evolve
3. **Associate Elements**: Link rituals and festivals to specific deities for influence bonuses
4. **Advance Time Gradually**: Try +10 or +50 years at a time to see gradual changes
5. **Monitor Schisms**: High controversy + time = potential sect formation
6. **Export Regularly**: Save interesting religions as JSON files for backup

## Keyboard Shortcuts

- `ESC` - Close modals and detail views
- `Ctrl+S` - Manual save (auto-saves every 30s)

## Troubleshooting

### App won't start
- Ensure Node.js v18+ is installed
- Delete `node_modules/` and run `npm install` again
- Check console for errors

### Data not saving
- Check browser console for IndexedDB errors
- Try exporting to JSON as backup
- Clear browser cache and reload

### Build fails
- Ensure all dependencies are installed
- Check TypeScript compilation errors
- Verify Electron builder configuration

## Credits

Created with:
- React + TypeScript + Vite
- Electron for desktop packaging
- Tailwind CSS for beautiful UI
- Framer Motion for animations
- Dexie for data persistence

## License

MIT License - Feel free to modify and distribute

---

**Enjoy building your virtual religions!** Create pantheons, watch doctrines evolve, and chronicle the rise and fall of divine civilizations.
