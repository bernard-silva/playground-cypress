module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    // Original: https://playground.cyskills.com.br (fora do ar).
    // Agora aponta para a réplica local em ./app (yarn start).
    // Para usar outro endereço: CYPRESS_BASE_URL=https://... yarn cy:run
    baseUrl: 'http://localhost:3000',
    viewportWidth: 1920,
    viewportHeight: 1080,
    video: true
  },
};
