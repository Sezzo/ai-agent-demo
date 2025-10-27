# Local Development Setup (ohne Docker)

## Voraussetzungen

- **Node.js v20+** (Download: https://nodejs.org/)
- **npm** (kommt mit Node.js)
- Ein Terminal/Kommandozeile

Überprüfe deine Installation:
```bash
node --version    # sollte v20.x.x oder höher sein
npm --version     # sollte 10.x.x oder höher sein
```

## Option 1: Zwei separate Terminal-Fenster

### Terminal 1 - Backend starten

```bash
# Navigiere ins Backend-Verzeichnis
cd backend

# Installiere Dependencies (nur beim ersten Mal nötig)
npm install

# Erstelle .env Datei (optional)
cp .env.example .env

# Starte den Backend-Server
npm start
```

**Output sollte so aussehen:**
```
Server running on http://localhost:5000
News keyword: Airbus
```

### Terminal 2 - Frontend starten

```bash
# Navigiere ins Frontend-Verzeichnis (von Projekt-Root)
cd frontend

# Installiere Dependencies (nur beim ersten Mal nötig)
npm install

# Starte den React Development Server
npm start
```

**Output sollte so aussehen:**
```
webpack compiled successfully
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

Browser öffnet sich automatisch auf **http://localhost:3000**

---

## Option 2: Mit npm-run-all (parallel in einem Terminal)

### Schritt 1: Setup

Installiere `npm-run-all` global (optional):
```bash
npm install -g npm-run-all
```

### Schritt 2: Package.json im Root-Verzeichnis erstellen

Erstelle eine `package.json` im Projekt-Root:

```json
{
  "name": "airbus-news-aggregator",
  "version": "1.0.0",
  "description": "Airbus News Aggregator - Full Stack Application",
  "scripts": {
    "backend": "cd backend && npm start",
    "frontend": "cd frontend && npm start",
    "start": "npm-run-all --parallel backend frontend",
    "dev": "npm-run-all --parallel backend frontend"
  }
}
```

### Schritt 3: Starten

```bash
npm start
```

Beide Services starten parallel in einem Terminal.

---

## Option 3: Manuelle Batch/Shell Scripts

### Windows - `start-dev.bat`

Erstelle Datei `start-dev.bat` im Projekt-Root:

```batch
@echo off
echo Starting Airbus News Aggregator...

REM Starte Backend in neuem Fenster
start cmd /k "cd backend && npm install && npm start"

REM Warte 3 Sekunden
timeout /t 3 /nobreak

REM Starte Frontend in neuem Fenster
start cmd /k "cd frontend && npm install && npm start"

echo.
echo ========================================
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ========================================
```

Führe aus:
```bash
start-dev.bat
```

### macOS/Linux - `start-dev.sh`

Erstelle Datei `start-dev.sh` im Projekt-Root:

```bash
#!/bin/bash

echo "Starting Airbus News Aggregator..."

# Starte Backend
cd backend
npm install > /dev/null 2>&1
npm start &
BACKEND_PID=$!

# Warte 3 Sekunden
sleep 3

# Starte Frontend
cd ../frontend
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!

echo "========================================
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5000"
echo "========================================="
echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Zum Beenden: kill $BACKEND_PID $FRONTEND_PID"
```

Führe aus:
```bash
chmod +x start-dev.sh
./start-dev.sh
```

---

## Environment-Variablen konfigurieren

### Backend (backend/.env)

```env
# Entwicklung
NODE_ENV=development
PORT=5000

# News-Einstellungen
NEWS_KEYWORD=Airbus          # Ändere das Wort hier
NEWS_API_KEY=your_api_key    # Optional von newsapi.org
CACHE_DURATION=30            # Cache in Minuten

# Optional für Development
DEBUG=true
```

### Frontend (frontend/.env.local)

```env
REACT_APP_API_URL=http://localhost:5000
```

---

## Schritt-für-Schritt Anleitung (Anfänger)

### Für Windows:

1. **Öffne PowerShell oder Command Prompt**

2. **Navigiere zum Projekt:**
   ```powershell
   cd C:\Users\sezgin\IdeaProjects\ai-agent-demo
   ```

3. **Öffne zwei neue Fenster (beide im Projekt-Root):**

   **Fenster 1:**
   ```powershell
   cd backend
   npm install
   npm start
   ```

   **Fenster 2:**
   ```powershell
   cd frontend
   npm install
   npm start
   ```

4. **Warte bis beide starten, dann öffne:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000/health

### Für macOS/Linux:

```bash
# Terminal 1
cd ai-agent-demo/backend
npm install
npm start

# Terminal 2 (neues Fenster)
cd ai-agent-demo/frontend
npm install
npm start
```

---

## Troubleshooting

### Problem: "Port 3000 already in use"
```bash
# Finde Prozess der Port 3000 nutzt
lsof -i :3000        # macOS/Linux

# Oder nutze einen anderen Port
PORT=3001 npm start   # Frontend auf Port 3001
```

### Problem: "Port 5000 already in use"
```bash
# Finde Prozess der Port 5000 nutzt
netstat -ano | findstr :5000  # Windows

# Oder nutze einen anderen Port
PORT=5001 npm start   # Backend auf Port 5001
```

### Problem: Module not found
```bash
# Lösche node_modules und installiere neu
rm -rf node_modules package-lock.json
npm install
```

### Problem: CORS Error im Frontend
Stelle sicher, dass `REACT_APP_API_URL` in `frontend/.env.local` gesetzt ist:
```env
REACT_APP_API_URL=http://localhost:5000
```

### Problem: Keine News werden angezeigt
- Warte 5-10 Sekunden beim ersten Start
- Überprüfe Backend-Logs auf Fehler
- Versuche Refresh-Button zu klicken
- Überprüfe Internet-Verbindung

---

## Entwickler-Tipps

### Hot Reload aktivieren
Beide Services unterstützen automatisches Neuladen:

**Backend:** Wird automatisch neu gestartet wenn `*.js` Dateien geändert werden (mit `nodemon` für noch bessere Performance)

**Frontend:** Hot Module Replacement (HMR) ist in React Scripts eingebaut

### Nodemon für Better Backend Development

```bash
cd backend
npm install --save-dev nodemon
```

Füge in `backend/package.json` hinzu:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

Starte dann mit:
```bash
npm run dev
```

### Logs monitoren

**Backend-Logs:**
```bash
npm start 2>&1 | tee backend.log
```

**Frontend-Logs:**
Öffne Browser DevTools (F12) → Console tab

---

## Ports & URLs

| Service | URL | Port | Beschreibung |
|---------|-----|------|-------------|
| Frontend | http://localhost:3000 | 3000 | React App |
| Backend API | http://localhost:5000/api/news | 5000 | News Endpoint |
| Health Check | http://localhost:5000/health | 5000 | Server Status |

---

## Performance-Tipps

### Backend optimieren
- Nutze einen NewsAPI Key von https://newsapi.org (kostenlos)
- Erhöhe `CACHE_DURATION` für weniger API-Calls
- Überprüfe Internet-Geschwindigkeit bei RSS-Fetching

### Frontend optimieren
- DevTools → Network → Throttling testen
- Lighthouse Audit durchführen (DevTools)
- Build für Production: `npm run build`

---

## Für Production Builds

### Frontend builden
```bash
cd frontend
npm run build
```

Output in `frontend/build/` - kann dann statisch served werden.

### Backend für Production
```bash
cd backend
NODE_ENV=production npm start
```

---

**Fertig!** 🚀 Deine lokale Entwicklungsumgebung läuft jetzt!
