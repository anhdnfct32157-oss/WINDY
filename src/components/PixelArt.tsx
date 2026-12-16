import React, { useEffect, useState } from 'react';

export type WasteCategory = 'organic' | 'recyclable' | 'residual' | 'hazardous';
export type MascotMood = 'happy' | 'cheer' | 'surprised' | 'sad';

export type PixelIconId =
  | 'sprout'
  | 'drop'
  | 'earth'
  | 'star'
  | 'heart'
  | 'medal'
  | 'gamepad'
  | 'book'
  | 'search'
  | 'lightbulb'
  | 'soundOn'
  | 'soundOff'
  | 'leaf'
  | 'warning'
  | 'check'
  | 'cross'
  | 'trophy'
  | 'banana'
  | 'apple'
  | 'fishbone'
  | 'rice'
  | 'coffee'
  | 'teabag'
  | 'leaves'
  | 'eggshell'
  | 'watermelon'
  | 'bread'
  | 'coconut'
  | 'cornCob'
  | 'plasticBottle'
  | 'can'
  | 'cardboard'
  | 'milkCarton'
  | 'glassBottle'
  | 'notebook'
  | 'plasticCup'
  | 'yogurtCup'
  | 'metalSpoon'
  | 'newspaper'
  | 'shampooBottle'
  | 'dirtyBag'
  | 'tissue'
  | 'diaper'
  | 'brokenCeramic'
  | 'pizzaBox'
  | 'styrofoam'
  | 'straw'
  | 'cigarette'
  | 'sponge'
  | 'rubberBand'
  | 'brokenRuler'
  | 'snackWrapper'
  | 'pen'
  | 'mask'
  | 'battery'
  | 'bulb'
  | 'medicine'
  | 'sprayCan'
  | 'thermometer'
  | 'brokenPhone'
  | 'oilBottle'
  | 'nailPolish';

/**
 * Bộ render lưới pixel 16x16 bằng SVG crispEdges.
 * Mỗi ký tự tương ứng 1 mã màu trong palette -> tạo pixel art sắc nét, siêu nhẹ.
 */
interface GridDef {
  palette: Record<string, string>;
  rows: string[];
}

const O = '#3A4552'; // Viền pixel đậm đồng nhất

