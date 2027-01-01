// Approximate beginner values: check them against your seed packet and local extension service.
// spacing: cm between plants in an intensive bed. days: harvest window, counted from
// transplanting when `transplant` is set, otherwise from sowing.
// sow / transplant: weeks relative to the last spring frost.
// hardy: tolerates light frost. autumn: sown before the first autumn frost instead.
const crop = (id, name, family, spacing, days, sow, transplant, sun, water, problems, extra = {}) =>
  ({ id, name, family, spacing, days, sow, transplant, sun, water, problems, hardy: false, autumn: false, ...extra })

const hardy = { hardy: true }
const FULL = 'Full sun'
const PART = 'Sun or part shade'

export const crops = [
  crop('kale', 'Kale / Sukuma Wiki', 'Brassica', 45, [50, 65], -6, -2, PART, 'Medium', 'Aphids, caterpillars', hardy),
  crop('cabbage', 'Cabbage', 'Brassica', 45, [70, 100], -8, -3, FULL, 'High', 'Caterpillars, clubroot, slugs', hardy),
  crop('broccoli', 'Broccoli', 'Brassica', 45, [60, 90], -8, -2, FULL, 'Medium', 'Caterpillars, aphids', hardy),
  crop('cauliflower', 'Cauliflower', 'Brassica', 50, [70, 100], -8, -2, FULL, 'High', 'Caterpillars, small heads after drought', hardy),
  crop('kohlrabi', 'Kohlrabi', 'Brassica', 20, [45, 65], -6, -2, FULL, 'Medium', 'Flea beetles, woody bulbs', hardy),
  crop('pakchoi', 'Pak Choi', 'Brassica', 20, [45, 60], -2, null, PART, 'High', 'Flea beetles, bolting', hardy),
  crop('radish', 'Radish', 'Brassica', 5, [25, 35], -4, null, PART, 'Medium', 'Flea beetles, splitting', hardy),
  crop('turnip', 'Turnip', 'Brassica', 10, [40, 60], -4, null, PART, 'Medium', 'Flea beetles, root maggots', hardy),
  crop('rocket', 'Rocket / Arugula', 'Brassica', 10, [30, 45], -3, null, PART, 'Medium', 'Flea beetles, bolting', hardy),
  crop('beans', 'Beans', 'Legume', 15, [50, 60], 1, null, FULL, 'Medium', 'Aphids, bean beetles'),
  crop('peas', 'Peas', 'Legume', 8, [60, 70], -6, null, FULL, 'Medium', 'Powdery mildew, birds', hardy),
  crop('broadbean', 'Broad Beans', 'Legume', 20, [80, 100], -8, null, FULL, 'Medium', 'Black bean aphid', hardy),
  crop('cowpea', 'Cowpea', 'Legume', 15, [60, 90], 3, null, FULL, 'Low', 'Aphids, weevils'),
  crop('tomato', 'Tomatoes', 'Nightshade', 50, [60, 85], -6, 2, FULL, 'High', 'Blight, blossom end rot, whitefly'),
  crop('pepper', 'Sweet Pepper', 'Nightshade', 45, [60, 90], -8, 3, FULL, 'Medium', 'Aphids, sunscald'),
  crop('chili', 'Chili', 'Nightshade', 45, [70, 100], -8, 3, FULL, 'Medium', 'Aphids, slow ripening'),
  crop('eggplant', 'Eggplant', 'Nightshade', 50, [70, 90], -8, 3, FULL, 'Medium', 'Flea beetles, spider mites'),
  crop('potato', 'Potatoes', 'Nightshade', 30, [80, 120], -3, null, FULL, 'Medium', 'Blight, potato beetle, green tubers'),
  crop('cucumber', 'Cucumber', 'Cucurbit', 45, [50, 70], -2, 2, FULL, 'High', 'Powdery mildew, cucumber beetles'),
  crop('zucchini', 'Zucchini / Courgette', 'Cucurbit', 75, [45, 65], -2, 2, FULL, 'High', 'Powdery mildew, squash borers'),
  crop('pumpkin', 'Pumpkin / Squash', 'Cucurbit', 100, [90, 120], -2, 2, FULL, 'Medium', 'Powdery mildew, squash bugs'),
  crop('onion', 'Onions', 'Allium', 10, [90, 120], -8, -4, FULL, 'Medium', 'Thrips, neck rot', hardy),
  crop('springonion', 'Spring Onions', 'Allium', 3, [60, 80], -4, null, PART, 'Medium', 'Onion fly, weeds', hardy),
  crop('garlic', 'Garlic', 'Allium', 15, [210, 270], -2, null, FULL, 'Low', 'Rust, white rot', { hardy: true, autumn: true }),
  crop('leek', 'Leeks', 'Allium', 15, [100, 150], -8, 0, FULL, 'Medium', 'Rust, leek moth', hardy),
  crop('carrot', 'Carrots', 'Carrot family', 5, [70, 80], -3, null, FULL, 'Medium', 'Carrot fly, forked roots', hardy),
  crop('parsnip', 'Parsnips', 'Carrot family', 10, [100, 130], -3, null, FULL, 'Medium', 'Slow germination, canker', hardy),
  crop('coriander', 'Coriander', 'Carrot family', 10, [40, 60], 0, null, PART, 'Medium', 'Bolting in heat'),
  crop('parsley', 'Parsley', 'Carrot family', 20, [70, 90], -8, -2, PART, 'Medium', 'Slow germination, aphids', hardy),
  crop('spinach', 'Spinach', 'Amaranth family', 10, [40, 50], -5, null, PART, 'Medium', 'Bolting, leaf miners', hardy),
  crop('chard', 'Swiss Chard', 'Amaranth family', 25, [50, 60], -3, null, PART, 'Medium', 'Leaf miners, slugs', hardy),
  crop('beetroot', 'Beetroot', 'Amaranth family', 10, [55, 70], -3, null, FULL, 'Medium', 'Leaf miners, woody roots', hardy),
  crop('amaranth', 'Amaranth Leaves', 'Amaranth family', 15, [30, 50], 2, null, FULL, 'Low', 'Leaf-eating insects'),
  crop('lettuce', 'Lettuce', 'Daisy family', 25, [45, 65], -6, -2, PART, 'High', 'Slugs, bolting in heat', hardy),
  crop('maize', 'Maize', 'Grass', 30, [90, 120], 1, null, FULL, 'Medium', 'Stem borers, fall armyworm, birds'),
  crop('basil', 'Basil', 'Mint family', 25, [50, 75], -4, 2, FULL, 'Medium', 'Cold damage, downy mildew'),
  crop('okra', 'Okra', 'Mallow', 30, [55, 70], 3, null, FULL, 'Medium', 'Aphids, pods turning woody'),
  crop('sweetpotato', 'Sweet Potatoes', 'Morning glory', 30, [90, 140], 3, null, FULL, 'Low', 'Weevils, voles'),
]

export const cropsById = Object.fromEntries(crops.map((c) => [c.id, c]))
