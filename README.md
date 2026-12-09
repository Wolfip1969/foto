# Foto-Coach iPhone 17 Pro

Web-App (PWA) als Nachschlagewerk: Situations-Finder, Brennweiten, Einstellungen, Tour-Checklisten.
Läuft offline, Hell- und Dunkelmodus, ohne Konto und ohne Server-Logik.

## Veröffentlichen (GitHub Pages)
1. Öffentliches Repository anlegen und alle Dateien dieses Ordners hochladen.
2. Settings > Pages > Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
3. Nach ca. 1 Minute unter https://wolfip1969.github.io/foto/ erreichbar.

## Auf dem iPhone installieren
Seite in Safari öffnen > Teilen > Zum Home-Bildschirm.

## Inhalte ändern
Alle Texte stehen in `data.js`. Nach jeder Änderung in `sw.js` die `VERSION` hochzählen,
sonst zeigt das iPhone weiter die alte, zwischengespeicherte Fassung.