const SPRITES: Record<PixelIconId, GridDef> = {
  // --- ICON GIAO DIỆN & BIỂU TƯỢNG ---
  sprout: {
    palette: { O, g: '#7ED386', l: '#CFEFB5', b: '#B9845A', d: '#8D5B3C' },
    rows: [
      '................',
      '....OOO..OOO....',
      '...OllgOOgllO...',
      '..OlllgOOglllO..',
      '..OgggO..OgggO..',
      '...OOO.OO.OOO...',
      '.......OO.......',
      '.......OgO......',
      '.......OgO......',
      '......OggO......',
      '...OOOOOOOOOO...',
      '..ObbbbbbbbbbO..',
      '..OddddddddddO..',
      '...ObbbbbbbbO...',
      '....OOOOOOOO....',
      '................',
    ],
  },
  drop: {
    palette: { O, b: '#78B9F2', l: '#BFE0FF', w: '#FFFFFF' },
    rows: [
      '.......OO.......',
      '......OllO......',
      '.....OllllO.....',
      '.....OllllO.....',
      '....OllbbllO....',
      '...OllbbbbllO...',
      '...OlwbbbbbllO..',
      '..OlwbbbbbbbblO.',
      '..OlwbbbbbbbblO.',
      '..OllbbbbbbbblO.',
      '...ObbbbbbbbblO.',
      '...ObbbbbbbbbbO.',
      '....ObbbbbbbbO..',
      '.....ObbbbbbO...',
      '......OOOOOO....',
      '................',
    ],
  },
  earth: {
    palette: { O, s: '#7FC2F5', l: '#BFE0FF', g: '#7FD18C', d: '#5AA867' },
    rows: [
      '....OOOOOOOO....',
      '..OOssggggssOO..',
      '.OssggggggssslO.',
      '.Osgggdggssssll.',
      'OssggddgsssssggO',
      'OsssggggsssggggO',
      'OssssssggggggddO',
      'OssssssgggggggdO',
      'OsssggggsssssggO',
      'OsssggdsssssssOO',
      '.Olsgggssssssll.',
      '.OllssssssssllO.',
      '..OOllssssllOO..',
      '....OOOOOOOO....',
      '................',
      '................',
    ],
  },
  star: {
    palette: { O, y: '#FFD25A', l: '#FFE9A8', w: '#FFF8E7' },
    rows: [
      '.......OO.......',
      '......OyyO......',
      '......OllO......',
      '.....OlyylO.....',
      '.OOOOOlyylOOOOO.',
      'OyyyyylyylyyyyyO',
      '.OywyyyyyyyyyyO.',
      '..OyyyyyyyyyyO..',
      '...OyyyyyyyyO...',
      '...OyyyyyyyyO...',
      '..OyyyyOOyyyyO..',
      '..OyyyO..OyyyO..',
      '.OyyyO....OyyyO.',
      '.OOOO......OOOO.',
      '................',
      '................',
    ],
  },
  heart: {
    palette: { O, r: '#FF859B', l: '#FFC9D3', w: '#FFF8E7' },
    rows: [
      '................',
      '..OOOO....OOOO..',
      '.OllllO..OrrrrO.',
      'OlwlllrOOrrrrrrO',
      'OlwrrrrrrrrrrrrO',
      'OllrrrrrrrrrrrrO',
      'OrrrrrrrrrrrrrrO',
      '.OrrrrrrrrrrrrO.',
      '..OrrrrrrrrrrO..',
      '...OrrrrrrrrO...',
      '....OrrrrrrO....',
      '.....OrrrrO.....',
      '......OrrO......',
      '.......OO.......',
      '................',
      '................',
    ],
  },
  medal: {
    palette: { O, b: '#78B9F2', p: '#FF98AD', y: '#FFD25A', l: '#FFE9A8' },
    rows: [
      '..OOOO....OOOO..',
      '..ObbO....OppO..',
      '...ObbO..OppO...',
      '....ObbOOppO....',
      '.....OOOOOO.....',
      '....OllllllO....',
      '...OlyyyyyylO...',
      '..OlyyOyyOyylO..',
      '..OlyyOyyOyylO..',
      '..OlyyyyyyyylO..',
      '..OlyyOyyyOylO..',
      '...OlyOOOOylO...',
      '....OllllllO....',
      '.....OOOOOO.....',
      '................',
      '................',
    ],
  },
  gamepad: {
    palette: { O, v: '#DCD0FF', d: '#B7A4F2', r: '#FF859B', b: '#78B9F2', y: '#FFD25A' },
    rows: [
      '................',
      '................',
      '..OOOOOOOOOOOO..',
      '.OvvvvvvvvvvvvO.',
      'OvvOvvvvvvvvvvvO',
      'OvOOOvvvOvvOrOvO',
      'OvvOvvvvOObOvOyO',
      'OvvvvvvvvvvvvvvO',
      'OvvvOOOOOOOOvvvO',
      'OvvOddddddddOvvO',
      '.OO..........OO.',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  book: {
    palette: { O, g: '#BFEBD7', d: '#7CC7A4', c: '#FFF8E7', y: '#FFE9A8' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.OggggggggggggO.',
      '.OgddddddddddgO.',
      '.OgdOccccccOdgO.',
      '.OgdOcyyyycOdgO.',
      '.OgdOccccccOdgO.',
      '.OgdOccccccOdgO.',
      '.OgdOcyyyycOdgO.',
      '.OgdOccccccOdgO.',
      '.OgdOOOOOOOOdgO.',
      '.OgddddddddddgO.',
      '.OggggggggggggO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
    ],
  },
  search: {
    palette: { O, s: '#BFE0FF', w: '#FFFFFF', b: '#8A9CAE' },
    rows: [
      '....OOOOOO......',
      '..OOssssssOO....',
      '.OsswwssssssO...',
      '.OswssssssssO...',
      'OssssssssssssO..',
      'OssssssssssssO..',
      'OssssssssssssO..',
      'OssssssssssssO..',
      '.OssssssssssO...',
      '.OssssssssssOO..',
      '..OOssssssOObbO.',
      '....OOOOOO.ObbO.',
      '............ObbO',
      '.............OOO',
      '................',
      '................',
    ],
  },
  lightbulb: {
    palette: { O, y: '#FFE9A8', g: '#FFD25A', w: '#FFF8E7', m: '#9FAEC0' },
    rows: [
      '.....OOOOOO.....',
      '...OOyyyyyyOO...',
      '..OyywwyyyyyyO..',
      '..OywyyyyyyyyO..',
      '.OyyyyyggyyyyyO.',
      '.OyyyygyygyyyyO.',
      '.OyyyyyggyyyyyO.',
      '..OyyyyggyyyyO..',
      '..OyyyyggyyyyO..',
      '...OyyyyyyyyO...',
      '....OOOOOOOO....',
      '....OmmmmmmO....',
      '....OmmmmmmO....',
      '.....OOOOOO.....',
      '................',
      '................',
    ],
  },
  soundOn: {
    palette: { O, b: '#78B9F2', l: '#BFE0FF' },
    rows: [
      '................',
      '.......OO.......',
      '......OllO..OO..',
      '.....OlllO....O.',
      '..OOOOlllO.OO..O',
      '.ObbbblllO...O.O',
      '.ObbbblllO.O.O.O',
      '.ObbbblllO.O.O.O',
      '.ObbbblllO...O.O',
      '..OOOOlllO.OO..O',
      '.....OlllO....O.',
      '......OllO..OO..',
      '.......OO.......',
      '................',
      '................',
      '................',
    ],
  },
  soundOff: {
    palette: { O, m: '#C4CDD6', r: '#FF859B' },
    rows: [
      '................',
      '.......OO.......',
      '......OmmO......',
      '.....OmmmO.O..O.',
      '..OOOOmmmO..OO..',
      '.OmmmmmmmO..rr..',
      '.OmmmmmmmO.r..r.',
      '.OmmmmmmmO.r..r.',
      '.OmmmmmmmO..rr..',
      '..OOOOmmmO..OO..',
      '.....OmmmO.O..O.',
      '......OmmO......',
      '.......OO.......',
      '................',
      '................',
      '................',
    ],
  },
  leaf: {
    palette: { O, g: '#7FD18C', l: '#CFEFB5', d: '#58A765' },
    rows: [
      '................',
      '........OOOOOO..',
      '......OOllllllO.',
      '....OOllllggggO.',
      '...OlllggggdddO.',
      '..OllggggddddO..',
      '..OlgdddddddO...',
      '.OlgdddddddO....',
      '.OgdddOOOOO.....',
      '.OgddO..........',
      '.OgdO...........',
      'OgdO............',
      'OO..............',
      '................',
      '................',
      '................',
    ],
  },
  warning: {
    palette: { O, y: '#FFD25A', l: '#FFE9A8', r: '#FF859B' },
    rows: [
      '.......OO.......',
      '......OllO......',
      '.....OlyylO.....',
      '.....OlyylO.....',
      '....OlyOOylO....',
      '...OlyyOOyylO...',
      '...OlyyOOyylO...',
      '..OlyyyOOyyylO..',
      '..OlyyyOOyyylO..',
      '.OlyyyyyyyyyylO.',
      '.OlyyyyOOyyyylO.',
      'OlyyyyyOOyyyyylO',
      'OlyyyyyyyyyyyylO',
      '.OOOOOOOOOOOOOO.',
      '................',
      '................',
    ],
  },
  check: {
    palette: { O, g: '#66C97A', l: '#CFEFB5' },
    rows: [
      '................',
      '............OO..',
      '...........OllO.',
      '..........OllgO.',
      '.........OllgO..',
      '..OO....OllgO...',
      '.OllO..OllgO....',
      '.OllgOOllgO.....',
      '..OllgllgO......',
      '...OllggO.......',
      '....OggO........',
      '.....OO.........',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  cross: {
    palette: { O, r: '#FF859B', l: '#FFC9D3' },
    rows: [
      '................',
      '..OO........OO..',
      '.OllO......OrrO.',
      '.OllrO....OrrrO.',
      '..OllrO..OrrrO..',
      '...OllrOOrrrO...',
      '....OrrrrrrO....',
      '....OrrrrrrO....',
      '...OrrrOOrrrO...',
      '..OrrrO..OrrrO..',
      '.OrrrO....OrrrO.',
      '.OrrO......OrrO.',
      '..OO........OO..',
      '................',
      '................',
      '................',
    ],
  },
  trophy: {
    palette: { O, y: '#FFD25A', l: '#FFE9A8', b: '#B9845A' },
    rows: [
      '...OOOOOOOOOO...',
      '..OllllllllllO..',
      'OOlyyyyyyyyyylOO',
      'OlyyyyyyyyyyyyylO'.slice(0, 16),
      'OOlyyyyyyyyyylOO',
      '.OOyyyyyyyyyyOO.',
      '...OyyyyyyyyO...',
      '....OyyyyyyO....',
      '.....OyyyyO.....',
      '......OyyO......',
      '......OyyO......',
      '....OOyyyyOO....',
      '...ObbbbbbbbO...',
      '...OOOOOOOOOO...',
      '................',
      '................',
    ],
  },

  // --- RÁC HỮU CƠ ---
  banana: {
    palette: {
      O: '#1A1E24',
      w: '#FFFDF2',
      l: '#FFF04D',
      y: '#FFD400',
      d: '#DFB300',
      s: '#B89200',
      g: '#A4B82B',
    },
    rows: [
      '........................',
      '........................',
      '........................',
      '........................',
      '...........OOO..........',
      '..........OgylO.........',
      '.........OwyyyO.........',
      '........OwyyyyO.........',
      '.......OlyyyyydO........',
      '.......OlyydyyydO.......',
      '...OOOOOlyydyydddO......',
      '..OyyyyOlyydyddddO.OOO..',
      '..OsssOOlyyyyydddOOyyO..',
      '...OOwwyyyyyyyydddyyO...',
      '..OwwyyyyyyyyyyddddOO...',
      '.OwlyyyyyyyOOddddddyyO..',
      '.OyyyyyyyyO..OddddddyO..',
      '.OyyyyyOOO....OOOddddO..',
      '.OOOOOO..........OOOOO..',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
    ],
  },
  apple: {
    palette: { O, r: '#FF859B', c: '#FFF8E7', b: '#8D5B3C', g: '#7FD18C' },
    rows: [
      '.......OO.......',
      '......ObbOgO....',
      '.....OOOOOOO....',
      '...OrrrrrrrrrO..',
      '..OrrrrrrrrrrrO.',
      '...OcccccccccO..',
      '....OccOcccOO...',
      '.....OcccccO....',
      '.....OcccccO....',
      '....OcccccOcO...',
      '...OrrrrrrrrrO..',
      '..OrrrrrrrrrrrO.',
      '...OOrrrrrrrOO..',
      '.....OOOOOOO....',
      '................',
      '................',
    ],
  },
  fishbone: {
    palette: { O, w: '#FFF8E7', s: '#D5DEE6' },
    rows: [
      '................',
      '................',
      '..OO....O..O..O.',
      '.OwwO...O..O..O.',
      'OwwOwOOOOOOOOOO.',
      'OwwwwwwwwwwwwwOO',
      'OwwOwOOOOOOOOwOO',
      '.OwwO...O..O..O.',
      '..OO....O..O..O.',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  rice: {
    palette: { O, w: '#FFFFFF', c: '#FFF3D6', b: '#78B9F2', d: '#5293CE' },
    rows: [
      '................',
      '.....OOOOOO.....',
      '...OOwwwwwwOO...',
      '..OwwccwwccwwO..',
      '.OwwwwwwwwwwwwO.',
      '.OOOOOOOOOOOOOO.',
      '.ObbbbbbbbbbbbO.',
      '..ObbddddddbbO..',
      '..ObbbbbbbbbbO..',
      '...ObbbbbbbbO...',
      '....OOOOOOOO....',
      '...OddddddddO...',
      '...OOOOOOOOOO...',
      '................',
      '................',
      '................',
    ],
  },
  coffee: {
    palette: { O, d: '#6E4730', b: '#9B6F47', c: '#FFE9A8' },
    rows: [
      '................',
      '.......OO.......',
      '......OddO......',
      '.....OddbdO.....',
      '....OddbbddO....',
      '...OdbbbbbddO...',
      '..OdbbbbbbbbdO..',
      '..ObbbbddddddO..',
      '.OddddddddddddO.',
      '.OccccccccccccO.',
      '..OccccccccccO..',
      '...OOOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  teabag: {
    palette: { O, w: '#FFF8E7', t: '#E6CFA8', g: '#7FD18C', s: '#8D9BA8' },
    rows: [
      '.......OOOO.....',
      '......OggggO....',
      '......OggggO....',
      '......OsOOO.....',
      '......Os........',
      '....OOOOOO......',
      '...OwwwwwwO.....',
      '..OwwwwwwwwO....',
      '..OwttttttwO....',
      '..OwttttttwO....',
      '..OwttttttwO....',
      '..OwwwwwwwwO....',
      '...OOOOOOOO.....',
      '................',
      '................',
      '................',
    ],
  },
  leaves: {
    palette: {
      O,
      m: '#7C4A21',
      l: '#FFE680',
      y: '#F5B041',
      d: '#D3752B',
      h: '#D4F5A8',
      g: '#7ED36A',
      s: '#4BA64F',
    },
    rows: [
      '........................',
      '........................',
      '..................OOO...',
      '................OOhhO...',
      '...............OhhmhO...',
      '...OOO........OhhmggO...',
      '..OlllOO.....OhhmggsO...',
      '..OlmlllOO..OhgmggssO...',
      '..OlymyyyyO.OgmggssO....',
      '...OlymyyydOOmggssOO....',
      '...OlyymyyddOmssOOO.....',
      '....OlyymddOmOOO........',
      '.....OlymmdO............',
      '......OydmdO............',
      '.......OOOmO............',
      '.........OmO............',
      '..........OmO...........',
      '...........OmO..........',
      '...........OOO..........',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
    ],
  },
  eggshell: {
    palette: { O, w: '#FFF8E7', c: '#FFE9C6' },
    rows: [
      '................',
      '................',
      '................',
      '................',
      '..OO..OO..OO....',
      '.OwwOOwwOOwwO...',
      'OwwwwwwwwwwwwO..',
      'OwwccccccccwwO..',
      'OccccccccccccO..',
      '.OccccccccccO...',
      '..OOccccccOO....',
      '....OOOOOO......',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  watermelon: {
    palette: { O, r: '#FF7D94', g: '#66C97A', l: '#CFEFB5', k: '#3A4552' },
    rows: [
      '................',
      '.......OO.......',
      '......OrrO......',
      '.....OrkrrO.....',
      '....OrrrrkrO....',
      '...OrrkrrrrrO...',
      '..OrrrrrrrrrkO..',
      '.OrrrkrrrrrrkrO.',
      '.OllllllllllllO.',
      '.OggggggggggggO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  bread: {
    palette: { O, b: '#D3975E', c: '#FFE9A8', d: '#A46A3C' },
    rows: [
      '................',
      '...OOOOOOOOOO...',
      '..ObbbbbbbbbbO..',
      '.ObbccccccccbbO.',
      '.ObccccccccccbO.',
      '..ObccccccccbO..',
      '..ObccccccccbO..',
      '..ObccccccccbO..',
      '..ObccccccccbO..',
      '..OddddddddddO..',
      '...OOOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  coconut: {
    palette: { O, g: '#7FD18C', d: '#58A765', w: '#FFF8E7', b: '#8D5B3C' },
    rows: [
      '.....OOOOOO.....',
      '...OOggggggOO...',
      '..OgwwwwwwwwgO..',
      '.OgwwbbbbbbwwgO.',
      '.OgwbbbbbbbbwgO.',
      '.OggwwwwwwwwggO.',
      '.OggggggggggggO.',
      '.OgggddddddgggO.',
      '..OggddddddggO..',
      '...OOddddddOO...',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  cornCob: {
    palette: { O, y: '#FFD25A', l: '#FFE9A8', g: '#7FD18C' },
    rows: [
      '......OOOO......',
      '.....OlyylO.....',
      '....OyllylyO....',
      '....OyylllyO....',
      '....OlyylylO....',
      '....OyylllyO....',
      '...OgOyyyyOgO...',
      '..OggOyyyyOggO..',
      '..OgggOOOOgggO..',
      '...OggggggggO...',
      '....OggggggO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
    ],
  },

  // --- RÁC TÁI CHẾ ---
  plasticBottle: {
    palette: { O, b: '#78B9F2', l: '#BFE0FF', w: '#FFFFFF', c: '#81D8B0' },
    rows: [
      '......OOOO......',
      '......ObbO......',
      '......OOOO......',
      '.....OllllO.....',
      '....OllwwllO....',
      '....OllwwllO....',
      '....OcccccOO....',
      '....OcccccOO....',
      '....OllwwllO....',
      '....OllwwllO....',
      '....OllllllO....',
      '....ObbbbbbO....',
      '....ObbbbbbO....',
      '.....OOOOOO.....',
      '................',
      '................',
    ],
  },
  can: {
    palette: { O, s: '#CBD5E1', r: '#FF859B', l: '#FFC9D3', w: '#FFFFFF' },
    rows: [
      '.....OOOOOO.....',
      '....OssssssO....',
      '....OOOOOOOO....',
      '....OrwrrrrO....',
      '....OrwllllO....',
      '....OrwllllO....',
      '....OrwrrrrO....',
      '....OrwrrrrO....',
      '....OrwllllO....',
      '....OrwrrrrO....',
      '....OssssssO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  cardboard: {
    palette: { O, b: '#D8A473', d: '#B57F4E', t: '#FFE9A8' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.ObbbbObbObbbbO.',
      '.ObbbbOttObbbbO.',
      '.OOOOOOOOOOOOOO.',
      '.ObbbbOttObbbbO.',
      '.ObbbbbbbbbbbbO.',
      '.ObbbbbbbbbbbbO.',
      '.ObbddddddddbbO.',
      '.ObbbbbbbbbbbbO.',
      '.ObbbbbbbbbbbbO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  milkCarton: {
    palette: { O, w: '#FFFFFF', b: '#78B9F2', l: '#BFE0FF' },
    rows: [
      '......OOOO......',
      '.....OllllO.....',
      '....OllllllO....',
      '....OOOOOOOO....',
      '....OwwwwwwO....',
      '....OwbbbbwO....',
      '....OwbllbwO....',
      '....OwbbbbwO....',
      '....OwwwwwwO....',
      '....OllllllO....',
      '....OllllllO....',
      '....ObbbbbbO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
    ],
  },
  glassBottle: {
    palette: { O, g: '#82D1A3', l: '#BFEBD7', w: '#FFFFFF', b: '#C79363' },
    rows: [
      '......OOOO......',
      '......ObbO......',
      '......OggO......',
      '......OlgO......',
      '.....OllggO.....',
      '....OlwggggO....',
      '....OlwggggO....',
      '....OlwllllO....',
      '....OlwllllO....',
      '....OlwggggO....',
      '....OggggggO....',
      '....OggggggO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
    ],
  },
  notebook: {
    palette: { O, v: '#DCD0FF', d: '#B6A2F0', w: '#FFFFFF', m: '#94A3B8' },
    rows: [
      '..OOOOOOOOOOOO..',
      '.OmOvvvvvvvvvvO.',
      '.OOvvvvwwwwvvvO.',
      '.OmOvvvwwwwvvvO.',
      '.OOvvvvvvvvvvvO.',
      '.OmOvvvvvvvvvvO.',
      '.OOvvvddddddvvO.',
      '.OmOvvvvvvvvvvO.',
      '.OOvvvvvvvvvvvO.',
      '.OmOvvvvvvvvvvO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  plasticCup: {
    palette: { O, l: '#D9ECFF', w: '#FFFFFF', b: '#78B9F2' },
    rows: [
      '....OOOOOOOO....',
      '...OllllllllO...',
      '..OOOOOOOOOOOO..',
      '...OlwllllllO...',
      '...OlwllllllO...',
      '....ObbbbbbO....',
      '....ObllllbO....',
      '....OlwllllO....',
      '.....OllllO.....',
      '.....OllllO.....',
      '......OOOO......',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  yogurtCup: {
    palette: { O, w: '#FFFFFF', p: '#FFC9D3', r: '#FF859B' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.OrrrrrrrrrrrrO.',
      '..OOOOOOOOOOOO..',
      '...OwwwwwwwwO...',
      '...OwwppppwwO...',
      '...OwwppppwwO...',
      '....OwwwwwwO....',
      '....OwwwwwwO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  metalSpoon: {
    palette: { O, s: '#CBD5E1', w: '#FFFFFF', d: '#94A3B8' },
    rows: [
      '......OOOO......',
      '.....OwsddO.....',
      '....OwssssdO....',
      '....OsssssdO....',
      '.....OssssO.....',
      '......OssO......',
      '......OssO......',
      '......OssO......',
      '......OssO......',
      '......OssO......',
      '......OssO......',
      '......OddO......',
      '.......OO.......',
      '................',
      '................',
      '................',
    ],
  },
  newspaper: {
    palette: { O, w: '#F8FAFC', g: '#CBD5E1', d: '#64748B' },
    rows: [
      '..OOOOOOOOOOOO..',
      '.OwwwwwwwwwwwwO.',
      '.OwddddwwddddwO.',
      '.OwggggwwddddwO.',
      '.OwggggwwwwwwwO.',
      '.OwwwwwwwwwwwwO.',
      '.OwddddwwggggwO.',
      '.OwggggwwggggwO.',
      '.OwddddwwddddwO.',
      '.OwwwwwwwwwwwwO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  shampooBottle: {
    palette: { O, m: '#BFEBD7', d: '#73C6A2', w: '#FFFFFF' },
    rows: [
      '....OOOOOO......',
      '....OmmmmO......',
      '......OO........',
      '.....OOOO.......',
      '...OOmmmmOO.....',
      '..OmwmmmmmmO....',
      '..OmwmmmmmmO....',
      '..OmmddddmmO....',
      '..OmmddddmmO....',
      '..OmmmmmmmmO....',
      '..OmmmmmmmmO....',
      '...OOOOOOOO.....',
      '................',
      '................',
      '................',
      '................',
    ],
  },

  // --- RÁC CÒN LẠI ---
  dirtyBag: {
    palette: { O, p: '#FFC9D3', d: '#9B7C67', s: '#E2E8F0' },
    rows: [
      '...OO......OO...',
      '..OppO....OppO..',
      '..OppO....OppO..',
      '..OpppOOOOpppO..',
      '.OppppppppppppO.',
      '.OpppddpppppppO.',
      '.OppddddppppppO.',
      '.OpppddppppddpO.',
      '.OppppppppddppO.',
      '.OppppppppppppO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  tissue: {
    palette: { O, w: '#FFFFFF', s: '#E2E8F0', d: '#C8A986' },
    rows: [
      '................',
      '....OOOOO.......',
      '...OwwwwwOO.....',
      '..OwwddwwwwOO...',
      '.OwwwddwwwwwwO..',
      '.OwwwwsswwddwO..',
      '..OwwwsswwddO...',
      '...OwwwwwwwO....',
      '....OOOOOOO.....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  diaper: {
    palette: { O, w: '#FFFFFF', b: '#BFE0FF', l: '#FFE9A8' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.ObbbbbbbbbbbbO.',
      '.OwwwwwwwwwwwwO.',
      '.OwwllllllllwwO.',
      '..OwwwwwwwwwwO..',
      '...OwwwwwwwwO...',
      '....OwwwwwwO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  brokenCeramic: {
    palette: { O, w: '#FFFFFF', b: '#BFE0FF', s: '#CBD5E1' },
    rows: [
      '................',
      '..........OO....',
      '.........OwwO...',
      '..OOOOO..ObbO...',
      '.OwwwwwO..OO....',
      '.ObbbbbO........',
      '.OwwswwwOOwwO...',
      '..OwwswwwwbbO...',
      '...OOwwwwwwO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  pizzaBox: {
    palette: { O, b: '#D8A473', g: '#A97846', r: '#FF859B', y: '#FFD25A' },
    rows: [
      '..OOOOOOOOOOOO..',
      '.ObbbbbbbbbbbbO.',
      '.ObbggggggggbbO.',
      '.ObbggyyyyggbbO.',
      '.ObbggyrryggbbO.',
      '.ObbggyyyyggbbO.',
      '.ObbggggggggbbO.',
      '.ObbbbbbbbbbbbO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  styrofoam: {
    palette: { O, w: '#FFFFFF', s: '#E2E8F0', g: '#CBD5E1' },
    rows: [
      '..OOOOOOOOOOOO..',
      '.OwwwwwwwwwwwwO.',
      '.OssssssssssssO.',
      '.OOOOOOOOOOOOOO.',
      '.OwwwwwwwwwwwwO.',
      '.OwggggggggggwO.',
      '.OwwwwwwwwwwwwO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  straw: {
    palette: { O, p: '#FF98AD', w: '#FFFFFF' },
    rows: [
      '........OOOOO...',
      '.......OppppwO..',
      '.......OwwpppO..',
      '.......OppO.....',
      '......OppO......',
      '.....OwwO.......',
      '....OppO........',
      '...OppO.........',
      '..OwwO..........',
      '.OppO...........',
      '.OOO............',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  cigarette: {
    palette: { O, b: '#E2A76F', w: '#FFFFFF', g: '#CBD5E1', r: '#FF859B' },
    rows: [
      '................',
      '............OO..',
      '...........OggO.',
      '.OOOOOOOOOOOO...',
      'ObbbbwwwwwwrgO..',
      'ObbbbwwwwwwrgO..',
      '.OOOOOOOOOOOO...',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  sponge: {
    palette: { O, y: '#FFE9A8', g: '#7FD18C', d: '#E5B85B' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.OggggggggggggO.',
      '.OyyyyydyyyyyyO.',
      '.OyydyyyyydyyyO.',
      '.OyyyyydyyyyyyO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  rubberBand: {
    palette: { O, y: '#FFD25A', r: '#FF98AD' },
    rows: [
      '................',
      '....OOOOOOOO....',
      '..OOyyyyyyyyOO..',
      '.OyyOOOOOOOOyyO.',
      '.OyO........OyO.',
      '.OyyOOOOOOOOyyO.',
      '..OOyyyyyyyyOO..',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  brokenRuler: {
    palette: {
      O,
      k: '#1E293B',
      w: '#FFFFFF',
      l: '#D6ECFF',
      b: '#78B9F2',
      d: '#4A8BD1',
    },
    rows: [
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '.OOOOOOOOOOO............',
      'OwwkwwkwwkwO............',
      'OllkllkllklO............',
      'ObbbbbbbbbbbO...........',
      'OddddddddddO..O.........',
      '.OOOOOOOOOO..OOOOOOOOOO.',
      '............OwwkwwkwwkwO',
      '.............OlkllkllklO',
      '............ObbbbbbbbbbO',
      '.............OdddddddddO',
      '..............OOOOOOOOO.',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
      '........................',
    ],
  },
  snackWrapper: {
    palette: { O, y: '#FFD25A', r: '#FF859B', w: '#FFF8E7' },
    rows: [
      '..OOOOOOOOOOOO..',
      '.OrrrrrrrrrrrrO.',
      '..OyyyyyyyyyyO..',
      '..OyywwrrwwyyO..',
      '..OyywrrrrwyyO..',
      '..OyywwrrwwyyO..',
      '..OyyyyyyyyyyO..',
      '.OrrrrrrrrrrrrO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  pen: {
    palette: { O, b: '#78B9F2', w: '#FFFFFF', m: '#64748B' },
    rows: [
      '..........OO....',
      '.........ObbO...',
      '........ObbbwO..',
      '.......ObbbwO...',
      '......ObbbwO....',
      '.....ObbbwO.....',
      '....ObbbwO......',
      '...ObbbwO.......',
      '..OmmmO.........',
      '.OmmO...........',
      '.OO.............',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  mask: {
    palette: { O, b: '#BFE0FF', w: '#FFFFFF', s: '#78B9F2' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.OwObbbbbbbbOwO.',
      'Ow.OssssssssO.wO',
      'Ow.ObbbbbbbbO.wO',
      'Ow.OssssssssO.wO',
      '.OwObbbbbbbbOwO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },

  // --- RÁC NGUY HẠI ---
  battery: {
    palette: { O, m: '#CBD5E1', y: '#FFD25A', r: '#FF859B', k: '#3A4552' },
    rows: [
      '......OOOO......',
      '......OmmO......',
      '....OOOOOOOO....',
      '....OrrrrrrO....',
      '....OrrOOrrO....',
      '....OrrrrrrO....',
      '....OyyyyyyO....',
      '....OyykkkyO....',
      '....OykkyyyO....',
      '....OyyyyyyO....',
      '....OkkkkkkO....',
      '....OkkOOkkO....',
      '....OkkkkkkO....',
      '.....OOOOOO.....',
      '................',
      '................',
    ],
  },
  bulb: {
    palette: { O, w: '#FFF8E7', y: '#FFE9A8', m: '#94A3B8' },
    rows: [
      '.....OOOOOO.....',
      '...OOwwwwwwOO...',
      '..OwwyyyyyywwO..',
      '..OwywwyywwywO..',
      '..OwwwwwwwwwwO..',
      '...OwwwwwwwwO...',
      '....OyyyyyyO....',
      '....OOOOOOOO....',
      '.....OmmmmO.....',
      '.....OmmmmO.....',
      '......OOOO......',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  medicine: {
    palette: { O, r: '#FF859B', w: '#FFFFFF', b: '#78B9F2' },
    rows: [
      '................',
      '..OOOOOOOOOOOO..',
      '.OwwwwwwwwwwwwO.',
      '.OwwrrOwwObbwwO.',
      '.OwwrrOwwObbwwO.',
      '.OwwwwwwwwwwwwO.',
      '.OwwbbOwwOrrwwO.',
      '.OwwbbOwwOrrwwO.',
      '.OwwwwwwwwwwwwO.',
      '..OOOOOOOOOOOO..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  sprayCan: {
    palette: { O, w: '#FFFFFF', r: '#FF859B', y: '#FFD25A', m: '#94A3B8' },
    rows: [
      '......OOOO......',
      '......OwwO......',
      '.....OmmmmO.....',
      '....OrrrrrrO....',
      '....OrryyrrO....',
      '....OrryyrrO....',
      '....OrrrrrrO....',
      '....OrrOOrrO....',
      '....OrrrrrrO....',
      '....OrrrrrrO....',
      '....OmmmmmmO....',
      '.....OOOOOO.....',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  thermometer: {
    palette: { O, w: '#FFFFFF', s: '#CBD5E1', r: '#FF6B85' },
    rows: [
      '.........OOO....',
      '........OwwsO...',
      '.......OwwrO....',
      '......OwwrO.....',
      '.....OwwrO......',
      '....OwwrO.......',
      '...OwwrO........',
      '..OrrrO.........',
      '.OrrrrO.........',
      '.OrrrrO.........',
      '..OOOO..........',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  brokenPhone: {
    palette: { O, k: '#475569', s: '#94A3B8', b: '#BFE0FF', y: '#FFD25A' },
    rows: [
      '....OOOOOOOO....',
      '...OkkkkkkkkO...',
      '...OkbbbbbbkO...',
      '...OkbbbybbkO...',
      '...OkbbyybbkO...',
      '...OkbybbbbkO...',
      '...OkbbbbbbkO...',
      '...OksskksskO...',
      '...OkkkkkkkkO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  oilBottle: {
    palette: { O, b: '#475569', y: '#FFD25A', r: '#FF859B' },
    rows: [
      '.....OOOO.......',
      '.....OrrO.......',
      '....ObbbbOO.....',
      '...ObbbbbbbO....',
      '...ObbbbbbbbO...',
      '...ObbbyybbbO...',
      '...ObbbyybbbO...',
      '...ObbbbbbbbO...',
      '...ObbbbbbbbO...',
      '...ObbbbbbbbO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  nailPolish: {
    palette: { O, k: '#3A4552', p: '#FF859B', l: '#FFC9D3' },
    rows: [
      '......OOOO......',
      '......OkkO......',
      '......OkkO......',
      '......OkkO......',
      '....OOOOOOOO....',
      '...OppppppppO...',
      '...OplppppppO...',
      '...OplppppppO...',
      '...OppppppppO...',
      '...OppppppppO...',
      '....OOOOOOOO....',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
  },
};

export const PixelIcon: React.FC<{
  id: PixelIconId;
  size?: number;
  className?: string;
  label?: string;
}> = ({ id, size = 32, className = '', label }) => {
  const def = SPRITES[id] || SPRITES.sprout;
  const gridH = def.rows.length || 16;
  const gridW = def.rows[0]?.length || 16;
  const gridSize = Math.max(gridW, gridH);
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${gridSize} ${gridSize}`}
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 inline-block ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
    >
      {def.rows.map((row, y) =>
        Array.from(row).map((ch, x) => {
          const fill = def.palette[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
};

/**
 * =========================================================
 * LINH VẬT PIXEL: BÉ THÙNG XANH MẶT CƯỜI MÁ HỒNG
 * Có 4 biểu cảm: happy, cheer, surprised, sad + nháy mắt & nhấp nhô
 * =========================================================
 */
export const PixelMascot: React.FC<{
  mood?: MascotMood;
  size?: number;
  animate?: boolean;
  className?: string;
}> = ({ mood = 'happy', size = 76, animate = true, className = '' }) => {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setBlink(true);
      const t = setTimeout(() => setBlink(false), 160);
      return () => clearTimeout(t);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 ${animate ? 'animate-pixel-bob' : ''} ${className}`}
      role="img"
      aria-label="Linh vật Tiếng nói xanh"
    >
      {/* Tay cầm nắp hoặc giơ tay cổ vũ */}
      {mood === 'cheer' && (
        <>
          <rect x="2" y="10" width="2" height="3" fill="#5B6B7A" />
          <rect x="20" y="10" width="2" height="3" fill="#5B6B7A" />
          <rect x="1" y="9" width="2" height="2" fill="#CFEFB5" />
          <rect x="21" y="9" width="2" height="2" fill="#CFEFB5" />
        </>
      )}

      {/* Tay nắm nắp trên cùng */}
      <rect x="9" y="2" width="6" height="1" fill="#3A4552" />
      <rect x="9" y="3" width="1" height="2" fill="#3A4552" />
      <rect x="14" y="3" width="1" height="2" fill="#3A4552" />
      <rect x="10" y="3" width="4" height="1" fill="#BFEBD7" />

      {/* Nắp thùng rác */}
      <rect x="4" y="4" width="16" height="1" fill="#3A4552" />
      <rect x="3" y="5" width="18" height="2" fill="#9EE0BD" />
      <rect x="3" y="5" width="1" height="2" fill="#3A4552" />
      <rect x="20" y="5" width="1" height="2" fill="#3A4552" />
      <rect x="4" y="5" width="16" height="1" fill="#CFEFB5" />
      <rect x="4" y="7" width="16" height="1" fill="#3A4552" />

      {/* Thân thùng rác */}
      <rect x="5" y="8" width="14" height="13" fill="#BFEBD7" />
      <rect x="4" y="8" width="1" height="12" fill="#3A4552" />
      <rect x="19" y="8" width="1" height="12" fill="#3A4552" />
      <rect x="5" y="20" width="14" height="1" fill="#3A4552" />

      {/* Highlight pastel bên trái */}
      <rect x="6" y="8" width="2" height="11" fill="#E3F9EE" />
      {/* Bóng nhẹ bên phải */}
      <rect x="17" y="8" width="2" height="11" fill="#9CDAB9" />

      {/* Lá mầm nhỏ xinh bên hông */}
      <rect x="11" y="18" width="2" height="1" fill="#5EA96D" />

      {/* Đôi mắt */}
      {blink ? (
        <>
          <rect x="7" y="12" width="3" height="1" fill="#3A4552" />
          <rect x="14" y="12" width="3" height="1" fill="#3A4552" />
        </>
      ) : mood === 'sad' ? (
        <>
          <rect x="7" y="12" width="2" height="2" fill="#3A4552" />
          <rect x="15" y="12" width="2" height="2" fill="#3A4552" />
          <rect x="7" y="11" width="1" height="1" fill="#5B6B7A" />
          <rect x="16" y="11" width="1" height="1" fill="#5B6B7A" />
          {/* Giọt mồ hôi nhẹ */}
          <rect x="18" y="10" width="1" height="2" fill="#78B9F2" />
        </>
      ) : (
        <>
          <rect x="8" y="11" width="2" height="3" fill="#3A4552" />
          <rect x="14" y="11" width="2" height="3" fill="#3A4552" />
          <rect x="8" y="11" width="1" height="1" fill="#FFFFFF" />
          <rect x="14" y="11" width="1" height="1" fill="#FFFFFF" />
        </>
      )}

      {/* Má hồng */}
      <rect x="6" y="14" width="2" height="1" fill="#FF98AD" />
      <rect x="16" y="14" width="2" height="1" fill="#FF98AD" />

      {/* Miệng theo biểu cảm */}
      {mood === 'happy' && (
        <>
          <rect x="10" y="14" width="1" height="1" fill="#3A4552" />
          <rect x="13" y="14" width="1" height="1" fill="#3A4552" />
          <rect x="11" y="15" width="2" height="1" fill="#3A4552" />
        </>
      )}
      {mood === 'cheer' && (
        <>
          <rect x="10" y="14" width="4" height="1" fill="#3A4552" />
          <rect x="10" y="15" width="4" height="2" fill="#FF859B" />
          <rect x="11" y="16" width="2" height="1" fill="#3A4552" />
        </>
      )}
      {mood === 'surprised' && (
        <>
          <rect x="11" y="14" width="2" height="2" fill="#3A4552" />
          <rect x="11" y="14" width="1" height="1" fill="#FF859B" />
        </>
      )}
      {mood === 'sad' && (
        <>
          <rect x="11" y="15" width="2" height="1" fill="#3A4552" />
          <rect x="10" y="16" width="1" height="1" fill="#3A4552" />
          <rect x="13" y="16" width="1" height="1" fill="#3A4552" />
        </>
      )}

      {/* Chân pixel nhỏ */}
      <rect x="7" y="21" width="2" height="2" fill="#3A4552" />
      <rect x="15" y="21" width="2" height="2" fill="#3A4552" />
    </svg>
  );
};

export const PixelArrow: React.FC<{
  direction: 'left' | 'right' | 'up' | 'down' | 'replay';
  size?: number;
  className?: string;
}> = ({ direction, size = 16, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 8 8"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 inline-block ${className}`}
      aria-hidden="true"
    >
      {direction === 'right' && (
        <>
          <rect x="2" y="1" width="1" height="6" fill="currentColor" />
          <rect x="3" y="2" width="1" height="4" fill="currentColor" />
          <rect x="4" y="3" width="2" height="2" fill="currentColor" />
        </>
      )}
      {direction === 'left' && (
        <>
          <rect x="5" y="1" width="1" height="6" fill="currentColor" />
          <rect x="4" y="2" width="1" height="4" fill="currentColor" />
          <rect x="2" y="3" width="2" height="2" fill="currentColor" />
        </>
      )}
      {direction === 'down' && (
        <>
          <rect x="1" y="2" width="6" height="1" fill="currentColor" />
          <rect x="2" y="3" width="4" height="1" fill="currentColor" />
          <rect x="3" y="4" width="2" height="2" fill="currentColor" />
        </>
      )}
      {direction === 'up' && (
        <>
          <rect x="1" y="5" width="6" height="1" fill="currentColor" />
          <rect x="2" y="4" width="4" height="1" fill="currentColor" />
          <rect x="3" y="2" width="2" height="2" fill="currentColor" />
        </>
      )}
      {direction === 'replay' && (
        <>
          <rect x="2" y="1" width="4" height="1" fill="currentColor" />
          <rect x="1" y="2" width="1" height="3" fill="currentColor" />
          <rect x="6" y="2" width="1" height="4" fill="currentColor" />
          <rect x="2" y="6" width="4" height="1" fill="currentColor" />
          <rect x="0" y="3" width="3" height="1" fill="currentColor" />
          <rect x="1" y="4" width="1" height="1" fill="currentColor" />
        </>
      )}
    </svg>
  );
};

export const MascotSpeech: React.FC<{
  mood?: MascotMood;
  text: string;
  title?: string;
  compact?: boolean;
}> = ({ mood = 'happy', text, title = 'Bé Thùng Xanh nói:', compact = false }) => {
  return (
    <div className={`flex items-start gap-3 sm:gap-4 ${compact ? 'items-center' : ''}`}>
      <div className="shrink-0 bg-[#FFF8E7] pixel-box p-1.5 sm:p-2">
        <PixelMascot mood={mood} size={compact ? 54 : 68} />
      </div>
      <div className="flex-1 bg-[#FFF8E7] pixel-box px-4 py-3 relative">
        <p className="font-body text-sm sm:text-base font-extrabold text-[#2F6836] mb-1 leading-snug">
          {title}
        </p>
        <p className="font-body text-base font-semibold text-[#3A4552] leading-relaxed">{text}</p>
      </div>
    </div>
  );
};

/**
 * =========================================================
 * THÙNG RÁC PIXEL 4 MÀU PASTEL (MỞ NẮP KHI KÉO ĐỒ TỚI GẦN)
 * =========================================================
 */
export const BIN_COLORS: Record<
  WasteCategory,
  { bg: string; lid: string; dark: string; accent: string; label: string; shortLabel: string; icon: PixelIconId }
> = {
  organic: {
    bg: '#CFEFB5',
    lid: '#A6DF7E',
    dark: '#79B752',
    accent: '#2F6836',
    label: 'Rác hữu cơ',
    shortLabel: 'Hữu cơ',
    icon: 'sprout',
  },
  recyclable: {
    bg: '#BFE0FF',
    lid: '#8FC4FA',
    dark: '#5C98D8',
    accent: '#235181',
    label: 'Rác tái chế',
    shortLabel: 'Tái chế',
    icon: 'plasticBottle',
  },
  residual: {
    bg: '#FFE9A8',
    lid: '#F8D46B',
    dark: '#C99F38',
    accent: '#684C0E',
    label: 'Rác còn lại',
    shortLabel: 'Còn lại',
    icon: 'tissue',
  },
  hazardous: {
    bg: '#FFC9D3',
    lid: '#FFA2B4',
    dark: '#D46E84',
    accent: '#7A2135',
    label: 'Rác nguy hại',
    shortLabel: 'Nguy hại',
    icon: 'warning',
  },
};

export const PixelBinSprite: React.FC<{
  category: WasteCategory;
  isOpen?: boolean;
  size?: number;
  feedbackState?: 'default' | 'correct' | 'wrong';
}> = ({ category, isOpen = false, size = 72, feedbackState = 'default' }) => {
  const base = BIN_COLORS[category];
  const c =
    feedbackState === 'correct'
      ? { bg: '#86EFAC', lid: '#22C55E', dark: '#15803D', outline: '#14532D' }
      : feedbackState === 'wrong'
        ? { bg: '#FCA5A5', lid: '#EF4444', dark: '#B91C1C', outline: '#450A0A' }
        : { bg: base.bg, lid: base.lid, dark: base.dark, outline: '#3A4552' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className="pixelated shrink-0"
      aria-hidden="true"
    >
      {/* Nắp thùng: nâng lên và nghiêng nhẹ kiểu pixel khi isOpen = true */}
      <g transform={isOpen ? 'translate(0, -3)' : 'translate(0, 0)'}>
        <rect x="9" y="3" width="6" height="1" fill={c.outline} />
        <rect x="9" y="4" width="6" height="1" fill={c.lid} />
        <rect x="4" y="5" width="16" height="1" fill={c.outline} />
        <rect x="4" y="6" width="16" height="2" fill={c.lid} />
        <rect x="3" y="6" width="1" height="2" fill={c.outline} />
        <rect x="20" y="6" width="1" height="2" fill={c.outline} />
        <rect x="4" y="8" width="16" height="1" fill={c.outline} />
      </g>

      {/* Khoảng tối miệng thùng khi mở */}
      {isOpen && <rect x="6" y="7" width="12" height="2" fill={c.outline} />}

      {/* Thân thùng */}
      <rect x="5" y="9" width="14" height="12" fill={c.bg} />
      <rect x="4" y="9" width="1" height="12" fill={c.outline} />
      <rect x="19" y="9" width="1" height="12" fill={c.outline} />
      <rect x="5" y="21" width="14" height="1" fill={c.outline} />

      {/* Highlight & Shadow */}
      <rect x="6" y="9" width="2" height="11" fill="#FFF8E7" opacity="0.65" />
      <rect x="17" y="9" width="2" height="11" fill={c.dark} opacity="0.55" />

      {/* Bảng nhãn trước thân thùng */}
      <rect x="8" y="11" width="8" height="7" fill="#FFFFFF" />
      <rect x="8" y="11" width="8" height="1" fill={c.outline} />
      <rect x="8" y="17" width="8" height="1" fill={c.outline} />

      {feedbackState === 'correct' ? (
        <>
          {/* Dấu tick xanh pixel */}
          <rect x="9" y="14" width="1" height="1" fill="#15803D" />
          <rect x="10" y="15" width="1" height="1" fill="#15803D" />
          <rect x="11" y="14" width="1" height="1" fill="#15803D" />
          <rect x="12" y="13" width="1" height="1" fill="#15803D" />
          <rect x="13" y="12" width="1" height="1" fill="#15803D" />
        </>
      ) : feedbackState === 'wrong' ? (
        <>
          {/* Dấu X đỏ pixel */}
          <rect x="9" y="12" width="1" height="1" fill="#DC2626" />
          <rect x="13" y="12" width="1" height="1" fill="#DC2626" />
          <rect x="10" y="13" width="1" height="1" fill="#DC2626" />
          <rect x="12" y="13" width="1" height="1" fill="#DC2626" />
          <rect x="11" y="14" width="1" height="1" fill="#DC2626" />
          <rect x="10" y="15" width="1" height="1" fill="#DC2626" />
          <rect x="12" y="15" width="1" height="1" fill="#DC2626" />
          <rect x="9" y="16" width="1" height="1" fill="#DC2626" />
          <rect x="13" y="16" width="1" height="1" fill="#DC2626" />
        </>
      ) : (
        <>
          <rect x="10" y="13" width="4" height="3" fill={c.lid} />
          <rect x="11" y="14" width="2" height="1" fill={c.outline} />
        </>
      )}
    </svg>
  );
};

/**
 * =========================================================
 * CẢNH QUAN PIXEL BÌA TRƯỚC & BÌA SAU
 * =========================================================
 */
export const CoverPixelScene: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden pixel-box bg-gradient-to-b from-[#BFE0FF] via-[#E5F4FF] to-[#FFF8E7] p-4 sm:p-6">
      {/* Mây pixel trôi nhẹ */}
      <div className="flex justify-between items-start mb-2">
        <svg width="64" height="24" viewBox="0 0 16 6" shapeRendering="crispEdges" className="pixelated opacity-90">
          <rect x="4" y="1" width="6" height="1" fill="#FFFFFF" />
          <rect x="2" y="2" width="10" height="2" fill="#FFFFFF" />
          <rect x="1" y="3" width="13" height="2" fill="#FFF8E7" />
        </svg>
        <div className="animate-pixel-bob">
          <PixelIcon id="earth" size={52} label="Trái Đất pixel" />
        </div>
        <svg width="56" height="24" viewBox="0 0 14 6" shapeRendering="crispEdges" className="pixelated opacity-90">
          <rect x="3" y="1" width="5" height="1" fill="#FFFFFF" />
          <rect x="1" y="2" width="10" height="2" fill="#FFFFFF" />
          <rect x="0" y="3" width="12" height="2" fill="#FFF8E7" />
        </svg>
      </div>

      {/* Nhân vật + 4 thùng rác trên đồi cỏ */}
      <div className="relative z-10 flex flex-wrap items-end justify-center gap-3 sm:gap-5 pt-2 pb-4">
        <div className="flex flex-col items-center">
          <PixelMascot mood="cheer" size={74} />
        </div>
        <PixelBinSprite category="organic" isOpen size={56} />
        <PixelBinSprite category="recyclable" size={56} />
        <PixelBinSprite category="residual" size={56} />
        <PixelBinSprite category="hazardous" size={56} />
      </div>

      {/* Đồi cỏ pixel dưới chân */}
      <div className="absolute inset-x-0 bottom-0 h-5 bg-[#CFEFB5] border-t-[3px] border-[#5B6B7A]" />
      <div className="absolute left-3 bottom-4">
        <PixelIcon id="sprout" size={26} />
      </div>
      <div className="absolute right-4 bottom-4">
        <PixelIcon id="leaf" size={24} />
      </div>
    </div>
  );
};

export const BackCoverPixelScene: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden pixel-box bg-gradient-to-b from-[#FFC9D3] via-[#FFE9A8] to-[#FFF8E7] p-5 sm:p-7">
      <div className="flex items-center justify-between mb-3">
        <div className="animate-pixel-twinkle">
          <PixelIcon id="star" size={26} />
        </div>
        <div className="animate-pixel-twinkle" style={{ animationDelay: '0.6s' }}>
          <PixelIcon id="heart" size={28} />
        </div>
        <div className="animate-pixel-twinkle" style={{ animationDelay: '1.1s' }}>
          <PixelIcon id="star" size={26} />
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-center gap-5 sm:gap-8 pb-4">
        {/* Cây lớn pixel */}
        <svg width="72" height="84" viewBox="0 0 18 21" shapeRendering="crispEdges" className="pixelated shrink-0">
          <rect x="6" y="1" width="6" height="2" fill="#7FD18C" />
          <rect x="4" y="3" width="10" height="3" fill="#9EE09E" />
          <rect x="2" y="6" width="14" height="5" fill="#7FD18C" />
          <rect x="3" y="11" width="12" height="2" fill="#5AA867" />
          <rect x="7" y="13" width="4" height="7" fill="#A46A3C" />
          <rect x="6" y="19" width="6" height="1" fill="#3A4552" />
        </svg>

        <div className="flex flex-col items-center gap-2">
          <PixelIcon id="earth" size={58} />
        </div>

        <PixelMascot mood="happy" size={72} />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-5 bg-[#CFEFB5] border-t-[3px] border-[#5B6B7A]" />
    </div>
  );
};

/**
 * =========================================================
 * HỌA TIẾT NỀN PIXEL NHẸ NHÀNG (KHÔNG CHE CHỮ)
 * =========================================================
 */
export const BackgroundDecor: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Mây pixel góc trên */}
      <div className="absolute top-16 left-4 opacity-50 hidden md:block">
        <svg width="80" height="30" viewBox="0 0 16 6" shapeRendering="crispEdges" className="pixelated">
          <rect x="4" y="1" width="6" height="1" fill="#FFFFFF" />
          <rect x="2" y="2" width="10" height="2" fill="#FFFFFF" />
          <rect x="1" y="3" width="13" height="2" fill="#FFF8E7" />
        </svg>
      </div>
      <div className="absolute top-28 right-8 opacity-50 hidden md:block">
        <svg width="72" height="28" viewBox="0 0 16 6" shapeRendering="crispEdges" className="pixelated">
          <rect x="5" y="1" width="5" height="1" fill="#FFFFFF" />
          <rect x="2" y="2" width="11" height="2" fill="#FFFFFF" />
          <rect x="1" y="3" width="13" height="2" fill="#FFF8E7" />
        </svg>
      </div>

      {/* Ngôi sao & lá pixel nhấp nháy nhẹ ở 2 rìa */}
      <div className="absolute top-1/3 left-3 opacity-45 animate-pixel-twinkle hidden lg:block">
        <PixelIcon id="star" size={20} />
      </div>
      <div className="absolute top-1/2 right-4 opacity-45 animate-pixel-twinkle hidden lg:block" style={{ animationDelay: '1s' }}>
        <PixelIcon id="leaf" size={22} />
      </div>
      <div className="absolute bottom-20 left-6 opacity-45 animate-pixel-twinkle hidden lg:block" style={{ animationDelay: '0.5s' }}>
        <PixelIcon id="sprout" size={22} />
      </div>
    </div>
  );
};
