/**
 * The hardware test pack, and what has happened to each file on a real machine.
 *
 * To record a report, add it to that test's `results`: the exact model, how the
 * file was loaded, whether it passed, and the issue it came from.
 */
export interface Result {
  passed: boolean;
  model: string;
  loadedFrom: string;
  issue: string;
}

export interface Test {
  file: string;
  name: string;
  needs: string;
  start: string;
  takes: string;
  picture: string;
  results: Result[];
}

export interface Machine {
  name: string;
  tests: Test[];
}

export const release =
  'https://github.com/build198x/build198x/releases/download/build198x-v0.12.2';

export const machines: Machine[] = [
  {
    name: 'ZX Spectrum',
    tests: [
      {
        file: 'spectrum-plus3-all-banks.dsk',
        name: '+3 disk, every memory bank',
        needs: 'A +3',
        start: 'Choose Loader',
        takes: '90 seconds',
        picture: '8 colour bars',
        results: [],
      },
      {
        file: 'spectrum-plus3.dsk',
        name: '+3 disk',
        needs: 'A +3',
        start: 'Choose Loader',
        takes: '30 seconds',
        picture: '8 colour bars',
        results: [],
      },
      {
        file: 'spectrum-128k.tap',
        name: '128K tape',
        needs: 'A 128K, +2, +2A or +3',
        start: 'Choose Tape Loader, or Loader on a +2A or +3',
        takes: '3 minutes',
        picture: '8 colour bars',
        results: [],
      },
      {
        file: 'spectrum-48k.tap',
        name: '48K tape',
        needs: 'Any Spectrum with 48K or more',
        start: 'LOAD ""',
        takes: '2 minutes',
        picture: '8 colour bars',
        results: [],
      },
    ],
  },
  {
    name: 'Amstrad CPC',
    tests: [
      {
        file: 'cpc.dsk',
        name: 'Disc',
        needs: 'A 664, a 6128, or a 464 with a disc drive',
        start: 'RUN"DISC',
        takes: '15 seconds',
        picture: 'Black, red, green and white bars',
        results: [],
      },
      {
        file: 'cpc.cdt',
        name: 'Tape',
        needs: 'A 464, or a 664 or 6128 with a cassette deck',
        start: 'RUN", then PLAY and any key. On a 664 or 6128, type |TAPE first',
        takes: '5 minutes',
        picture: 'Black, red, green and white bars',
        results: [],
      },
    ],
  },
  {
    name: 'Commodore 64',
    tests: [
      {
        file: 'c64.d64',
        name: 'Disk',
        needs: 'A 1541 drive',
        start: 'LOAD"*",8 and then RUN',
        takes: '90 seconds',
        picture: '16 colour bars',
        results: [],
      },
      {
        file: 'c64.tap',
        name: 'Tape',
        needs: 'A cassette deck, or a tape player that takes .tap files',
        start: 'SHIFT and RUN/STOP, then PLAY',
        takes: '2 minutes',
        picture: 'A blank screen',
        results: [],
      },
      {
        file: 'c64-8k.crt',
        name: '8K cartridge',
        needs: 'A cartridge that takes .crt files',
        start: 'Switch on',
        takes: 'A few seconds',
        picture: 'Nothing. It starts straight away',
        results: [],
      },
      {
        file: 'c64-16k.crt',
        name: '16K cartridge',
        needs: 'A cartridge that takes .crt files',
        start: 'Switch on',
        takes: 'A few seconds',
        picture: 'Nothing. It starts straight away',
        results: [],
      },
    ],
  },
  {
    name: 'BBC Micro',
    tests: [
      {
        file: 'bbc.ssd',
        name: 'Disc',
        needs: 'A Model B or B+ with Acorn’s DFS',
        start: 'Hold SHIFT, press BREAK, then let go of SHIFT',
        takes: '10 seconds',
        picture: 'Black, red, yellow and white bars',
        results: [],
      },
      {
        file: 'bbc.uef',
        name: 'Tape',
        needs: 'A Model B',
        start: 'CHAIN "". If it has a disc system, type *TAPE first',
        takes: '2 minutes',
        picture: 'Coloured rows',
        results: [],
      },
    ],
  },
];
