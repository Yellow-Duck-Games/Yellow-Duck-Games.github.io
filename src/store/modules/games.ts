import { defineStore } from 'pinia';
import type { Product } from '../ProductType';
import type { ProductState } from './ProductState';
import { generateProduct } from '../GenerateProduct';

const BasePath = '/products/games';

const products: Product[] = [
  generateProduct('super-tic-tac-toe',
    'Super Tic Tac Toe',
    `${BasePath}/super-tic-tac-toe`,
    'https://apps.apple.com/us/app/super-ttt-tic-tac-toe/id6747300434',
    'https://play.google.com/store/apps/details?id=com.yellduck.superttt'),
  generateProduct('block-line-up',
    'Block Line Up',
    `${BasePath}/block-line-up`,
    'https://apps.apple.com/us/app/block-line-up/id6446652739',
    'https://play.google.com/store/apps/details?id=com.YellDuck.BlockBash'),
  generateProduct('cosmic-dash',
    'Cosmic Dash',
    `${BasePath}/cosmic-dash`,
    'https://apps.apple.com/us/app/cosmic-dash/id6788219875',
    'https://play.google.com/store/apps/details?id=com.yellowduckgames.cosmicdash'),
  generateProduct('bee-sweeper',
    'Bee Sweeper',
    `${BasePath}/bee-sweeper`,
    'https://apps.apple.com/us/app/bee-sweeper/id6792990533',
    'https://play.google.com/store/apps/details?id=com.yellowduckgames.beesweeper',
    4),
  generateProduct('profitable',
    'Profitable: Venture Tycoon',
    `${BasePath}/profitable`,
    'https://apps.apple.com/us/app/profitable-venture-tycoon/id6831397868',
    'https://play.google.com/store/apps/details?id=com.yellowduckgames.profitable',
    4),
  // Browser game hosted on this site at /fix-the-invader/ (build of the fix-invader-web repo).
  generateProduct('fix-the-invader',
    'Fix the Invader',
    `${BasePath}/fix-the-invader`,
    '',
    '',
    4,
    '/fix-the-invader/'),
];

export const useGamesStore = defineStore({
  id: 'games',
  state: (): ProductState => ({
    title: 'Games',
    products,
  }),

  actions: {},
});