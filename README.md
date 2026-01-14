# ✨ Affirmations App 

A cute, pixel-art style desktop application to keep you motivated, focused, and positive. Built with Electron.

<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/9fc830d3-bfa2-4687-b038-7a3cfe1c5968" />

## 🚀 Features

- **Pixel Art Aesthetic**: Retro-futuristic, galaxy-themed UI.
- **Categorized Affirmations**: Choose from Growth, Resilience, Mindfulness, Self-Worth, Abundance, and Health.
- **Auto-Refresh**: Mentally reset with a new quote every 30 minutes.
- **Always on Top**: Pin the window to keep your affirmations visible while you work.
- **Zero Distractions**: Minimalist interface designed for focus.

## 🛠️ Installation

 Clone the repository and install dependencies:

```bash
git clone https://github.com/yourusername/affirmation-app.git
cd affirmation-app
npm install
```

## 💻 Development

To start the app in development mode:

```bash
npm start
```

This will launch the Electron app window. You can edit files in `src/renderer` to see changes.

## 📦 Building

To package the application for distribution (creates an installer):

```bash
npm run dist
```

Build artifacts will be in the `dist/` directory.

## 📂 Project Structure

```
affirmation-app/
├── src/
│   ├── main/       # Main process (Electron)
│   ├── renderer/   # Frontend (HTML, CSS, JS)
│   ├── preload/    # Preload scripts (Security)
│   └── data/       # Application data (Quotes)
├── assets/         # Icons and images
└── package.json
```

## 🎨 Technologies

- **Electron**: Desktop application framework.
- **HTML/CSS/JS**: Vanilla web technologies.
- **Google Fonts**: 'Press Start 2P' for that retro feel.

## 📝 License

This project is licensed under the ISC License.

---

Made with 💜 by Ale
