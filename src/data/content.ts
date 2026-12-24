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
  email: 'mollycbutler@gmail.com',
  instagram: { handle: '@moo_draws', url: 'https://www.instagram.com/moo_draws/' },
};

/*
 * ABOUT PAGE (/about)
 *   photo:    a photo of Molly in /artwork (e.g. 'molly.jpg'). Leave as '' to show her bunny instead.
 *   bio:      a few short paragraphs. Each item in quotes is one paragraph.
 *   loves:    things she loves to draw
 *   openTo:   what she's open to (shown as a little list)
 */
export const about = {
  photo: 'molly.png',
  bio: [
    "Hi, I'm Molly! I'm an illustrator based in Vancouver, and I love drawing whimsical things: bears in pyjamas, pigs in race cars and the occasional teacup full of fairies.",
    "I studied English literature and I'm always reading. Drawing started as a hobby that I taught myself, and it has grown from there.",
    "I work in ink, watercolour, coloured pencil and digital paint, and I'd love to help bring a story to life.",
  ],
  loves: ['Animals in clothes', 'Cosy interiors', 'Snowy days', 'Cake shops and Dutch snacks', 'Little houses with big stories'],
  openTo: ['Picture book commissions', 'Representation by an agent'],
};

/*
 * CONTACT FORM (/contact)
 *   formspreeId:  the form ID from formspree.io (the part after /f/ in the form's address, e.g. 'xyzabcd').
 *                 While it's '', sending the form opens the visitor's email app instead, addressed to `site.email`.
 */
export const contact = {
  formspreeId: '',
};

/*
 * Projects / stories. Each one is a stop on the walk on the home page,
 * and a group on the "All work" page. They appear in this order.
 * (These groupings are placeholders: rename or regroup freely.)
 *
 *   sign:     what the wooden signpost on the walk says
 *   blurb:    one line shown next to the signpost
 *   beside:   little drawings standing beside the path at this stop (optional)
 *   after:    characters standing in the gap after this stop (optional)
 *             Each one has a `file` in /artwork/friends and what they `say` when tapped.
 *   onWalk:   set to false to show a group only on the "All work" page, not on the walk
 */
export const projects = [
  {
    id: 'bears',
    title: "The Bears' House",
    sign: "The Bears' House",
    blurb: "Bears in pyjamas, a bunny's bed in an old TV and a story by torchlight.",
    beside: [{ file: 'friends/cookies.png', say: 'Nom nom nom.' }],
    after: [
      { file: 'friends/giraffe.png', say: 'Mind your head!' },
      { file: 'friends/pine-tree.png', say: 'Rustle rustle…' },
    ],
  },
  {
    id: 'animals',
    title: 'The Meadow',
    sign: 'The Meadow',
    blurb: 'Pigs on errands, a monkey with a banana and a sheep on a cloud.',
    beside: [{ file: 'friends/dog.png', say: 'Woof! The pig went that way!' }],
    after: [
      { file: 'friends/moose.png', say: "The water's lovely!" },
      { file: 'friends/little-tree.png', say: "I'm not sad, just sleepy." },
    ],
  },
  {
    id: 'by-the-sea',
    title: 'Down to the Sea',
    sign: 'Down to the Sea',
    blurb: 'Salty air, small boats and very curious sea creatures.',
    beside: [{ file: 'friends/sundae.png', say: 'Quick, before I melt!' }],
    after: [
      { file: 'friends/goat.png', say: 'Nice day for a walk!' },
      { file: 'friends/pine-tree.png', say: 'Rustle rustle…' },
    ],
  },
  {
    id: 'fairy-tales',
    title: 'Once Upon a Time',
    sign: 'Once Upon a Time',
    blurb: 'Princesses, fairies and little houses with big stories.',
    beside: [{ file: 'friends/pine-tree.png', say: 'Rustle rustle…' }],
    after: [
      { file: 'friends/snowman.png', say: "Brrr! Winter's this way." },
      { file: 'friends/pine-tree.png', say: 'Rustle rustle…' },
    ],
  },
  {
    id: 'around-town',
    title: 'The Village',
    sign: 'The Village',
    blurb: 'Canal houses, a windmill, snowy days and the walk home after tennis.',
    beside: [{ file: 'friends/frog.png', say: 'Fancy a skate?' }],
    after: [
      { file: 'friends/pine-tree.png', say: 'Rustle rustle…' },
      { file: 'friends/little-tree.png', say: "I'm not sad, just sleepy." },
    ],
  },
  {
    id: 'food',
    title: 'The Kitchen',
    sign: 'The Kitchen',
    blurb: 'Cake shops, Dutch snacks and a pig who can cook.',
    beside: [{ file: 'friends/elephant-baker.png', say: 'Fresh buns, still warm!' }],
  },
  {
    id: 'other',
    title: 'Other Work',
    sign: 'Other Work',
    blurb: 'Comics, recipes and studies from life.',
    onWalk: false,
  },
];

