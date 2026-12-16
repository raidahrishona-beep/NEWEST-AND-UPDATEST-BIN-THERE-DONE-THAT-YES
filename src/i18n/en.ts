import type { CoreTranslationBundle } from './types';

export const en: CoreTranslationBundle = {
  code: 'en',
  languageName: 'English',
  changeLanguage: 'Language',
  modal: {
    kicker: 'Welcome to Bin There, Done That',
    title: 'Choose Your Language',
    subtitle: 'Pick a language to explore waste sorting, play our 8-bit eco adventure, and discover Indonesian volunteering.',
    continueBtn: 'Start Exploring',
  },
  nav: {
    learn: 'Learn',
    guide: 'Sorting Guide',
    game: 'Eco Games',
    volunteer: 'Volunteer',
    charities: 'Charities',
    playStory: 'Play Games',
  },
  footer: {
    tagline: 'Smart Waste Sorting & 8-Bit Eco Education for Indonesia',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Eco Field Guide',
    heroTitle: 'Sort Waste Wisely, Keep Indonesia Blooming',
    heroBody:
      'Every banana peel composted, every bottle rinsed for a local Bank Sampah, and every battery stored safely protects Indonesia’s rivers, forests, and community gardens. Explore our pixel field guide and play our Story Adventure, Eco-Sniper, or Trash Dash platformer!',
    heroPrimaryCta: 'Play 8-Bit Eco Games',
    heroSecondaryCta: 'Volunteer in Indonesia',
    heroStats: ['4 Eco Waste Streams', '3 Playable 8-Bit Games', '11 Local Volunteer Groups'],
    heroSceneHeader: 'Indonesian Eco-Village Park · 8-Bit Scene',
    heroSceneTag: 'Organic + Recyclable Bins',
    natureImpact: {
      soil: {
        stat: '50%+ Organic',
        title: 'Feed Gardens, Not Landfills',
        detail:
          'Over half of Indonesian household waste is organic kitchen scraps that can enrich community soil instead of generating landfill methane.',
      },
      rivers: {
        stat: 'Clean Waterways',
        title: 'Keep Rivers Flowing Clear',
        detail:
          'Sorting dry plastics and avoiding single-use bags stops debris from washing into urban canals, rivers, and coral reefs during monsoon rains.',
      },
      forests: {
        stat: 'Less Virgin Paper',
        title: 'Protect Tropical Forests',
        detail:
          'Keeping cardboard and notebooks dry and separate from wet food lets local waste banks recycle paper fibers again and again.',
      },
      community: {
        stat: '10,000+ Waste Banks',
        title: 'Grow Circular Villages',
        detail:
          'Community Bank Sampah groups across Indonesia turn clean sorted recyclables into neighborhood savings and greener public parks.',
      },
    },
    guideKicker: '01. Pilah Sampah Sorting Station',
    guideTitle: 'Meet the Four Everyday Eco Bins',
    guideSubtitle:
      'Click any pixel bin below to inspect what belongs inside, quick prep tips, and how sorting returns nutrients and materials back to nature.',
    breakdownPrefix: 'Breakdown',
    commonItemsHeading: 'Common Everyday Items',
    prepStepsHeading: 'Quick Prep Before Sorting',
    breakdownLabel: 'Natural Breakdown Time',
    transformsLabel: 'What It Transforms Into',
    whyMattersLabel: 'Why Separating This Matters',
    categories: {
      organic: {
        name: 'Organic Waste',
        binLabel: 'Green Bin',
        tagline: 'Natural food scraps and garden trimmings that return nutrients to the soil.',
        decompositionTime: '2 weeks – 3 months',
        examples: [
          'Fruit peels & vegetable trimmings',
          'Coffee grounds & loose tea leaves',
          'Fallen dry leaves & garden twigs',
          'Uncooked rice & leftover meals',
        ],
        prepSteps: [
          'Drain excess broth or soup before placing scraps in the organic bin.',
          'Remove rubber bands, plastic wrappers, and fruit stickers first.',
          'Chop large peels into smaller pieces if you compost at home or use a biopori hole.',
        ],
        whatItBecomes: 'Nutrient-rich garden compost, liquid eco-enzyme cleaner, or black soldier fly feed.',
        whyItMatters:
          'Organic waste makes up over half of Indonesian household trash. Keeping it out of landfills prevents methane gas buildup and stops recyclables from getting soggy.',
      },
      recyclable: {
        name: 'Recyclable Inorganic',
        binLabel: 'Yellow Bin',
        tagline: 'Clean plastics, paper, glass, and metals that can be remade into new products.',
        decompositionTime: '50 – 500 years in nature',
        examples: [
          'PET drink bottles & rinsed HDPE jugs',
          'Clean cardboard boxes & notebooks',
          'Aluminum beverage cans & tin cans',
          'Glass bottles & intact food jars',
        ],
        prepSteps: [
          'Empty and give bottles or cans a quick rinse so they stay odor-free.',
          'Dry items briefly, then flatten cardboard boxes and crush plastic bottles to save space.',
          'Bring clean sorted batches to your local Bank Sampah (Community Waste Bank).',
        ],
        whatItBecomes: 'Recycled paper pulp, polyester fiber for bags, new aluminum cans, and melted glass bottles.',
        whyItMatters:
          'Clean, dry recyclables hold real economic value at community waste banks and dramatically cut the demand for virgin plastic and raw timber.',
      },
      b3: {
        name: 'Hazardous Household (B3)',
        binLabel: 'Red Drop-Off',
        tagline: 'Toxic, flammable, or chemical items that must never mix with everyday trash.',
        decompositionTime: 'Never safely breaks down',
        examples: [
          'Used AA / AAA batteries & phone batteries',
          'Broken CFL bulbs & fluorescent tubes',
          'Expired medicines & aerosol spray cans',
          'Old chargers, cables & small electronics',
        ],
        prepSteps: [
          'Keep batteries and e-waste in a dry, sealed jar out of direct sunlight.',
          'Tape the metal terminals of used batteries to prevent accidental sparks.',
          'Drop off at municipal B3 collection points, electronics stores, or certified waste banks.',
        ],
        whatItBecomes: 'Safely neutralized chemicals and recovered rare metals such as zinc, copper, and lithium.',
        whyItMatters:
          'A single tossed battery can leak mercury, cadmium, or lead into soil and groundwater, contaminating crops and neighborhood water wells.',
      },
      residual: {
        name: 'Residual Waste',
        binLabel: 'Gray Bin',
        tagline: 'Multi-layered or soiled items that cannot currently be composted or recycled.',
        decompositionTime: '100 – 450+ years',
        examples: [
          'Multi-layer coffee & snack foil sachets',
          'Greasy food-stained paper & used tissues',
          'Disposable diapers & sanitary items',
          'Styrofoam food containers & worn sponges',
        ],
        prepSteps: [
          'Keep residual items separate so they do not contaminate clean recyclables.',
          'Wrap hygienic waste securely before placing it in the gray residual bin.',
          'Best habit: reduce residual waste at the source by switching to refillable containers.',
        ],
        whatItBecomes: 'Managed landfill or specialized Refuse-Derived Fuel (RDF) where facilities exist.',
        whyItMatters:
          'Shrinking your residual bin is the clearest sign of a low-waste lifestyle—every refill bottle or cloth napkin keeps stubborn multi-layer trash out of landfills.',
      },
    },
    sandboxKicker: '02. Interactive Eco Practice',
    sandboxTitle: 'Sort Items & Grow Your Pixel Garden',
    sortedLabel: 'Sorted',
    resetLabel: 'Reset',
    sandboxBoxTitle: 'Which Bin Does It Belong In?',
    itemCounter: (c, t) => `Item ${c} / ${t}`,
    sandboxPrompt: 'Click the matching pixel bin below:',
    sandboxEmptyHint: 'Select any pixel bin above to check your answer and see how long this item takes to break down.',
    correctBinText: 'Great sort! Right bin!',
    wrongBinPrefix: 'Actually belongs in',
    nextItemBtn: 'Next Item ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Banana Peel',
        tip: 'Great for home composting or biopori holes—breaks down in just 2–4 weeks.',
        decomposeNote: '2–4 weeks',
      },
      'pet-bottle': {
        name: 'Rinsed Water Bottle',
        tip: 'Empty, rinse, and flatten it so your local Bank Sampah can recycle the PET resin.',
        decomposeNote: '450 years if littered',
      },
      'used-battery': {
        name: 'Used AA Battery',
        tip: 'Contains heavy metals! Tape the ends and collect in a dry jar for a B3 drop-off box.',
        decomposeNote: 'Toxic leakage risk',
      },
      'coffee-sachet': {
        name: 'Foil Coffee Sachet',
        tip: 'Fused plastic-and-foil layers are hard to separate. Buy larger refill packs when you can.',
        decomposeNote: '300+ years',
      },
      'cardboard-box': {
        name: 'Dry Noodle Carton',
        tip: 'Fold it flat and keep it dry—clean corrugated cardboard is one of the easiest items to recycle.',
        decomposeNote: '2 months (better recycled)',
      },
      'greasy-tissue': {
        name: 'Oily Food Tissue',
        tip: 'Oil ruins paper pulp recycling fibers, so soiled tissues go into residual waste.',
        decomposeNote: '2–4 weeks (non-recyclable)',
      },
      'broken-cfl': {
        name: 'Burned-Out CFL Bulb',
        tip: 'Compact fluorescent bulbs contain trace mercury vapor and require B3 hazardous handling.',
        decomposeNote: 'Hazardous glass & vapor',
      },
      'coffee-grounds': {
        name: 'Brewed Coffee Grounds',
        tip: 'Nitrogen-rich organic material that plants and compost worms love.',
        decomposeNote: '3–6 weeks',
      },
    },
    gardenHeader: 'Daily Eco-Habit Garden',
    gardenBloomed: (c, t) => `${c} / ${t} Bloomed`,
    gardenTitle: 'Water Your Pixel Sunflower!',
    gardenStages: [
      'Planted Seed · Check a habit to water it!',
      'Tiny Sprout · Nice start!',
      'Leafy Stem · Growing strong!',
      'Sunny Bud · Almost in bloom!',
      'Full Sunflower · Eco Garden Thriving!',
    ],
    habits: {
      'habit-tumbler': 'Carried a reusable drinking tumbler instead of buying bottled drinks',
      'habit-organic': 'Separated wet food peels from dry paper and plastic bins',
      'habit-rinse': 'Emptied and rinsed a bottle or jar before placing it in Recyclables',
      'habit-bag': 'Brought a reusable cloth or woven bag for groceries or snacks',
    },
    play32BitBtn: 'Play 8-Bit Eco Games',
    bankKicker: '03. Community Circular Economy',
    bankTitle: 'How Indonesia’s Bank Sampah Works',
    bankSteps: [
      {
        step: '01. Sort & Clean at Home',
        detail:
          'Separate dry recyclables (PET bottles, cardboard, cans, glass) from wet organic kitchen scraps and give bottles a quick rinse.',
      },
      {
        step: '02. Weigh at Your Bank Sampah',
        detail:
          'Bring sorted batches to your neighborhood community waste bank, where volunteers weigh each material category transparently.',
      },
      {
        step: '03. Earn Savings & Cut Landfill',
        detail:
          'Each kilogram converts into community savings credit while ensuring clean raw materials actually reach verified recyclers.',
      },
    ],
    trophyHeader: 'Your Eco Games Trophy Shelf',
    bestScore: (s) => `Best: ${s} / 5`,
    ecoGuardianName: 'Eco Guardian',
    ecoGuardianLocked: 'Score 4–5 in either game',
    wakeUpName: 'Wake-Up Call',
    wakeUpLocked: 'Cautionary ending',
    unlockedPrefix: 'Unlocked',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · 8-Bit Eco Storymode',
    titleKicker: '5-Chapter 8-Bit Click-and-Point Adventure',
    titleHeading: 'Raka & Kiko’s Eco Quest',
    titleBody:
      'Click anywhere on the 8-bit pixel path to walk, inspect glowing pixel objects for eco clues, and answer questions right inside the game window. Score 4–5 smart choices to unlock the Eco Guardian Badge, or earn the Wake-Up Call Badge with a guide on why sorting trash matters.',
    startBtn: 'Start Adventure',
    guideBtn: 'Sorting Guide',
    bestLabel: (s) => `Best: ${s} / 5`,
    unlockedLabel: 'Unlocked',
    chPrefix: 'CH',
    harmonyLabels: { starting: 'Starting', growing: 'Growing', thriving: 'Thriving' },
    restartBtn: 'Restart',
    pathHint: 'Click path to walk · Click props to inspect',
    questBadge: '! QUEST',
    pathGuidedTag: 'Path-Guided Adventure',
    goToQuestionBtn: 'Go to Question ▶',
    answerQuestionBtn: 'Answer Question ▶',
    nextChapterBtn: 'Next Chapter ▶',
    unlockBadgeBtn: 'Unlock Badge ▶',
    cluePrefix: 'Clue',
    questionPrefix: (n) => `Chapter ${n} Question`,
    smartChoicePrefix: 'Smart Eco Choice',
    ecoCautionPrefix: 'Eco Caution',
    floatingSmart: '+1 Smart Choice',
    floatingCaution: 'Eco Caution!',
    endingCartridgeGood: 'Special Badge Unlocked',
    endingCartridgeBad: 'Cautionary Badge Unlocked',
    endingScore: (s, t) => `Score: ${s} / ${t}`,
    endingGoodKicker: 'Special Badge Unlocked · Penjaga Bumi',
    endingBadKicker: 'Cautionary Badge Unlocked · Tanda Waspada',
    endingGoodTitle: 'Eco Guardian Badge Earned!',
    endingBadTitle: 'Wake-Up Call Badge: Why Trash Sorting Matters',
    endingSmartSummary: (s, t) => `Smart Eco Choices: ${s} of ${t}`,
    endingGoodBody:
      'Raka and Kiko are celebrating! Your smart choices kept single-use plastic out of the river, kept hazardous B3 batteries safely separated, and helped the neighborhood Bank Sampah thrive.',
    endingBadBody:
      'Raka and Kiko spotted a few everyday shortcuts that mixed recyclables with food scraps, let plastic drift toward the river, or dumped hazardous waste. Read the short guide below and replay to earn your Eco Guardian Badge!',
    playAgainBtn: 'Play Again',
    replayBadgeBtn: 'Replay for Eco Guardian Badge',
    volunteerBtn: 'Volunteer in Indonesia',
    whySortKicker: 'Why Proper Trash Sorting Matters',
    whySortTitle: 'What Happens When Trash Isn’t Sorted Properly?',
    whySortIntro:
      'Mixing wet organic scraps, clean plastics, and hazardous household items causes real damage to Indonesian neighborhoods and waterways. Here is why good sorting habits matter every day:',
    improveHeading: 'Choices from Your Run to Improve Next Time',
    chapterWord: 'Chapter',
    recapHeading: '5-Chapter Adventure Log',
    cautionaryReasons: [
      {
        title: '01. Mixed Trash Creates Landfill Methane',
        body: 'When wet food scraps are buried beneath plastic bags in overcrowded landfills (TPA), they decompose without oxygen and release methane while soaking dry paper and plastic so they can no longer be recycled.',
      },
      {
        title: '02. Unsorted B3 Waste Poisons Soil & Water',
        body: 'Household hazardous items like AA batteries, CFL bulbs, and old electronics leak heavy metals such as lead, mercury, and cadmium into groundwater and neighborhood wells when tossed into ordinary bins.',
      },
      {
        title: '03. Loose Plastics Block Rivers & Harm Marine Life',
        body: 'Indonesia’s tropical rainstorms rapidly carry roadside plastic bags and sachets into drainage canals and rivers, triggering local flooding and sending microplastics into coastal reefs.',
      },
      {
        title: '04. Three Easy Habits You Can Start Today',
        body: 'Keep two simple bins at home (wet organic vs. clean dry recyclables), carry a reusable tumbler and cloth bag when shopping, and store used batteries in a small dry jar for a B3 drop-off point.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Morning Market',
        location: 'Neighborhood Fruit & Produce Stalls',
        introLine:
          'Good morning! Click along the cobblestone street or click market stalls to explore clues, then visit the Checkout Stall for your first eco choice.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Woven Baskets',
            dialogue:
              'Look at these woven bamboo baskets and cloth tote bags! One sturdy reusable bag can replace hundreds of thin single-use plastic bags every year.',
          },
          'pasar-fruit-clue': {
            label: 'Fruit Crate',
            dialogue:
              'Bu Sari trims mango stems and banana leaves into her organic bucket so her neighbor can turn them into garden compost instead of landfill trash.',
          },
          'pasar-decision': {
            label: 'Checkout Stall',
            dialogue:
              'We bought mangos, tempeh, and leafy greens! The vendor reaches for four thin plastic bags to pack each item separately. What should we do?',
            choices: {
              'pasar-good': {
                label: 'Use our reusable cloth tote & place greens directly inside',
                outcomeText:
                  'Awesome! You just prevented four single-use plastic bags from ending up in neighborhood drains and rivers.',
                lessonSummary: 'Bringing reusable bags stops single-use plastic waste before it even starts.',
                consequenceTag: 'Plastic bags avoided',
              },
              'pasar-bad-1': {
                label: 'Take all four plastic bags because they are free and quick',
                outcomeText:
                  'Thin market plastic bags tear easily and are rarely recycled—most blow into waterways or sit in landfills for centuries.',
                lessonSummary: 'Thin single-use plastic bags clog street drains and break into microplastics.',
                consequenceTag: 'Single-use plastic added',
              },
              'pasar-bad-2': {
                label: 'Ask for double-layered plastic bags so nothing leaks',
                outcomeText:
                  'Double-bagging creates eight thin plastic bags from one short trip! A washable cloth bag with a small food box works far better.',
                lessonSummary: 'Double-bagging multiplies low-value plastic waste that waste banks cannot accept.',
                consequenceTag: 'Excess plastic packaging',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'School Canteen',
        location: 'Courtyard & Lunch Pavilion',
        introLine:
          'Lunch break just ended! Walk across the stone-tiled courtyard to check the Water Refill and Sorting Bins, then head to the Lunch Table.',
        hotspots: {
          'school-refill-clue': {
            label: 'Water Refill',
            dialogue:
              'Bringing a personal tumbler to the refill station saves around 150 disposable plastic cups over a single school year!',
          },
          'school-bins-clue': {
            label: 'Sorting Bins',
            dialogue:
              'Remember: green is for leftover food & banana leaves, yellow is for clean dry bottles, and gray is for greasy wrappers.',
          },
          'school-decision': {
            label: 'Lunch Table',
            dialogue:
              'On the table are half a bottle of sweet tea, leftover rice, and a greasy foil snack wrapper. How should we clear our lunch?',
            choices: {
              'school-bad-1': {
                label: 'Sweep everything together into the nearest bin to hurry back to class',
                outcomeText:
                  'Oh no! The leftover tea spilled all over the paper and plastic inside the bin, spoiling clean recyclables so they all go to landfill.',
                lessonSummary: 'Mixing liquids and food into dry bins ruins whole batches of recyclable materials.',
                consequenceTag: 'Recyclables contaminated',
              },
              'school-good': {
                label: 'Empty the bottle, put rice in Green, clean bottle in Yellow, foil in Gray',
                outcomeText:
                  'Spot-on sorting! Keeping the bottle empty and dry means the school waste bank can actually recycle it.',
                lessonSummary: 'Emptying liquids and matching each item to its bin keeps recycling streams clean.',
                consequenceTag: 'Clean 3-stream sort',
              },
              'school-bad-2': {
                label: 'Put the greasy foil wrapper and full bottle together in the Yellow bin',
                outcomeText:
                  'Tricky misconception! Greasy multi-layer foil wrappers are residual waste—putting them in the yellow bin contaminates clean plastics.',
                lessonSummary: 'Multi-layer foil sachets belong in Residual, not the Recyclable Yellow bin.',
                consequenceTag: 'Wish-cycling mistake',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Riverside Footbridge',
        location: 'Village Stream & Wooden Bridge',
        introLine:
          'On the walk home, follow the dirt trail and cross the wooden footbridge! Click objects along the river and far bank to inspect.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Trash Barrier',
            dialogue:
              'Indonesian river teams use floating barriers like this to catch plastic before it reaches the ocean—every piece picked up on land helps!',
          },
          'river-bottles-clue': {
            label: 'Drifting Bottles',
            dialogue:
              'These bottles washed down from a street gutter after last night’s rain. Fish and river turtles often mistake soft plastic fragments for food.',
          },
          'river-decision': {
            label: 'Litter Pile',
            dialogue:
              'There is a pile of dry plastic bottles and snack wrappers right beside the far riverbank path before the afternoon rain arrives. What is our move?',
            choices: {
              'river-bad-1': {
                label: 'Kick the pile into the tall grass so the walking path looks neat',
                outcomeText:
                  'Hiding trash in the bushes does not make it disappear—tonight’s rain will wash it straight into the river and out toward the sea.',
                lessonSummary: 'Hidden roadside litter washes into rivers during tropical rainstorms.',
                consequenceTag: 'Waterway pollution risk',
              },
              'river-bad-2': {
                label: 'Leave it there because someone else dropped it, not us',
                outcomeText:
                  'When everyone waits for someone else, riverside trash piles up fast and blocks drainage channels during monsoon season.',
                lessonSummary: 'Community stewardship starts with picking up even small pieces of litter safely.',
                consequenceTag: 'Unchecked river litter',
              },
              'river-good': {
                label: 'Collect the dry bottles in our bag to recycle & bin the wrappers properly',
                outcomeText:
                  'Hero move! You kept plastic out of the stream and showed neighbors how easy caring for a shared river can be.',
                lessonSummary: 'Collecting dry riverside plastics prevents marine debris and protects local wildlife.',
                consequenceTag: 'Riverbank protected',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Home Kitchen',
        location: 'Family Kitchen & Garden Veranda',
        introLine:
          'Back home! Walk across the tiled kitchen floor to check the Veggie Bowl and Cooking Oil Jar, then inspect the Old Batteries.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Veggie Bowl',
            dialogue:
              'Carrot tops, shallots, and eggshells belong in our covered kitchen compost caddy—never sealed inside a plastic bag with mixed trash.',
          },
          'kitchen-oil-clue': {
            label: 'Cooking Oil Jar',
            dialogue:
              'Never pour used cooking oil (minyak jelantah) down the sink! Cooled oil in a bottle can be turned into biodiesel or eco-soap.',
          },
          'kitchen-decision': {
            label: 'Old Batteries',
            dialogue:
              'Our flashlight stopped working and has four dead AA batteries inside. How should we dispose of these batteries?',
            choices: {
              'kitchen-good': {
                label: 'Tape the battery ends and store them in a labeled B3 jar for hazardous drop-off',
                outcomeText:
                  'Brilliant! Treating batteries as B3 hazardous waste keeps toxic heavy metals out of our soil and drinking water.',
                lessonSummary: 'Batteries are B3 hazardous waste and must be isolated for proper drop-off.',
                consequenceTag: 'Toxic leachate prevented',
              },
              'kitchen-bad-1': {
                label: 'Drop them into the regular kitchen trash bag—they are small anyway',
                outcomeText:
                  'Even tiny batteries corrode in landfills and leak toxic cadmium, zinc, and mercury into nearby groundwater.',
                lessonSummary: 'Small batteries still release harmful heavy metals when dumped in regular landfills.',
                consequenceTag: 'Hazardous B3 mixed',
              },
              'kitchen-bad-2': {
                label: 'Put them in the Yellow Recyclable bin with aluminum cans',
                outcomeText:
                  'Careful! Household batteries are hazardous B3 waste and can spark fires in regular recycling sorting trucks.',
                lessonSummary: 'Batteries do not belong in standard yellow recycling bins—they need B3 collection.',
                consequenceTag: 'B3 sorting hazard',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Village Waste Bank',
        location: 'Community Garden & Sorting Pavilion',
        introLine:
          'Final stop! Walk along the garden path past the No-Burn Sign and Compost Boxes, then visit the Bank Sampah Weigh Counter!',
        hotspots: {
          'bank-burn-clue': {
            label: 'No-Burn Sign',
            dialogue:
              'Burning plastic and yard trash releases toxic dioxins and fine smoke into the air that harms everyone’s lungs—sorting is always safer.',
          },
          'bank-decision': {
            label: 'Weigh Counter',
            dialogue:
              'We have clean flattened PET bottles, dry cardboard, and a bag of fruit peels ready. How should we finish our eco-mission?',
            choices: {
              'bank-bad-1': {
                label: 'Dump all three bags together behind the fence so we can head home fast',
                outcomeText:
                  'Dumping unsorted bags creates a rotting mess that attracts pests and undoes all the hard work of the community volunteers.',
                lessonSummary: 'Following through with sorted drop-offs ensures materials actually get recycled.',
                consequenceTag: 'Unsorted dumping',
              },
              'bank-good': {
                label: 'Place fruit peels in the Compost Box & weigh clean bottles + cardboard at the Bank',
                outcomeText:
                  'Mission complete! The bottles and cardboard are logged into our community savings book, and the peels will feed the garden!',
                lessonSummary: 'Composting organics and weighing clean recyclables closes the circular waste loop.',
                consequenceTag: 'Circular waste bank loop',
              },
              'bank-bad-2': {
                label: 'Burn the dry cardboard and plastic together in a backyard pile to shrink it',
                outcomeText:
                  'Burning plastic releases hazardous chemical fumes and micro-soot that linger in neighborhood air and settle on garden food.',
                lessonSummary: 'Open burning of trash creates toxic air pollution—never burn plastic or mixed waste.',
                consequenceTag: 'Toxic open burning',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Compost Boxes',
            dialogue:
              'Smell that fresh earthy soil! These wooden compost bays turn neighborhood leaves and fruit peels into fertilizer for the community garden.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Real-World Environmental Action · Indonesia',
    title: 'Volunteering Opportunities Across Indonesia',
    subtitle:
      'Ready to take what you learned beyond the screen? Join active Indonesian river-cleanup crews, zero-waste centers, youth eco-movements, and mangrove planting communities—each linking directly to their official website.',
    prepLabel: 'Volunteer Prep',
    prepTips: [
      {
        title: 'Wear Closed Shoes & Sun Gear',
        detail: 'Sturdy sneakers or boots, a sun hat, and breathable sleeves keep you safe on riverbanks and beaches.',
      },
      {
        title: 'Pack a Refillable Tumbler',
        detail: 'Stay hydrated in Indonesia’s tropical warmth without creating new single-use bottle waste.',
      },
      {
        title: 'Bring Reusable Work Gloves',
        detail: 'Thick cotton or rubber-grip gloves protect your hands when sorting glass, cans, or wet plastics.',
      },
    ],
    searchPlaceholder: 'Search by organization, city, or activity...',
    showingCount: (s, t) => `Showing ${s} / ${t} groups`,
    resetBtn: 'Reset',
    regionLabel: 'Region',
    focusLabel: 'Focus',
    allRegions: 'All Regions',
    allFocus: 'All Focus',
    regions: {
      Nationwide: 'Nationwide',
      Bali: 'Bali',
      Java: 'Java',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Eastern Indonesia',
    },
    focuses: {
      'River & Beach Cleanup': 'River & Beach Cleanup',
      'Waste Sorting & Recycling': 'Waste Sorting & Recycling',
      'Youth & Education': 'Youth & Education',
      Reforestation: 'Reforestation',
    },
    noMatchTitle: 'No matching volunteering groups found',
    noMatchBody: 'Try clearing one of your filters or searching a broader Indonesian region.',
    showAllBtn: 'Show All Organizations',
    howHelpLabel: 'How Volunteers Help',
    visitWebsiteBtn: 'Visit Website',
    orgs: {
      'sungai-watch': {
        summary:
          'Installs floating trash barriers across Indonesian rivers to stop plastic from reaching the ocean, and hosts regular community emergency cleanups.',
        activities: ['Weekly river & beach cleanups', 'Sorting collected plastics at recovery stations'],
      },
      'divers-clean-action': {
        summary:
          'Youth-led marine conservation organization running underwater and coastal cleanups, marine debris research, and community waste education.',
        activities: ['Coastal & island cleanups', 'Youth volunteer & marine research internships'],
      },
      waste4change: {
        summary:
          'Responsible waste management social enterprise promoting zero-waste-to-landfill sorting, recycling drop-offs, and circular economy education.',
        activities: ['Community sorting campaigns', 'Sustainability internships & Send Your Waste program'],
      },
      'role-zerowaste': {
        summary:
          'Operates an interactive ZeroWaste Center teaching practical waste segregation, composting, soap recycling, and monthly coastal cleanups.',
        activities: ['Monthly beach cleanups', 'Hands-on composting & sorting workshops'],
      },
      'pandawara-group': {
        summary:
          'Grassroots youth environmental movement mobilizing thousands of local volunteers to clear heavily clogged rivers, gutters, and coastlines across Indonesia.',
        activities: ['Large-scale public river cleanups', 'Neighborhood waterway restoration drives'],
      },
      'greeneration-foundation': {
        summary:
          'Non-profit advancing sustainable consumption and responsible waste behavior through youth outreach, school toolkits, and community eco-campaigns.',
        activities: ['Eco-campaign volunteer programs', 'Environmental literacy workshops'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Student-founded movement empowering young people across Indonesian cities to eliminate single-use plastic bags through school visits and cleanups.',
        activities: ['Join a local city youth chapter', 'School presentations & market bag swaps'],
      },
      lindungihutan: {
        summary:
          'Crowd-planting conservation platform connecting everyday volunteers with coastal mangrove planting and forest restoration projects across Indonesia.',
        activities: ['Relawan tree & mangrove planting days', 'Community conservation fundraisers'],
      },
      'ecoranger-indonesia': {
        summary:
          'Partners with local residents at coastal tourism destinations to build working waste sorting hubs and keep beaches clean year-round.',
        activities: ['Destination waste sorting hubs', 'Local tourism waste education'],
      },
      'no-trash-triangle': {
        summary:
          'Protects Coral Triangle reefs by setting up village waste collection systems, river plastic interception, and local student eco-clubs.',
        activities: ['Coastal reef-area cleanups', 'Village waste collection & school outreach'],
      },
      'world-cleanup-day-id': {
        summary:
          'Indonesia’s largest annual coordinated cleanup movement connecting local volunteers, schools, and communities through the Indorelawan platform.',
        activities: ['Annual nationwide cleanup actions', 'Local city chapter coordination'],
      },
    },
  },
};
