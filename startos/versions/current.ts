import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.10.2:3',
  releaseNotes: {
    en_US:
      'Updates Node.js to 26.15.1, fixing CVE-2026-143945 and the issues in the December 9, 2026 Node.js security release.',
    es_ES:
      'Actualiza Node.js a 26.15.1, corrigiendo CVE-2026-143945 y los problemas de la versión de seguridad de Node.js del 9 de diciembre de 2026.',
    de_DE:
      'Aktualisiert Node.js auf 26.15.1 und behebt CVE-2026-143945 sowie die Probleme aus dem Node.js-Sicherheitsrelease vom 9. Dezember 2026.',
    pl_PL:
      'Aktualizuje Node.js do 26.15.1, usuwając CVE-2026-143945 oraz problemy z wydania bezpieczeństwa Node.js z 9 grudnia 2026 r.',
    fr_FR:
      'Met à jour Node.js vers 26.15.1, corrigeant CVE-2026-143945 et les problèmes de la version de sécurité de Node.js du 9 décembre 2026.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
