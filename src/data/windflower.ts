import { asset } from '@/lib/asset';

export const boatLinks = {
  sailboatData: 'https://sailboatdata.com/sailboat/cartwright-40/',
  designer: 'https://sailboat.guide/jerry-cartwright',
};

/** Specs from sailboatdata.com (note: it lists first-built as 1975; Paul's boat is a 1972). */
export const specs: { label: string; value: string }[] = [
  { label: 'Designer', value: 'Jerry Cartwright' },
  { label: 'Rig', value: 'Cutter' },
  { label: 'Hull', value: 'Long keel' },
  { label: 'Length overall', value: '40 ft' },
  { label: 'Waterline', value: '30.7 ft' },
  { label: 'Beam', value: '11.3 ft' },
  { label: 'Draft', value: '5.8 ft' },
  { label: 'Displacement', value: '23,500 lb' },
  { label: 'Ballast', value: '10,500 lb lead' },
];

export const refit: string[] = [
  'New bimini',
  'New hatches',
  'Solar panels',
  'Davits',
  'Hydrovane windvane',
  'Radar moved up the mast',
];

export const ports: { when: string; name: string }[] = [
  { when: 'Oct 2019', name: 'Massachusetts' },
  { when: 'Fall 2019', name: 'Chesapeake Bay' },
  { when: 'Dec 2019', name: 'Beaufort, NC' },
  { when: 'Jan 2020', name: 'Eleuthera' },
  { when: 'Spring 2020', name: 'The Abacos' },
  { when: 'May 2020', name: 'St. Augustine' },
  { when: '2023', name: 'Newfoundland' },
  { when: 'Now', name: 'Panama' },
];

export interface LogPhoto {
  src: string;
  place: string;
  caption: string;
}

export interface Leg {
  id: string;
  tab: string;
  number: string;
  title: string;
  when: string;
  note: string;
  photos: LogPhoto[];
}

const img = (name: string) => asset(`/images/windflower/${name}`);

export const legs: Leg[] = [
  {
    id: 'leg-1',
    tab: 'Leg 1',
    number: 'Leg 01',
    title: 'Massachusetts to the Chesapeake',
    when: 'October – Fall 2019',
    note: 'Taking delivery, then the first trip south, with Little Flower strapped to the deck and a new bimini going on at Gloucester Point.',
    photos: [
      { src: img('bought.jpg'), place: 'Massachusetts · Oct 2019', caption: 'Windflower the day I bought her' },
      { src: img('chesapeake.jpg'), place: 'Chesapeake Bay · Fall 2019', caption: 'Heading south, Little Flower strapped to the deck' },
      { src: img('bimini.jpg'), place: 'Gloucester Point, VA', caption: 'The new bimini, from above' },
      { src: img('littleflower.jpg'), place: 'Gloucester Point, VA', caption: 'Little Flower, painted red, on the new davits' },
    ],
  },
  {
    id: 'leg-2',
    tab: 'Leg 2',
    number: 'Leg 02',
    title: 'Down the coast to Beaufort',
    when: 'December 2019',
    note: 'From Gloucester Point, Virginia, to Beaufort, North Carolina, to wait for a weather window to cross.',
    photos: [
      { src: img('beaufort.jpg'), place: 'Gloucester Point → Beaufort', caption: 'Under the red bimini, December 2019' },
      { src: img('sunset.jpg'), place: 'Beaufort, NC', caption: 'Sunset at the dock' },
    ],
  },
  {
    id: 'leg-3',
    tab: 'Leg 3',
    number: 'Leg 03',
    title: 'Offshore to Eleuthera',
    when: 'Dec 26, 2019 – Jan 1, 2020',
    note: 'Six days offshore from Beaufort to the Bahamas, arriving in time for the new year.',
    photos: [
      { src: img('passage1.jpg'), place: 'Offshore · Atlantic', caption: 'Making miles toward the Bahamas' },
      { src: img('passage2.jpg'), place: 'Offshore · Atlantic', caption: 'Spray on the foredeck' },
      { src: img('sky.jpg'), place: 'Offshore · Atlantic', caption: 'Evening sky on passage' },
    ],
  },
  {
    id: 'bahamas',
    tab: 'Bahamas',
    number: 'Leg 04',
    title: 'Cruising the Bahamas',
    when: 'January – April 2020',
    note: 'Eleuthera, Spanish Wells and the Abacos: anchoring at Fowl Cay and in the slough at Double Breasted Cay.',
    photos: [
      { src: img('meeks.jpg'), place: 'Meeks Patch, Eleuthera', caption: 'At anchor, January 2020' },
      { src: img('mast.jpg'), place: 'Spanish Wells', caption: 'Up the mast' },
      { src: img('dinghy.jpg'), place: 'The Bahamas', caption: 'Little Flower under sail' },
      { src: img('fowl-cay.jpg'), place: 'Fowl Cay, the Abacos', caption: 'Windflower in the shallows' },
      { src: img('hopetown.jpg'), place: 'Hopetown, the Abacos', caption: 'Anchored below the lighthouse' },
    ],
  },
  {
    id: 'refit',
    tab: 'Refit',
    number: 'Leg 05',
    title: 'Back to St. Augustine for a refit',
    when: 'May 2020',
    note: 'Hauled out at Oasis Boatyard for solar, new hatches, a Hydrovane windvane and the radar moved up the mast.',
    photos: [{ src: img('oasis.jpg'), place: 'Oasis Boatyard, St. Augustine', caption: 'On the hard, May 2020' }],
  },
];
