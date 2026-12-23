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
    "Hi, I'm Molly! I'm a children's book illustrator who draws cosy, funny characters: bears in pyjamas, pigs in race cars, and the occasional teacup full of fairies.",
    'I work in ink, watercolour, coloured pencil and digital paint, and I love pictures that hide a little joke or a small detail for children to find on the tenth read.',
    "I'd love to help bring your story to life.",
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
 */
export const projects = [
  {
    id: 'bears',
    title: 'Bears',
    sign: "The Bears' House",
    blurb: 'Bears in pyjamas: at breakfast, on the ski slopes and at bedtime.',
    storyLink: '/story', // shows a "Read the story" button; delete this line if there's no story page
    beside: [{ file: 'friends/cookies.png', say: 'Nom nom nom.' }],
    after: [
      { file: 'friends/giraffe.png', say: 'Mind your head!' },
      { file: 'friends/pine-tree.png', say: 'Rustle rustle…' },
    ],
  },
  {
    id: 'pigs',
    title: 'Pigs',
    sign: 'Pig Lane',
    blurb: 'One pig, many errands, never a dull moment.',
    beside: [{ file: 'friends/dog.png', say: 'Woof! The pig went that way!' }],
    after: [
      { file: 'friends/moose.png', say: "The water's lovely!" },
      { file: 'friends/little-tree.png', say: "I'm not sad, just sleepy." },
    ],
  },
  {
    id: 'by-the-sea',
    title: 'By the Sea',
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
    title: 'Fairy Tales',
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
    title: 'Around Town',
    sign: 'The Village',
    blurb: 'Canal houses, cake shops and snowy days.',
    beside: [{ file: 'friends/frog.png', say: 'Fancy a skate?' }],
    after: [
      { file: 'friends/pine-tree.png', say: 'Rustle rustle…' },
      { file: 'friends/little-tree.png', say: "I'm not sad, just sleepy." },
    ],
  },
  {
    id: 'food',
    title: 'Food & Recipes',
    sign: 'The Kitchen',
    blurb: 'Family recipes, Dutch snacks and something tasty for everyone.',
    beside: [{ file: 'friends/elephant-baker.png', say: 'Fresh buns, still warm!' }],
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
    caption: 'A pig in racing goggles zooms off in a lightning-bolt car, with a little dog riding in the sidecar.',
    project: 'pigs',
    sketch: 'pig-full-speed-sketch.jpg',
  },
  {
    file: 'pig-snow-day.jpg',
    title: 'Snow Day Shopping',
    caption: 'A pig bundled up in earmuffs and a pink scarf carries the groceries home through the snow.',
    project: 'pigs',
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
    caption: 'A young prince takes his pet crocodile for a walk on a leash beside the castle wall.',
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
    caption: 'A girl lowers a basket from the window of a tall Dutch canal house to a friend waiting below.',
    project: 'around-town',
  },
  {
    file: 'town-cake-shop.jpg',
    title: 'The Cake Shop',
    caption: 'A baker in a paper crown shows off layered birthday cakes in a pink shop window with a striped awning.',
    project: 'around-town',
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
    project: 'food',
  },
  {
    file: 'town-after-tennis.jpg',
    title: 'After Tennis',
    caption: 'A big sister with her tennis racket walks her little brother home, juice in hand.',
    project: 'around-town',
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

/*
 * ─────────────────────────────────────────────────────────────
 *  THE STORYBOOK PAGE (/story)
 *
 *  Each item in `pages` is one turn of the book: a picture and one line of text.
 *    art:          image file name in /artwork. Leave it as '' to show a
 *                  "picture coming soon" placeholder instead.
 *    placeholder:  what the missing picture will show (only used when art is '')
 *    text:         the line of the story for this page
 *  The book opens on a title page made from `title` and `byline`.
 *  The words below are placeholders: swap in the real story.
 * ─────────────────────────────────────────────────────────────
 */
export const story = {
  title: "Bedtime at the Bears' House",
  byline: 'Pictures by Molly Butler',
  pages: [
    {
      art: 'good-bear-sunday-morning.jpg',
      text: 'Little Bear wanted to be a very good bear. So Mama Bear wrote down some rules.',
    },
    {
      art: '',
      placeholder: 'Little Bear at the kitchen table behind a mountain of honey toast',
      text: 'Rule one: a good bear always eats a good breakfast.',
    },
    {
      art: 'good-bear-ski-day.jpg',
      text: 'Rule two: a good bear goes outside, whatever the weather.',
    },
    {
      art: '',
      placeholder: 'Little Bear handing the very last honey cake to a small, surprised rabbit',
      text: 'Rule three: a good bear shares, even the last honey cake.',
    },
    {
      art: 'good-bear-story-time.jpg',
      text: 'And the most important rule of all? A good bear never, ever misses a bedtime story.',
    },
  ],
};
