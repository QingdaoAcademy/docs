import { defineThemeConfig } from 'vuepress-theme-plume';
import navbar from './navbar';
import collections from './collections';

export default defineThemeConfig({
  logo: '/logo.png',

  appearance: true,

  social: [{ icon: 'github', link: 'https://github.com/QingdaoAcademy/docs' }],
  navbarSocialInclude: ['github'],
  aside: true,
  outline: [2, 3],

  copyright: {
    license: 'CC-BY-NC-SA-4.0',
  },

  createTime: true,
  readAid: 'left',

  /* 站点页脚 */
  footer: false,

  // navbar,
  collections,
});
