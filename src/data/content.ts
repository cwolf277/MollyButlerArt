/*
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES IN THIS ONE FILE.
 *
 *  To add a new piece of art:
 *    1. Put the image file in the /artwork folder (JPG or PNG, as big as you have).
 *    2. Copy one of the entries in `artwork` below and change the details.
 *       `file` must match the file name exactly.
 *  That's it. The site makes the small, fast versions for you.
 *
 *  Anything in quotes is safe to change. Keep the commas and brackets.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Molly Butler',
  initials: 'mcb',
  role: "Children's book illustrator",
  intro: "Children's book illustrator, open to picture book commissions.",
  description:
    "Molly Butler is a children's book illustrator drawing cosy, funny characters in ink and soft colour. Open to picture book commissions.",
  url: 'https://mollybutler.art',
  email: 'hello@mollybutler.art', // PLACEHOLDER: change to her real email
  instagram: { handle: '@moo_draws', url: 'https://www.instagram.com/moo_draws/' },
};

/*
 * Projects / stories. Each piece of art belongs to one of these,
 * and the portfolio is grouped in this order.
 * (These groupings are placeholders: rename or regroup freely.)
 */
export const projects = [
  {
    id: 'good-bear-guide',
    title: 'The Good Bear Guide',
    blurb: 'A bedtime story about a very good bear and an even sleepier cub.',
    storyLink: '/story', // shows a "Read the story" link; delete this line if there's no story page
  },
  { id: 'pig-about-town', title: 'Pig About Town', blurb: 'One pig, many errands, never a dull moment.' },
  { id: 'by-the-sea', title: 'By the Sea', blurb: 'Salty air, small boats and very curious sea creatures.' },
  { id: 'once-upon-a-castle', title: 'Once Upon a Castle', blurb: 'Princes, princesses and their unusual pets.' },
  { id: 'little-neighbourhood', title: 'Little Neighbourhood', blurb: 'Canal houses, cake shops and the walk home.' },
];

/*
 * The artwork. Order here = order on the page.
 *   file:     image file name in /artwork
 *   title:    short title shown on the card
 *   caption:  one sentence shown in the full-size view. Also used as the
 *             image description for screen readers, so describe what's in the picture.
 *   project:  the `id` of the project above it belongs to
 *   sketch:   (optional) a pencil-rough file for the sketch-to-final slider
 */
export const artwork = [
  {
    file: 'good-bear-story-time.jpg',
    title: 'Story Time',
    caption: 'Papa Bear reads The Good Bear Guide in his big red armchair while Little Bear drifts off to sleep.',
    project: 'good-bear-guide',
  },
  {
    file: 'good-bear-sunday-morning.jpg',
    title: 'Sunday Morning',
    caption: 'Little Bear and Mama Bear in their pyjamas, with cereal, a cup of tea and the Sunday paper.',
    project: 'good-bear-guide',
  },
  {
    file: 'pig-full-speed.jpg',
    title: 'Full Speed Ahead',
    caption: 'A pig in racing goggles zooms off in a lightning-bolt car, with a little dog riding in the sidecar.',
    project: 'pig-about-town',
    sketch: 'pig-full-speed-sketch.jpg',
  },
  {
    file: 'pig-snow-day.jpg',
    title: 'Snow Day Shopping',
    caption: 'A pig bundled up in earmuffs and a pink scarf carries the groceries home through the snow.',
    project: 'pig-about-town',
  },
  {
    file: 'sea-afternoon-sail.jpg',
    title: 'Afternoon Sail',
    caption: 'A girl and her dog share a picnic on a little yellow sailboat out on a deep blue sea.',
    project: 'by-the-sea',
  },
  {
    file: 'sea-cheeky-dolphin.jpg',
    title: 'The Cheeky Dolphin',
    caption: 'Children press up against the aquarium glass as a dolphin with a flower clip sips a drink through a straw.',
    project: 'by-the-sea',
  },
  {
    file: 'sea-otter-float.jpg',
    title: 'Otter Float',
    caption: 'A sea otter floats on its back in green water, paws folded on its tummy.',
    project: 'by-the-sea',
  },
  {
    file: 'castle-tea-party-princess.jpg',
    title: 'Tea Party Princess',
    caption: 'A bunny princess in a pink gown enjoys a sandwich inside a golden picture frame.',
    project: 'once-upon-a-castle',
  },
  {
    file: 'castle-princes-pet.jpg',
    title: "The Prince's Pet",
    caption: 'A young prince takes his pet crocodile for a walk on a leash beside the castle wall.',
    project: 'once-upon-a-castle',
  },
  {
    file: 'town-canal-house.jpg',
    title: 'Canal House',
    caption: 'A girl lowers a basket from the window of a tall Dutch canal house to a friend waiting below.',
    project: 'little-neighbourhood',
  },
  {
    file: 'town-cake-shop.jpg',
    title: 'The Cake Shop',
    caption: 'A baker in a paper crown shows off layered birthday cakes in a pink shop window with a striped awning.',
    project: 'little-neighbourhood',
  },
  {
    file: 'town-after-tennis.jpg',
    title: 'After Tennis',
    caption: 'A big sister with her tennis racket walks her little brother home, juice in hand.',
    project: 'little-neighbourhood',
  },
];

/*
 * Process: sketches and works in progress, shown in their own section.
 * Pieces above that have a `sketch` are shown here automatically too.
 */
export const process = [
  {
    file: 'sketch-busy-elves.jpg',
    title: "Santa's Workshop",
    caption: 'An ink drawing of elves hard at work in Santa’s workshop, before colour.',
  },
  {
    file: 'sketch-creatures-of-habit.jpg',
    title: 'Creatures of Habit',
    caption: 'A character sheet of fluffy little creatures knitting, sipping tea and dressing up.',
  },
];

/* The big framed piece at the top of the home page (a file from `artwork` above). */
export const heroArt = 'good-bear-story-time.jpg';
