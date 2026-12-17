import { Snowfall } from './falling-snow.js';

const month = new Date().getMonth();
if (month >= 10 || month === 0) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const getColors = (dark) => (dark ? ['#ffffff'] : ['#1f2937']);
  const snow = new Snowfall({ colors: getColors(mq.matches) });
  mq.addEventListener('change', (e) => {
    snow.update({ colors: getColors(e.matches) });
  });
}
