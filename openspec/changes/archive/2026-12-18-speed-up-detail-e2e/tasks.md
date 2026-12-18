## 1. Tests umbauen

- [x] 1.1 Ausgangslage messen: `npx playwright test` zweimal, Dauer und Anzahl der Tests festhalten (Kommentar am Ende dieser Datei). Prüfung: zwei Messwerte notiert.
- [x] 1.2 In `e2e/volcano-detail.spec.ts` den Test je Seite in die drei Stufen aus `design.md` Entscheidung 1 aufteilen, mit der Stichprobe `LAYOUT_SAMPLES` aus Entscheidung 2 samt Kommentar. Prüfung: `npx playwright test e2e/volcano-detail.spec.ts --list` zeigt je Seite einen vollständigen Desktop-Lauf und einen leichten Smartphone-Lauf, dazu die Stichprobe auf Tablet und Smartphone.
- [x] 1.3 Test, dass jede Kennung der Stichprobe eine fertige Detailseite ist. Prüfung: Mit einer unbekannten Kennung in der Stichprobe schlägt er fehl und nennt sie (einmal ausprobiert, dann zurückgesetzt).
- [x] 1.4 Die Smartphone-Prüfung erkennt waagrechtes Scrollen. Prüfung: Eine Seite außerhalb der Stichprobe mit absichtlich zu breitem Element lässt den leichten Lauf fehlschlagen (einmal ausprobiert, dann zurückgesetzt).

## 2. Ablauf und Messung

- [x] 2.1 Regel zur Pflege der Stichprobe (Entscheidung 3) in die Agentenbeschreibung von mr-orange aufnehmen, auf Englisch. Prüfung: Die Regel steht in `.claude/agents/mr-orange.md`.
- [x] 2.2 Volle Suite zweimal laufen lassen. Prüfung: grün bis auf bekannte, eigens verfolgte wackelige Tests; die Dauer liegt deutlich unter der Ausgangslage aus 1.1, und beide Werte stehen am Ende dieser Datei.
- [x] 2.3 Review durch mr-pink. Prüfung: keine offenen „must“-Befunde, `npm run lint` ohne Fehler.

<!-- Messwerte
Ausgangslage (18.12.2026, Stand Commit 384a067, 143 Tests, 2 Worker):
- Lauf 1: 8,6 min (2 fehlgeschlagen: Tablet Santorin und Vesuv, axe an der Zeitgrenze)
- Lauf 2: 7,5 min (1 fehlgeschlagen: bekannter Fokustest der Shell)

Nach dem Umbau (18.12.2026, 156 Tests, davon 21 zur Laufzeit übersprungen, 2 Worker):
- Lauf 1: 5,9 min, alle grün
- Lauf 2: 7,1 min, alle grün
Detailseiten-Tests zusammen rund 116 s Testzeit (44 Läufe). Den Rest bestimmen die Globus-Tests mit Software-WebGL (map-layers, volcano-preview, volcano-clusters zusammen rund 400 s).
-->
