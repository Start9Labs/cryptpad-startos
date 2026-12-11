import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.10.2:2',
  releaseNotes: {
    en_US:
      'The Web Interface health check reports CryptPad ready only once its server answers successfully.',
    es_ES:
      'La comprobación de estado de la interfaz web indica que CryptPad está listo solo cuando su servidor responde correctamente.',
    de_DE:
      'Die Statusprüfung der Weboberfläche meldet CryptPad erst dann als bereit, wenn sein Server erfolgreich antwortet.',
    pl_PL:
      'Kontrola stanu interfejsu WWW zgłasza gotowość CryptPad dopiero wtedy, gdy jego serwer odpowiada poprawnie.',
    fr_FR:
      'La vérification d’état de l’interface web n’indique CryptPad prêt qu’une fois que son serveur répond correctement.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
