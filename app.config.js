// BASE_URL ustawia ścieżkę strony, np. BASE_URL=/mObywatel dla GitHub Pages.
module.exports = ({ config }) =>
  process.env.BASE_URL ? { ...config, experiments: { ...config.experiments, baseUrl: process.env.BASE_URL } } : config;
