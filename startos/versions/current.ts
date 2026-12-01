import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.10.2:0',
  releaseNotes: {
    en_US: `Updated CryptPad to 2026.10.2, which includes security fixes.

- Cleaning up inactive data no longer removes office documents that are still in use.
- The checkup page reports correctly again.

[Full upstream release notes](https://github.com/cryptpad/cryptpad/releases/tag/2026.10.2)`,
    es_ES: `Actualiza CryptPad a 2026.10.2, que incluye correcciones de seguridad.

- La limpieza de datos inactivos ya no elimina documentos de oficina que siguen en uso.
- La página de comprobación vuelve a mostrar resultados correctos.

[Notas completas de la versión original](https://github.com/cryptpad/cryptpad/releases/tag/2026.10.2)`,
    de_DE: `Aktualisiert CryptPad auf 2026.10.2, mit Sicherheitskorrekturen.

- Das Bereinigen inaktiver Daten entfernt keine Office-Dokumente mehr, die noch verwendet werden.
- Die Prüfseite zeigt wieder korrekte Ergebnisse an.

[Vollständige Upstream-Versionshinweise](https://github.com/cryptpad/cryptpad/releases/tag/2026.10.2)`,
    pl_PL: `Aktualizuje CryptPad do 2026.10.2, z poprawkami bezpieczeństwa.

- Czyszczenie nieaktywnych danych nie usuwa już dokumentów biurowych, które są nadal używane.
- Strona kontrolna ponownie wyświetla poprawne wyniki.

[Pełne informacje o wydaniu upstream](https://github.com/cryptpad/cryptpad/releases/tag/2026.10.2)`,
    fr_FR: `Met à jour CryptPad vers 2026.10.2, qui comprend des correctifs de sécurité.

- Le nettoyage des données inactives ne supprime plus les documents bureautiques encore utilisés.
- La page de vérification affiche de nouveau des résultats corrects.

[Notes de version complètes en amont](https://github.com/cryptpad/cryptpad/releases/tag/2026.10.2)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
