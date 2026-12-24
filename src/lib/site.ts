export const path = (route = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + route;
export const socials = [
  { name: 'GitHub', url: 'https://github.com/davidchen20' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/davidychen2523/' },
  { name: 'Email', url: 'mailto:davdyc@umich.edu' },
];
export const dateLabel = (date: Date) => date.toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});