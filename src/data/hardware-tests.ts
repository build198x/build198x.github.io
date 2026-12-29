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
  /** Something only a person can check, once it has finished. */
  check?: string;
  results: Result[];
}

export interface Machine {
  name: string;
  /** The Build198x release its files are attached to. */
  madeWith: string;
  tests: Test[];
}

const downloads = 'https://github.com/build198x/build198x/releases/download';

/** Every test in one file. */
export const pack = `${downloads}/build198x-v0.15.1/build198x-hardware-test-pack.zip`;

/** Where one test is, by the Build198x version that made it. */
export const link = (machine: Machine, file: string) =>
  `${downloads}/build198x-v${machine.madeWith}/${file}`;

export const machines: Machine[] = [
  {
    name: 'ZX Spectrum',
    madeWith: '0.12.2',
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
    madeWith: '0.12.2',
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
    name: 'MSX',
    madeWith: '0.14.0',
    tests: [
      {
        file: 'msx.dsk',
        name: 'Disk',
        needs: 'An MSX or MSX2 with 32K or more and a 3.5-inch drive',
        start: 'Put the disk in and switch on',
        takes: '20 seconds',
        picture: 'Black, then 14 colour bars',
        results: [],
      },
      {
        file: 'msx.wav',
        name: 'Tape, as sound',
        needs: 'An MSX or MSX2, and a cassette or anything that can play sound into it',
        start: 'In BASIC, type RUN"CAS:" and then play the sound',
        takes: '3 minutes',
        picture: 'Black, then 14 colour bars',
        results: [],
      },
      {
        file: 'msx.cas',
        name: 'Tape image',
        needs: 'An MSX or MSX2, and a tape player that takes .cas files',
        start: 'In BASIC, type RUN"CAS:" and then press PLAY',
        takes: '3 minutes',
        picture: 'Black, then 14 colour bars',
        results: [],
      },
      {
        file: 'msx-16k.rom',
        name: '16K cartridge',
        needs: 'A cartridge that takes .rom files',
        start: 'Switch on',
        takes: 'A few seconds',
        picture: 'Nothing. It starts straight away',
        results: [],
      },
      {
        file: 'msx-32k.rom',
        name: '32K cartridge',
        needs: 'A cartridge that takes .rom files',
        start: 'Switch on',
        takes: 'A few seconds',
        picture: 'Nothing. It starts straight away',
        results: [],
      },
    ],
  },
  {
    name: 'Master System',
    madeWith: '0.14.1',
    tests: [
      {
        file: 'sms-32k.sms',
        name: '32K cartridge',
        needs: 'A cartridge that takes .sms files',
        start: 'Switch on',
        takes: '10 seconds',
        picture: 'The console’s own SEGA screen, if it has one',
        check: 'Two rows of colours, and a yellow ball half behind a white block',
        results: [],
      },
      {
        file: 'sms-128k.sms',
        name: '128K cartridge',
        needs: 'A cartridge that takes .sms files and switches banks',
        start: 'Switch on',
        takes: '10 seconds',
        picture: 'The console’s own SEGA screen, if it has one',
        check: 'Two rows of colours, and a yellow ball half behind a white block',
        results: [],
      },
    ],
  },
  {
    name: 'Mega Drive',
    madeWith: '0.15.1',
    tests: [
      {
        file: 'mega-drive.bin',
        name: '512K cartridge',
        needs: 'A Mega Drive or Genesis, and a cartridge that takes .bin files',
        start: 'Switch on',
        takes: '15 seconds',
        picture: 'The console’s own licence message, if it has one',
        check: 'A two-second beep near the end, as Z80 OK appears',
        results: [],
      },
    ],
  },
  {
    name: 'NES',
    madeWith: '0.14.2',
    tests: [
      {
        file: 'nes.nes',
        name: '32K cartridge',
        needs: 'A cartridge that takes .nes files',
        start: 'Switch on',
        takes: '5 seconds',
        picture: 'Nothing',
        check: 'Twelve colour bars, and a yellow ball half behind a white block',
        results: [],
      },
    ],
  },
  {
    name: 'Atari ST',
    madeWith: '0.14.2',
    tests: [
      {
        file: 'st-360k.st',
        name: 'One-sided disk',
        needs: 'Any ST drive',
        start: 'Put the disk in and switch on',
        takes: '30 seconds',
        picture: '16 colour bars. A monochrome monitor stays blank until the result',
        results: [],
      },
      {
        file: 'st-720k.st',
        name: 'Two-sided disk',
        needs: 'A double-sided drive',
        start: 'Put the disk in and switch on',
        takes: '30 seconds',
        picture: '16 colour bars. A monochrome monitor stays blank until the result',
        results: [],
      },
    ],
  },
  {
    name: 'Amiga',
    madeWith: '0.15.0',
    tests: [
      {
        file: 'amiga.adf',
        name: 'Disk',
        needs: 'Any Amiga with 512K or more',
        start: 'Put the disk in and switch on',
        takes: '40 seconds',
        picture: '16 colour bars. The first is black',
        results: [],
      },
      {
        file: 'amiga-ffs.adf',
        name: 'Fast File System disk',
        needs: 'An Amiga with Kickstart 2.0 or later',
        start: 'Put the disk in and switch on',
        takes: '30 seconds',
        picture: '16 colour bars. The first is black',
        results: [],
      },
    ],
  },
  {
    name: 'Commodore 64',
    madeWith: '0.12.2',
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
    name: 'VIC-20',
    madeWith: '0.13.0',
    tests: [
      {
        file: 'vic20.d64',
        name: 'Disk',
        needs: 'A VIC-20 with no added memory, and a 1540 or 1541 drive',
        start: 'LOAD"*",8 and then RUN',
        takes: '20 seconds',
        picture: 'The usual loading messages',
        results: [],
      },
      {
        file: 'vic20.tap',
        name: 'Tape',
        needs: 'A VIC-20 with no added memory, and a cassette deck or a tape player that takes .tap files',
        start: 'SHIFT and RUN/STOP, then PLAY',
        takes: '90 seconds',
        picture: 'The usual loading messages',
        results: [],
      },
      {
        file: 'vic20-8k.a0',
        name: '8K cartridge',
        needs: 'A cartridge that takes an 8K ROM image for address $A000',
        start: 'Switch on',
        takes: 'A few seconds',
        picture: 'Nothing. It starts straight away',
        results: [],
      },
    ],
  },
  {
    name: 'BBC Micro',
    madeWith: '0.12.2',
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