/*
 * The walk on the home page.
 *   guide:   the character who walks the path with you, and what they say
 *   ending:  the signpost and trees at the end of the path, with its heading and line
 */
export const walk = {
  guide: {
    file: 'friends/bunny.png',
    name: 'Moodle the bunny',
    hello: 'Hi! Follow me!',
    tap: "Hi, I'm Moodle! This way!",
    end: "That's all for now!",
  },
  ending: {
    sign: 'Say hello', // the signpost at the end of the path, which links to the contact page
    trees: ['friends/pine-tree.png', 'friends/little-tree.png', 'friends/pine-tree.png'],
    title: "That's the end of the path… for now.",
    text: 'Want to make something together?',
  },
};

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
    caption: 'Papa Bear reads a bedtime book in his big red armchair while Little Bear drifts off to sleep.',
    project: 'bears',
  },
  {
    file: 'good-bear-sunday-morning.jpg',
    title: 'Sunday Morning',
    caption: 'Little Bear and Mama Bear in their pyjamas, with cereal, a cup of tea and the Sunday paper.',
    project: 'bears',
  },
  {
    file: 'good-bear-ski-day.jpg',
    title: 'Ski Day',
    caption: 'Two bears in bobble hats and goggles whizz down a snowy mountain on their skis.',
    project: 'bears',
  },
  {
    file: 'pig-full-speed.jpg',
    title: 'Full Speed Ahead',
    caption: 'A pig in racing goggles drives a propeller car with lightning bolts, with a duck in a helmet riding in the sidecar.',
    project: 'animals',
    sketch: 'pig-full-speed-sketch.jpg',
  },
  {
    file: 'pig-snow-day.jpg',
    title: 'Snow Day Shopping',
    caption: 'A pig bundled up in earmuffs and a pink scarf carries the groceries home through the snow.',
    project: 'animals',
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
    file: 'sea-beach-day.jpg',
    title: 'Beach Day',
    caption: 'A happy frog in flowery swim shorts lounges on a beach towel under a spotty umbrella.',
    project: 'by-the-sea',
  },
  {
    file: 'castle-tea-party-princess.jpg',
    title: 'Tea Party Princess',
    caption: 'A bunny princess in a pink gown enjoys a sandwich inside a golden picture frame.',
    project: 'fairy-tales',
  },
  {
    file: 'castle-princes-pet.jpg',
    title: "The Prince's Pet",
    caption: 'A young prince takes his pet crocodile, wearing its own little crown, for a walk on a leash inside the castle.',
    project: 'fairy-tales',
  },
  {
    file: 'once-teacup-fairies.jpg',
    title: 'Teacup Fairies',
    caption: 'Three fairies stir up a giant cup of tea, tipping in sugar and a big green leaf.',
    project: 'fairy-tales',
  },
  {
    file: 'once-mushroom-cottage.jpg',
    title: 'Mushroom Cottage',
    caption: 'A girl reads on the roof of a mushroom-topped cottage while her friend does the washing in the river below.',
    project: 'fairy-tales',
  },
  {
    file: 'town-canal-house.jpg',
    title: 'Canal House',
    caption: "A girl pours hot chocolate from the window of a tall Dutch canal house into her friend's mug on the street below.",
    project: 'around-town',
  },
  {
    file: 'town-cake-shop.jpg',
    title: 'The Cake Shop',
    caption: 'A baker in a paper crown shows off layered birthday cakes in a pink shop window with a striped awning.',
    project: 'food',
  },
  {
    file: 'town-snowy-village.jpg',
    title: 'Snowy Village',
    caption: 'Bunnies skate, sled and go ice fishing on a snowy winter day in their little village.',
    project: 'around-town',
  },
  {
    file: 'town-dutch-snack-season.jpg',
    title: 'Dutch Snack Season',
    caption: 'Santa sits down to friets, a warm chocomel and a Bossche bol.',
    project: 'food',
  },
  {
    file: 'food-mummys-famous-guac.jpg',
    title: "Mummy's Famous Guac",
    caption: 'A hand-lettered watercolour recipe for guacamole: chop the onion and tomatoes, mash the avocado, add lemon juice and salt, and enjoy with your favourite chips.',
    project: 'other',
  },
  {
    file: 'town-after-tennis.jpg',
    title: 'After Tennis',
    caption: 'A big sister with her tennis racket walks her little brother home, juice in hand.',
    project: 'around-town',
  },
  {
    file: 'cosy-bunny-tv-bed.jpg',
    title: 'Bunny Bedroom',
    caption: 'A bunny reads in a cosy patchwork bed built inside an old wooden TV, while a mouse reads on the rug below.',
    project: 'bears',
  },
  {
    file: 'cosy-tent-torchlight.jpg',
    title: 'Torchlight Stories',
    caption: 'Two furry friends read a book by torchlight in a flowery tent under the stars.',
    project: 'bears',
  },
  {
    file: 'animals-sheep-ice-cream.jpg',
    title: 'Cloud Nine',
    caption: 'A woolly sheep sits on a cloud holding a blue ice cream cone.',
    project: 'animals',
  },
  {
    file: 'animals-monkey-banana.jpg',
    title: 'Banana!',
    caption: 'A monkey in a sun hat and green overalls proudly holds up a banana, painted in soft brushy colour.',
    project: 'animals',
  },
  {
    file: 'animals-stork-berkley.jpg',
    title: 'Special Delivery',
    caption: "A stork carries a baby in a bundle: a watercolour birth card with the baby's name, Berkley, underneath.",
    project: 'animals',
  },
  {
    file: 'animals-holidays-well-spent.jpg',
    title: 'Holidays Well Spent',
    caption: 'A pen-and-ink drawing of a dog fast asleep on its bed after the holidays, beside an empty plate.',
    project: 'animals',
  },
  {
    file: 'sea-seal-card-game.jpg',
    title: 'Card Game',
    caption: 'A seal and a crab play cards on a mossy rock out at sea.',
    project: 'by-the-sea',
  },
  {
    file: 'sea-two-salmon.jpg',
    title: 'Two Salmon',
    caption: 'A silver salmon and a red sockeye salmon with a green head, in watercolour and coloured pencil.',
    project: 'other',
  },
  {
    file: 'fairy-vampire-dinner.jpg',
    title: 'Dinner Is Served',
    caption: 'Two vampire bunnies sit down to a spooky candlelit dinner of eyeballs.',
    project: 'fairy-tales',
  },
  {
    file: 'town-windmill.jpg',
    title: 'By the Windmill',
    caption: 'A girl in traditional Dutch dress and red clogs stands on a green hill in front of a thatched windmill.',
    project: 'around-town',
  },
  {
    file: 'town-duck-hunting-comic.jpg',
    title: 'Duck Hunting',
    caption: "A two-panel comic: a dad takes his son duck hunting, and neither of them has noticed the ducks all around them.",
    project: 'other',
  },
  {
    file: 'food-dutch-flying-pig.jpg',
    title: 'The Dutch Flying Pig',
    caption: 'A pig chef proudly presents a Dutch baby pancake in the kitchen of a restaurant called the Dutch Flying Pig.',
    project: 'food',
  },
];

/*
 * Process: sketches and works in progress, shown in their own section.
 * Pieces above that have a `sketch` are shown here automatically too.
 */
export const process = [
  {
    file: 'sketch-afternoon-sail-green.jpg',
    title: 'Afternoon Sail, another version',
    caption: 'An earlier colour version of Afternoon Sail, with a green sail and a pale yellow dog.',
  },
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

/*
 * ─────────────────────────────────────────────────────────────
 *  STORY SECTION (shown on the "All work" page)
 *
 *  A short story told across 3 to 5 spreads, shown in order.
 *  It stays hidden until at least 3 spreads have art.
 *    art:      image file name in /artwork (a whole spread, or a single page)
 *    caption:  (optional) a line shown under the spread
 * ─────────────────────────────────────────────────────────────
 */
export const story: { title: string; blurb: string; spreads: { art: string; caption?: string }[] } = {
  title: 'The Good Bear Guide',
  blurb: '',
  spreads: [],
};
