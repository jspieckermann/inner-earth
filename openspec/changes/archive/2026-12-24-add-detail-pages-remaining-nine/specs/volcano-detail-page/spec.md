## ADDED Requirements

### Requirement: Detailseiten der letzten neun bekannten Vulkane
Montagne Pelée (`/volcano/pelee`), Soufrière Hills (`/volcano/soufriere-hills`), Elbrus (`/volcano/elbrus`), Ararat (`/volcano/ararat`), Damavand (`/volcano/damavand`), Taupō (`/volcano/taupo`), Ruapehu (`/volcano/ruapehu`), Hunga Tonga-Hunga Haʻapai (`/volcano/hunga-tonga-hunga-ha-apai`) und Erebus (`/volcano/erebus`) SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Zeigt die Mini-Karte keine Plattengrenze oder eine Grenze ohne Zacken, SHALL die Bildunterschrift das erklären. Umstrittene Deutungen SHALL der Text als solche nennen. Der Text SHALL keine aktuelle Warnstufe und keine Prognose nennen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen.

#### Scenario: Alle bekannten Vulkane haben eine Seite
- **WHEN** der Nutzer die Vorschau-Karte eines der 50 bekanntesten Vulkane öffnet
- **THEN** bietet sie „Mehr erfahren“ an

#### Scenario: Erebus ohne Plattengrenze
- **WHEN** der Nutzer `/volcano/erebus` öffnet
- **THEN** erklärt die Bildunterschrift, dass die nächste Plattengrenze weit entfernt ist, und der Querschnitt zeigt den Lavasee als eigenen Teil

#### Scenario: Ararat 1840
- **WHEN** der Nutzer `/volcano/ararat` öffnet
- **THEN** nennt der Text, dass umstritten ist, ob es 1840 auch einen Vulkanausbruch gab
