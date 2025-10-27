# Todo List - Airbus News Aggregator

## Setup & Infrastruktur

- [ ] **T-001** - Projektstruktur initialisieren (backend/, frontend/, docker-compose.yml)
- [ ] **T-007** - Docker-Compose konfigurieren
- [ ] **T-008** - README mit Setup-Anleitung generieren

## Backend (Node.js/Express)

- [ ] **T-002** - Express-Server mit /api/news Endpoint implementieren
- [ ] **T-003** - News-Fetcher schreiben, der API/RSS durchsucht
- [ ] **T-004** - Cache-System (in-memory) implementieren

## Frontend (React)

- [ ] **T-005** - React-Frontend mit Fetch-Call erstellen
- [ ] **T-006** - UI-Komponenten (ListView, Loading, ErrorState)

## User Stories / Features

- [ ] **US-001** - Als Nutzer möchte ich aktuelle Airbus-News sehen (mindestens 5 Artikel der letzten 3 Tage)
- [ ] **US-002** - Als Nutzer möchte ich auf den Originalartikel klicken können
- [ ] **US-003** - Als Entwickler möchte ich das System lokal starten können (docker compose up)
- [ ] **US-004** - Als Entwickler möchte ich leicht das Thema wechseln können (.env konfigurierbar)

## Testing & Validation

- [ ] Verifizieren: Zeit bis zum ersten News-Fetch < 5s
- [ ] Verifizieren: Mindestens 5 Artikel im Frontend angezeigt
- [ ] Verifizieren: docker compose up funktioniert ohne Fehler
- [ ] Verifizieren: Keyword austauschbar über .env

---

## Notizen

**Tech Stack:**
- Backend: Node.js v20+, Express, Axios/Node-Fetch
- Frontend: React
- Deployment: Docker Compose
- Datenquellen: NewsAPI.org oder RSS-Feeds

**Datenfluss Backend:**
Cronjob → Fetch Sources → Filter "Airbus" → Store in Memory → Serve via /api/news

**Non-Goals:**
- Keine persistente Datenbank (in-memory genügt)
- Kein komplexes Scraping oder NLP
- Kein User-Login