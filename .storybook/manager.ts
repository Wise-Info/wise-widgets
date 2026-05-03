import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Wise Widgets',
    brandUrl: './',
    brandImage: './logo.svg',
    colorPrimary: '#8854d0',
    colorSecondary: '#a55eea',
  }),
});
