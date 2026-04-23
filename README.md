# ZenNotes | Smart Popup Reminders

A premium, lightweight, standalone desktop notes app built with Electron. ZenNotes sits quietly in your system tray and pops up instantly using a global shortcut, keeping your thoughts and reminders always one keystroke away.

## ✨ Features
- **Instant Access**: Press `Alt + Shift + N` from anywhere in Windows to toggle the app.
- **Glassmorphism UI**: A beautiful, modern, semi-transparent design.
- **Smart Reminders**: Set a date and time for any note, and the app will notify you when it's due.
- **Ultra-Fast Startup**: Custom VBScript launcher bypasses npm for zero-latency boot times.
- **Single Instance Lock**: Ensures only one copy of the app runs at a time, saving system resources.

## 🛠️ Requirements
- [Node.js](https://nodejs.org/) (which includes npm)
- Windows OS (Tested on Windows 10/11)

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "Notes popup project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the App**
   For development, you can start the app via:
   ```bash
   npm start
   ```

## 🎯 Creating a Desktop Shortcut (Windows)
For the best experience, use the provided VBScript launcher:
1. The repository includes a `launcher.vbs` script that bypasses npm for instant startup.
2. Create a Windows Shortcut (`.lnk`) pointing to `launcher.vbs` on your Desktop.
3. Right-click the shortcut -> Properties -> Change Icon, and select `icon.ico` for a polished look.

## 💻 Tech Stack
- **Frontend**: HTML5, Vanilla CSS, Vanilla JavaScript
- **Backend/Desktop Framework**: Electron.js

## 📝 License
MIT
