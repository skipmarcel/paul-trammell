/**
 * Fish and Coral of the Bahamas: Paul's underwater photos, carried over from the old Wix page.
 * Each photo has two files in public/images/fish-coral/: `<file>.jpg` (up to 1600px, opened in the viewer)
 * and `<file>-sm.jpg` (800px, used in the grid).
 */
export interface ReefPhoto {
  file: string;
  /** Common name(s), as Paul captioned them. */
  name: string;
  scientific?: string;
  place?: string;
  note?: string;
}

export interface ReefGroup {
  id: string;
  eyebrow: string;
  title: string;
  photos: ReefPhoto[];
}

export const fishCoralIntro = {
  eyebrow: 'Photos by Paul Trammell',
  title: 'Bahamas Fish & Coral',
  lead: 'Reef life photographed while snorkeling and diving from Windflower, from the Abacos and Exumas down to the Ragged Islands and Great Inagua.',
  heroFile: 'hogfish-2',
  heroAlt: 'Sunlight on the surface seen from below, with a hogfish and other fish over the reef',
};

export const reefGroups: ReefGroup[] = [
  {
    id: 'fish',
    eyebrow: '01 · Fish',
    title: 'Fish, sharks and rays',
    photos: [
      { file: 'great-hammerhead', name: 'Great hammerhead', scientific: 'Sphyrna mokarran' },
      { file: 'spotted-eagle-ray', name: 'Spotted eagle ray', scientific: 'Aetobatus narinari', place: 'Angel Cays, Abacos' },
      { file: 'tiger-grouper', name: 'Tiger grouper', scientific: 'Mycteroperca tigris', note: 'Known to cause ciguatera poisoning.' },
      { file: 'green-moray', name: 'Green moray eel', scientific: 'Gymnothorax funebris' },
      { file: 'queen-angelfish', name: 'Queen angelfish, adult', scientific: 'Holacanthus ciliaris' },
      { file: 'queen-angelfish-2', name: 'Queen angelfish, adult', scientific: 'Holacanthus ciliaris' },
      { file: 'nassau-grouper', name: 'Nassau grouper', scientific: 'Epinephelus striatus', place: 'Cat Island' },
      { file: 'nassau-grouper-2', name: 'Nassau grouper', scientific: 'Epinephelus striatus', place: 'Cat Island' },
      { file: 'red-hind-cleaner', name: 'Red hind with a cleaner fish on its mouth', scientific: 'Epinephelus guttatus' },
      { file: 'red-hind', name: 'Red hind', scientific: 'Epinephelus guttatus' },
      { file: 'black-durgon', name: 'Black durgon', scientific: 'Melichthys niger' },
      { file: 'foureye-butterflyfish', name: 'Foureye butterflyfish', scientific: 'Chaetodon capistratus' },
      { file: 'spotfin-butterflyfish', name: 'Spotfin butterflyfish and sergeant major', scientific: 'Chaetodon ocellatus, Abudefduf saxatilis' },
      { file: 'rock-beauty', name: 'Rock beauty', scientific: 'Holacanthus tricolor' },
      { file: 'spotted-moray', name: 'Spotted moray eel', scientific: 'Gymnothorax moringa', place: 'Hog Cay, Ragged Islands' },
      { file: 'spotted-trunkfish', name: 'Spotted trunkfish', scientific: 'Lactophrys bicaudalis', place: 'Great Guana Cay, Exumas' },
      { file: 'blue-chromis', name: 'Blue chromis', scientific: 'Chromis cyanea' },
      { file: 'blue-angelfish', name: 'Blue angelfish, juvenile', scientific: 'Holacanthus bermudensis' },
      { file: 'glasseye-snapper', name: 'Glasseye snapper', scientific: 'Priacanthus cruentatus', note: 'Not really a snapper.' },
      { file: 'yellow-jack', name: 'Yellow jack', scientific: 'Caranx bartholomaei' },
      { file: 'octopus', name: 'Caribbean reef octopus', scientific: 'Octopus briareus', place: 'Eleuthera' },
      { file: 'octopus-4', name: 'Caribbean reef octopus', scientific: 'Octopus briareus', place: 'Eleuthera' },
      { file: 'octopus-2', name: 'Caribbean reef octopus', scientific: 'Octopus briareus', place: 'Eleuthera' },
      { file: 'octopus-3', name: 'Caribbean reef octopus', scientific: 'Octopus briareus', place: 'Eleuthera' },
      { file: 'schoolmaster', name: 'Schoolmaster snapper', scientific: 'Lutjanus apodus', note: 'Known to cause ciguatera poisoning.' },
      { file: 'spanish-hogfish-schoolmaster', name: 'Spanish hogfish and schoolmaster snapper', scientific: 'Bodianus rufus, Lutjanus apodus', place: 'Great Inagua' },
      { file: 'striped-parrotfish', name: 'Striped parrotfish', scientific: 'Scarus croicensis', place: 'Great Inagua', note: 'Either a female or a juvenile.' },
      { file: 'stoplight-parrotfish', name: 'Stoplight parrotfish', scientific: 'Sparisoma viride', place: 'Ragged Islands' },
      { file: 'hogfish', name: 'Hogfish', scientific: 'Lachnolaimus maximus' },
      { file: 'hogfish-2', name: 'Hogfish over the reef', scientific: 'Lachnolaimus maximus' },
      { file: 'spanish-hogfish-juvenile', name: 'Spanish hogfish, juvenile', scientific: 'Bodianus rufus' },
      { file: 'spanish-hogfish', name: 'Spanish hogfish', scientific: 'Bodianus rufus' },
      { file: 'spanish-hogfish-wrasse', name: 'Spanish hogfish, black durgon and male bluehead wrasse', scientific: 'Bodianus rufus, Melichthys niger, Thalassoma bifasciatum', place: 'Great Inagua' },
      { file: 'lemon-shark', name: 'Lemon shark', scientific: 'Negaprion brevirostris', place: 'Conception Island' },
      { file: 'lemon-shark-2', name: 'Lemon shark', scientific: 'Negaprion brevirostris', place: 'Conception Island' },
      { file: 'lemon-shark-3', name: 'Lemon shark', scientific: 'Negaprion brevirostris', place: 'Conception Island' },
      { file: 'lemon-shark-4', name: 'Lemon shark', scientific: 'Negaprion brevirostris', place: 'Conception Island' },
      { file: 'trumpetfish', name: 'Trumpetfish', scientific: 'Aulostomus maculatus' },
      { file: 'stingray', name: 'Stingray, unknown species, very large', place: 'Black Point Settlement, Exumas' },
      { file: 'longfin-damselfish', name: 'Longfin damselfish, with a great barracuda in the upper right', scientific: 'Pomacentrus diencaeus, Sphyraena barracuda', place: 'Conception Island' },
      { file: 'queen-parrotfish', name: 'Queen parrotfish, female', scientific: 'Scarus vetula' },
      { file: 'royal-gramma', name: 'Royal gramma (left) and juvenile Spanish hogfish (right)', scientific: 'Gramma loreto, Bodianus rufus' },
      { file: 'cocoa-damselfish', name: 'Cocoa damselfish, juvenile', scientific: 'Pomacentrus variabilis', place: 'Cat Island' },
      { file: 'blue-tang', name: 'Blue tang', scientific: 'Acanthurus coeruleus', place: 'Cat Island' },
      { file: 'bluestriped-grunt', name: 'Bluestriped grunt', scientific: 'Haemulon sciurus' },
    ],
  },
  {
    id: 'coral',
    eyebrow: '02 · Coral',
    title: 'Coral and the reef',
    photos: [
      { file: 'lobed-star-coral', name: 'Lobed star coral with Christmas tree worms', place: 'Gaulin Cay South, Exumas' },
      { file: 'coral-garden', name: 'Finger coral, mountainous star coral and mustard hill coral (left to right)', place: 'Gaulin Cay South, Exumas' },
      { file: 'finger-coral', name: 'Finger coral in front, blue chromis above, lobed star coral behind, French grunt on the right', scientific: 'Porites sp.' },
      { file: 'pillar-coral', name: 'Pillar coral', scientific: 'Dendrogyra cylindrus', place: 'Conception Island' },
      { file: 'grooved-brain-coral', name: 'Grooved brain coral', scientific: 'Diploria labyrinthiformis', place: 'Big Galliot Cay, Exumas' },
      { file: 'brain-coral', name: 'Brain coral' },
      { file: 'brain-coral-cable', name: 'Brain coral with fan worms and an ocean surgeon on the right', place: 'Clarence Town, Long Island', note: 'This coral is growing on an old cable.' },
      { file: 'brain-corals', name: 'Grooved brain coral (left) and symmetrical brain coral (right)' },
      { file: 'spiny-lobster', name: 'Spiny lobster under lobed star coral' },
      { file: 'mountainous-star-coral', name: 'Mountainous star coral' },
      { file: 'elkhorn-coral', name: 'Elkhorn coral', scientific: 'Acropora palmata' },
      { file: 'stromatolites', name: 'Stromatolites', place: 'Warderick Wells, Exumas' },
    ],
  },
];
