# Cosmic Astrology - RPi Deployment

A premium, localized astrology web application with 3D visuals, spiritual Hindi audio, and a "Cosmic Drone" background sound.

## Features
- **3D Earth Visualization**: High-tech Three.js earth with a cosmic wireframe.
- **Spiritual Audio**: Motivational Hindi readings with meditative background drone.
- **Human-Like TTS**: Smooth cadence and rhythm for a soulful experience.
- **Zodiac Logic**: Robust Rashi calculation based on DOB.

## Deployment on Raspberry Pi 4B

This repository is "ready to run" on a Raspberry Pi 4B (Python 3.13).

### Quick Setup
1. **Clone the Repo**
2. **Run the Installer:**
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
3. **Start the Server:**
   ```bash
   source venv/bin/activate
   python main.py
   ```

### Accessing the App
Open your browser and navigate to:
`http://<your-raspberry-pi-ip>:5000`

## Project Structure
- `main.py`: Flask backend server.
- `setup.sh`: Automated system and dependency installer.
- `index.html`: Stunning cosmic UI.
- `script.js`: Core logic for readings, zodiac, and audio effects.
- `style.css`: Premium gold/cosmos aesthetics.

---
Developed for TORO project.