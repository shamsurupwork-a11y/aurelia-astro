export const site = {
  name: 'Aurelia Studio',
  email: 'hello@arasha-bd.com',
  phone: '+880 1700 000000',
  address: '12 Design Lane, Dhaka 1212, Bangladesh',
};
export const nav = [
  ['Home', '/'], ['Portfolio', '/portfolio/'], ['Services', '/services/'], ['About Us', '/about-us/'],
  ['Awards', '/awards/'], ['Clients', '/clients/'], ['News', '/news/'], ['Contact Us', '/contact-us/'],
];
export const projects = [
  ['Premium Espresso Range', 'Yes Coffee', 'Packaging'], ['Festive Cookie Box', 'Honey & Sons', 'Packaging'],
  ['Cycladic Resort Identity', 'Synthesis Resort', 'Branding'], ['Sparkling Botanicals', 'Pop Alchemy', 'Packaging'],
  ['Mineral Toothpaste Tube', 'Frosa Care', 'Packaging'], ['Plant Sunscreen Series', 'Frosa Care', 'Branding'],
  ['Limited Edition Cosmetics', 'Cocoon', 'Packaging'], ['Ceramic Olive Oil', 'Nyssa', 'Packaging'],
  ['Olive Oil Bottle Design', 'Cela', 'Branding'], ['Luxury Liquor Bottle', 'Oro', 'Packaging'],
  ['Espresso Wave', 'Coffee Wave', 'Branding'], ['Home Diffuser Collection', 'Olive Spa', 'Spatial'],
].map(([title, client, cat], i) => ({ title, client, cat, img: `/images/p${i + 1}.svg`, alt: `${title} for ${client}, a ${cat.toLowerCase()} project by Aurelia Studio` }));
export const services = [
  ['Brand Strategy', 'We help brands find what makes them different and turn it into a clear direction for the market.'],
  ['Brand Identity', 'Names, messages and visual systems that people recognise and remember.'],
  ['Packaging Design', 'Boxes, bottles and labels that stand out on the shelf and feel good in the hand.'],
  ['Brand Experience', 'Spaces, objects and small details that make every touchpoint feel considered.'],
];
export const stats = [['110+', 'International awards'], ['25+', 'Years of experience'], ['2,350+', 'Projects delivered'], ['19', 'Countries served']];
export const testimonials = [
  ['A relationship that lasts', 'We started working together in 2001 and still do. Every project has been professional, creative and on time.', 'Mark Anders', 'Frosa Care'],
  ['A steady creative partner', 'The team understands our identity and turns our needs into design that stands out on the shelf.', 'Stella T.', 'Violand Biscuits'],
  ['Our coffee found its character', 'They listened closely and came back with ideas that express the quality of what we sell.', 'Anton Reyes', 'Coffee Wave'],
];
export const awards = [
  ['Gold Packaging Award', '2026', 'Global Design Awards'], ['Best Brand Identity', '2026', 'Paris Creative Prize'],
  ['Silver Spirits Design', '2025', 'World Packaging Honours'], ['Sustainable Design Mention', '2025', 'Arts & Sustainability Network'],
  ['Gold Food & Drink', '2024', 'European Design Cup'], ['Best Olive Oil Bottle', '2023', 'Mediterranean Design Awards'],
];
export const clients = ['Frosa Care', 'Cocoon', 'Nyssa', 'Cela', 'Oro', 'Coffee Wave', 'Olive Spa', 'Pop Alchemy', 'Yes Coffee', 'Synthesis Resort', 'Violand', 'Honey & Sons'];
export const news = [
  ['Why a brand identity is more than a logo', 'Insight', '12 Nov 2026', 'A logo is one piece. A brand identity is the language people learn to recognise.', 'p3'],
  ['We won gold at the Global Design Awards', 'Awards', '28 Oct 2026', 'Our espresso packaging range took the top prize in the food and drink category.', 'p1'],
  ['Meet the team: a studio interview', 'Studio', '05 Sep 2026', 'Our creative director talks about process, patience and paper.', 'p7'],
  ['Designing for shelves in 19 countries', 'Insight', '14 Aug 2026', 'What we learned from taking one pack design to many markets.', 'p10'],
  ['New studio space opens in Dhaka', 'Studio', '02 Jul 2026', 'A bigger room, a material library and more daylight.', 'p5'],
  ['Predictive tools in packaging research', 'Insight', '18 Jun 2026', 'How attention testing helps us compare design routes before launch.', 'p9'],
];
