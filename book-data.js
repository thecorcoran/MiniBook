// Mini-Book Maker: Orton-Gillingham Decodable Curriculum Database

// ============================================================================
// TIER 1: Foundations (Letter-Sound Correspondence & High-Frequency Order)
// ============================================================================
const foundationsBooks = {
    'letters_group1': {
        'Tier': 'Tier 1: Foundations',
        'Focus': 'm, s, a, t',
        'Cover': 'Letter Sounds: M, S, A, T',
        'Story1': 'M says /m/ as in mat and map.',
        'Story2': 'S says /s/ as in sun and sat.',
        'Story3': 'A says /a/ as in apple and ant.',
        'Story4': 'T says /t/ as in top and ten.',
        'Story5': 'Blend them together: s-a-t -> sat.',
        'Story6': 'Blend them together: m-a-t -> mat.',
        'TheEnd': 'The End'
    },
    'letters_group2': {
        'Tier': 'Tier 1: Foundations',
        'Focus': 'b, c, i, f',
        'Cover': 'Letter Sounds: B, C, I, F',
        'Story1': 'B says /b/ as in bat and bug.',
        'Story2': 'C says /k/ as in cat and cup.',
        'Story3': 'I says /i/ as in igloo and in.',
        'Story4': 'F says /f/ as in fan and fox.',
        'Story5': 'Blend them together: f-i-t -> fit.',
        'Story6': 'Blend them together: b-a-t -> bat.',
        'TheEnd': 'The End'
    },
    'letters_group3': {
        'Tier': 'Tier 1: Foundations',
        'Focus': 'n, o, h, d',
        'Cover': 'Letter Sounds: N, O, H, D',
        'Story1': 'N says /n/ as in nut and net.',
        'Story2': 'O says /o/ as in octopus and on.',
        'Story3': 'H says /h/ as in hat and hen.',
        'Story4': 'D says /d/ as in dog and den.',
        'Story5': 'Blend them together: h-o-t -> hot.',
        'Story6': 'Blend them together: d-o-t -> dot.',
        'TheEnd': 'The End'
    },
    'letters_group4': {
        'Tier': 'Tier 1: Foundations',
        'Focus': 'g, l, e, p',
        'Cover': 'Letter Sounds: G, L, E, P',
        'Story1': 'G says /g/ as in gum and gas.',
        'Story2': 'L says /l/ as in log and leg.',
        'Story3': 'E says /e/ as in egg and elephant.',
        'Story4': 'P says /p/ as in pig and pot.',
        'Story5': 'Blend them together: p-e-t -> pet.',
        'Story6': 'Blend them together: l-e-g -> leg.',
        'TheEnd': 'The End'
    },
    'letters_group5': {
        'Tier': 'Tier 1: Foundations',
        'Focus': 'r, u, j, k',
        'Cover': 'Letter Sounds: R, U, J, K',
        'Story1': 'R says /r/ as in red and rug.',
        'Story2': 'U says /u/ as in umbrella and up.',
        'Story3': 'J says /j/ as in jam and jug.',
        'Story4': 'K says /k/ as in kid and kit.',
        'Story5': 'Blend them together: r-u-n -> run.',
        'Story6': 'Blend them together: j-u-g -> jug.',
        'TheEnd': 'The End'
    },
    'letters_group6': {
        'Tier': 'Tier 1: Foundations',
        'Focus': 'w, y, x, q, z, v',
        'Cover': 'Letter Sounds: W, Y, X, Q, Z, V',
        'Story1': 'W says /w/ as in wig and wet.',
        'Story2': 'Y says /y/ as in yak and yes.',
        'Story3': 'V says /v/ as in van and vet.',
        'Story4': 'Z says /z/ as in zip and zoo.',
        'Story5': 'X says /ks/ as in box and fox.',
        'Story6': 'Q and U say /kw/ as in quick.',
        'TheEnd': 'The End'
    }
};

// ============================================================================
// TIER 2: CVC Words & Closed Syllables (Short Vowels, Levels 1–6)
// ============================================================================
const learnToReadBooks = {
    // Level 1: Short A
    'fat_cat': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short a (-at)',
        'Cover': 'The Fat Cat',
        'Story1': 'A fat cat sat on a mat.',
        'Story2': 'The fat cat had a nap.',
        'Story3': 'A rat ran to the mat.',
        'Story4': 'The rat sat on the fat cat!',
        'Story5': 'The cat said, "Get off, rat!"',
        'Story6': 'The rat ran and sat in a hat.',
        'TheEnd': 'The End'
    },
    'dan_and_fan': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short a (-an)',
        'Cover': 'Dan and the Fan',
        'Story1': 'Dan has a big tan van.',
        'Story2': 'Dan ran to get a pan.',
        'Story3': 'The hot sun was on Dan.',
        'Story4': 'Dan got a big red fan.',
        'Story5': 'The fan is on. Dan is not hot!',
        'Story6': 'Dan sat by the fan in the van.',
        'TheEnd': 'The End'
    },
    'sam_and_jam': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short a (-am)',
        'Cover': 'Sam and the Jam',
        'Story1': 'Sam is a big ram.',
        'Story2': 'Sam has a pot of red jam.',
        'Story3': 'Sam had jam on a yam.',
        'Story4': 'He had jam on a bit of ham.',
        'Story5': 'Sam said, "Yum, yum, jam!"',
        'Story6': 'Sam has jam on his lip.',
        'TheEnd': 'The End'
    },
    'max_and_cap': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short a (-ap, -ax)',
        'Cover': 'Max and His Cap',
        'Story1': 'Max the cat has a red cap.',
        'Story2': 'Max sat on a big lap.',
        'Story3': 'Max had a cat nap.',
        'Story4': 'Tap, tap, tap! A bug is on his cap.',
        'Story5': 'Max got up. "Get off my cap, bug!"',
        'Story6': 'The bug ran. Max had a nap.',
        'TheEnd': 'The End'
    },
    'tag_and_bag': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short a (-ag)',
        'Cover': 'Tag and the Bag',
        'Story1': 'Tag is a big pup.',
        'Story2': 'Tag has a red tag.',
        'Story3': 'Tag got a big tan bag.',
        'Story4': 'In the bag was a rag.',
        'Story5': 'Tag can tug the rag. Wag, wag, wag!',
        'Story6': 'Tag had a nap on the bag.',
        'TheEnd': 'The End'
    },

    // Level 2: Short E
    'red_hen': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short e (-en)',
        'Cover': 'The Red Hen',
        'Story1': 'A red hen has a pen.',
        'Story2': 'Ten hens sit in the pen.',
        'Story3': 'A big pig is at the pen.',
        'Story4': '"Can I get in?" said the pig.',
        'Story5': '"Yes, yes!" said the red hen.',
        'Story6': 'Ten hens and a pig sit in the pen.',
        'TheEnd': 'The End'
    },
    'ben_and_ted': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short e (-ed)',
        'Cover': 'Ben and Ted',
        'Story1': 'Ben has a red bed.',
        'Story2': 'Ted has a red bed.',
        'Story3': 'Ben fed Ted a hot bun.',
        'Story4': 'Ted fed Ben a fig.',
        'Story5': 'Ben led Ted up the hill.',
        'Story6': 'Ben and Ted got in bed.',
        'TheEnd': 'The End'
    },
    'wet_pet': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short e (-et)',
        'Cover': 'The Wet Pet',
        'Story1': 'Meg has a pet pup.',
        'Story2': 'The pup got wet in a net.',
        'Story3': 'Meg said, "You are a wet pet!"',
        'Story4': 'Jen let Meg get a mat.',
        'Story5': 'Meg set the wet pet on the mat.',
        'Story6': 'The pet sat in the sun. He is not wet!',
        'TheEnd': 'The End'
    },
    'peg_and_egg': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short e (-eg)',
        'Cover': 'Peg and the Egg',
        'Story1': 'Peg has a red hen.',
        'Story2': 'The hen has a big egg.',
        'Story3': 'Rex the dog can sit and beg.',
        'Story4': '"Can I get the egg?" begs Rex.',
        'Story5': '"No, Rex! Get to bed!"',
        'Story6': 'Peg had the egg on a bun.',
        'TheEnd': 'The End'
    },

    // Level 3: Short I
    'pig_with_wig': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short i (-ig)',
        'Cover': 'The Pig in a Wig',
        'Story1': 'A pig has a big wig.',
        'Story2': 'The pig can jig in his wig.',
        'Story3': 'The pig can dig a big pit.',
        'Story4': 'He sat in the pit.',
        'Story5': 'He had a fig. Yum!',
        'Story6': 'What a big pig in a big wig!',
        'TheEnd': 'The End'
    },
    'tim_and_fin': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short i (-in)',
        'Cover': 'Tim and the Fin',
        'Story1': 'Tim has a tin bin.',
        'Story2': 'In the bin is a red pin.',
        'Story3': 'Up pops a cod. It has a big fin.',
        'Story4': '"Can I win the pin?" said the cod.',
        'Story5': 'The cod did a big hop. Up, up, up!',
        'Story6': '"You win!" said Tim. The cod got the pin.',
        'TheEnd': 'The End'
    },
    'pip_the_pup': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short i (-ip)',
        'Cover': 'Pip the Pup',
        'Story1': 'Pip is a pup.',
        'Story2': 'Pip has a cup. Pip can sip.',
        'Story3': 'Pip can dip in a tub.',
        'Story4': 'Pip can zip up a hill.',
        'Story5': 'Pip got mud on his lip.',
        'Story6': 'Pip had a nap. Pip is a fun pup!',
        'TheEnd': 'The End'
    },
    'kid_and_lid': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short i (-id, -it)',
        'Cover': 'The Kid and the Lid',
        'Story1': 'A kid has a tin lid.',
        'Story2': 'The kid ran and hid.',
        'Story3': 'He hid in a big box.',
        'Story4': 'He set the lid on top. Can he fit?',
        'Story5': 'Pop! Up got the lid.',
        'Story6': '"It is me! I hid in the box!" said the kid.',
        'TheEnd': 'The End'
    },

    // Level 4: Short O
    'frog_on_log': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short o (-og)',
        'Cover': 'A Hog on a Log',
        'Story1': 'A hog sat on a log in the fog.',
        'Story2': 'Up ran a dog on a jog.',
        'Story3': '"Can I sit on the log?" said the dog.',
        'Story4': '"No! It is my log!" said the hog.',
        'Story5': 'The dog had to sit in the wet bog.',
        'Story6': '"Hop up, dog!" said the hog. "It is a big log!"',
        'TheEnd': 'The End'
    },
    'pop_and_mop': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short o (-op)',
        'Cover': 'Pop and the Mop',
        'Story1': 'Pop has a big wet mop.',
        'Story2': 'Pop can mop, mop, mop.',
        'Story3': 'A pot on top fell. Pop!',
        'Story4': 'Hot jam got on the rug.',
        'Story5': '"Hop to it!" said Pop. He got his mop.',
        'Story6': 'Mop, mop, mop. The rug is not a mess!',
        'TheEnd': 'The End'
    },
    'dot_and_pot': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short o (-ot, -ox)',
        'Cover': 'Dot and the Pot',
        'Story1': 'Dot the fox has a pot.',
        'Story2': 'The pot is hot.',
        'Story3': 'Dot set the pot on a box.',
        'Story4': 'Dot got a lot of figs.',
        'Story5': 'The figs sat in the hot pot.',
        'Story6': 'Dot and Rex the ox had a lot. Yum!',
        'TheEnd': 'The End'
    },

    // Level 5: Short U
    'bug_in_rug': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short u (-ug)',
        'Cover': 'A Bug in a Rug',
        'Story1': 'A bug is in a rug.',
        'Story2': 'The bug has a mug and a jug.',
        'Story3': 'A pup sat on the rug. Tug, tug!',
        'Story4': '"Get off! It is my rug!" said the bug.',
        'Story5': 'The pup and the bug had a hug.',
        'Story6': 'The bug and the pup sit on the rug.',
        'TheEnd': 'The End'
    },
    'pup_in_sun': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short u (-un, -up)',
        'Cover': 'Pup in the Sun',
        'Story1': 'Pup can run in the sun.',
        'Story2': 'Pup has a hot dog bun.',
        'Story3': 'Pup can sit up and beg.',
        'Story4': 'Pup had a sip from a cup.',
        'Story5': 'Pup had a lot of fun.',
        'Story6': 'Pup had a nap in the hot sun.',
        'TheEnd': 'The End'
    },
    'cub_in_tub': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short u (-ub, -ud)',
        'Cover': 'The Cub in the Tub',
        'Story1': 'A cub is in the mud.',
        'Story2': 'Mud, mud, mud! The cub is a mess.',
        'Story3': 'Mom has a big tub.',
        'Story4': 'The cub got in the tub. Rub, rub, rub!',
        'Story5': 'Mom can rub and rub.',
        'Story6': 'Up got the cub. Is he a mess? No!',
        'TheEnd': 'The End'
    },
    'nut_in_hut': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'Short u (-ut)',
        'Cover': 'The Nut in the Hut',
        'Story1': 'A nut is in a hut.',
        'Story2': 'A rat has the hut. He sits in it.',
        'Story3': 'The rat can not cut the nut.',
        'Story4': 'He hit the nut. Hit, hit, hit!',
        'Story5': 'The nut had a big cut.',
        'Story6': 'Yum! The rat had a nut in his hut.',
        'TheEnd': 'The End'
    },

    // Level 6: Review & Word Family Fun
    'cat_and_rat': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'CVC Mixed Review',
        'Cover': 'The Cat and the Rat',
        'Story1': 'A big cat had a nap.',
        'Story2': 'A fat rat ran by.',
        'Story3': 'The cat got up.',
        'Story4': 'The rat hid in a hat.',
        'Story5': 'The cat sat on the hat!',
        'Story6': 'Up got the rat. He ran to his den!',
        'TheEnd': 'The End'
    },
    'hen_in_pen': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'CVC Mixed Review',
        'Cover': 'The Hen in the Pen',
        'Story1': 'A red hen has a pen.',
        'Story2': 'She met a pig, a pup, and a cat.',
        'Story3': '"Can we sit in the pen?" said the pig.',
        'Story4': '"Yes!" said the hen. "Get in!"',
        'Story5': 'The pig, the pup, and the cat got in.',
        'Story6': 'A hen, a pig, a pup, and a cat! What a fun pen!',
        'TheEnd': 'The End'
    },
    'dog_and_pup': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'CVC Mixed Review',
        'Cover': 'The Dog and the Pup',
        'Story1': 'A big dog got up.',
        'Story2': 'He had a sip from a cup.',
        'Story3': 'He has a pup. "Get up, pup!"',
        'Story4': 'The pup got up.',
        'Story5': 'The dog and the pup ran up a hill.',
        'Story6': 'At the top, the dog and the pup sat. Not a bad run!',
        'TheEnd': 'The End'
    },
    'six_little_bugs': {
        'Tier': 'Tier 2: CVC Short Vowels',
        'Focus': 'CVC Mixed Review',
        'Cover': 'Six Big Bugs',
        'Story1': 'Six big bugs sat on a log.',
        'Story2': 'One bug had a red wig.',
        'Story3': 'Two bugs did a jig.',
        'Story4': 'Six bugs dug in the mud.',
        'Story5': 'Six bugs had a fig. Yum!',
        'Story6': 'Six big bugs had a nap on the log.',
        'TheEnd': 'The End'
    }
};

const rhymingBooks = learnToReadBooks;

// ============================================================================
// TIER 3: Blends & Digraphs (Consonant Clusters & Multiletter Phonograms)
// ============================================================================
const blendsAndSegmentsBooks = {
    // L-Blends
    'bl_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial L-Blend (bl-)',
        'Cover': 'The Blue Blob (bl-)',
        'Story1': 'A blue blob blows bubbles.',
        'Story2': 'The bubbles are big and blue.',
        'Story3': 'The blob is blissful.',
        'Story4': 'He blows bubbles all day.',
        'Story5': 'A black bird flies by.',
        'Story6': 'The bird is blocked by the bubbles.',
        'TheEnd': 'The End'
    },
    'cl_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial L-Blend (cl-)',
        'Cover': 'The Clever Clown (cl-)',
        'Story1': 'A clown has a big clock.',
        'Story2': 'The clock clicks and clacks.',
        'Story3': 'The clown is clever.',
        'Story4': 'He climbs up a cloud.',
        'Story5': 'He cleans the big clock.',
        'Story6': 'The clock is sparkling clean.',
        'TheEnd': 'The End'
    },
    'fl_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial L-Blend (fl-)',
        'Cover': 'The Flying Flag (fl-)',
        'Story1': 'A flag is on the floor.',
        'Story2': 'It is flat and flimsy.',
        'Story3': 'A friendly fly flies by.',
        'Story4': 'The fly is flamboyant.',
        'Story5': 'He flaps his little wings.',
        'Story6': 'The flag flutters in the air.',
        'TheEnd': 'The End'
    },
    'gl_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial L-Blend (gl-)',
        'Cover': 'The Glad Gladiator (gl-)',
        'Story1': 'A glad gladiator gleams.',
        'Story2': 'His golden armor is glorious.',
        'Story3': 'He wears glass goggles.',
        'Story4': 'He glows in the gloom.',
        'Story5': 'He is glad to be a gladiator.',
        'Story6': 'He gives a glorious greeting.',
        'TheEnd': 'The End'
    },
    'pl_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial L-Blend (pl-)',
        'Cover': 'The Playful Puppy (pl-)',
        'Story1': 'A playful puppy plays.',
        'Story2': 'He has a clever plan.',
        'Story3': 'He wants to plant a plum.',
        'Story4': 'He puts the plum in a pot.',
        'Story5': 'The plant is pleased.',
        'Story6': 'The puppy is proud and playful.',
        'TheEnd': 'The End'
    },
    'sl_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial L-Blend (sl-)',
        'Cover': 'The Slimy Slug (sl-)',
        'Story1': 'A slimy slug slides along.',
        'Story2': 'He is very slow.',
        'Story3': 'He slides on a smooth slide.',
        'Story4': 'He is a sleepy slug.',
        'Story5': 'He sleeps on a slice of slime.',
        'Story6': 'He is a slug in slumber.',
        'TheEnd': 'The End'
    },

    // R-Blends
    'br_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (br-)',
        'Cover': 'The Brave Brown Bear (br-)',
        'Story1': 'A brave brown bear brings berries.',
        'Story2': 'The berries are bright red.',
        'Story3': 'The bear is brilliant and brave.',
        'Story4': 'He brings berries to his brother.',
        'Story5': 'His brother breaks into a smile.',
        'Story6': 'They share breakfast together.',
        'TheEnd': 'The End'
    },
    'cr_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (cr-)',
        'Cover': 'The Crab and the Crow (cr-)',
        'Story1': 'A crab crawls on the crisp sand.',
        'Story2': 'A crow caws from a crown tree.',
        'Story3': 'The crab is very creative.',
        'Story4': 'He creates a castle in the sand.',
        'Story5': 'The crow gives a loud cry.',
        'Story6': 'The crab crosses to the creek.',
        'TheEnd': 'The End'
    },
    'dr_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (dr-)',
        'Cover': 'The Drum in the Drizzle (dr-)',
        'Story1': 'A drum gets wet in the drizzle.',
        'Story2': 'The drum dreams of being dry.',
        'Story3': 'A friendly dragon drops by.',
        'Story4': 'The dragon is dramatic.',
        'Story5': 'He dries the drum with his breath.',
        'Story6': 'The dry drum plays "drum-drum-drum".',
        'TheEnd': 'The End'
    },
    'fr_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (fr-)',
        'Cover': 'The Frog with a Friend (fr-)',
        'Story1': 'A frog has a friendly friend.',
        'Story2': 'The friend is a fruit fly.',
        'Story3': 'They are frequent friends.',
        'Story4': 'They frolic in the fresh flowers.',
        'Story5': 'They are free in the forest.',
        'Story6': 'They are friends forever.',
        'TheEnd': 'The End'
    },
    'gr_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (gr-)',
        'Cover': 'The Great Green Grape (gr-)',
        'Story1': 'A great green grape grows.',
        'Story2': 'The grape is grand and green.',
        'Story3': 'A grasshopper greets the grape.',
        'Story4': 'He grabs the green grass.',
        'Story5': 'The grape grows greater every day.',
        'Story6': 'It is a truly great green grape.',
        'TheEnd': 'The End'
    },
    'pr_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (pr-)',
        'Cover': 'The Proud Prince (pr-)',
        'Story1': 'A proud prince has a prize.',
        'Story2': 'The prize is a pretty pretzel.',
        'Story3': 'The prince is prepared to prance.',
        'Story4': 'He practices his royal prance.',
        'Story5': 'He is a true prince pro.',
        'Story6': 'He is proud of his prize.',
        'TheEnd': 'The End'
    },
    'tr_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial R-Blend (tr-)',
        'Cover': 'The Train on the Track (tr-)',
        'Story1': 'A train travels on the track.',
        'Story2': 'The train carries a treasure trunk.',
        'Story3': 'The train moves through tall trees.',
        'Story4': 'The track goes over a trail.',
        'Story5': 'The train trips along true and fast.',
        'Story6': 'What a terrific train trip!',
        'TheEnd': 'The End'
    },

    // S-Blends
    'sk_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial S-Blend (sk-)',
        'Cover': 'The Skilled Skunk (sk-)',
        'Story1': 'A skilled skunk can skate.',
        'Story2': 'He has a swift skateboard.',
        'Story3': 'He can do a skip in the sky.',
        'Story4': 'He is a skilled skater.',
        'Story5': 'He skims past the school.',
        'Story6': 'Look at the skilled skunk skate!',
        'TheEnd': 'The End'
    },
    'sm_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial S-Blend (sm-)',
        'Cover': 'The Small Snail (sm-)',
        'Story1': 'A small snail smiles a smile.',
        'Story2': 'He is smart and smooth.',
        'Story3': 'He smells a small sweet flower.',
        'Story4': 'The flower gives a small smell.',
        'Story5': 'He makes a small smart sound.',
        'Story6': 'He is a sweet, small snail.',
        'TheEnd': 'The End'
    },
    'sn_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial S-Blend (sn-)',
        'Cover': 'The Sneaky Snake (sn-)',
        'Story1': 'A sneaky snake snacks on seeds.',
        'Story2': 'He has a snack in the snow.',
        'Story3': 'He sneaks past a little snail.',
        'Story4': 'The snake gives a tiny snort.',
        'Story5': 'The snail snaps a twig.',
        'Story6': 'The sneaky snake snoozes snug.',
        'TheEnd': 'The End'
    },
    'sp_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial S-Blend (sp-)',
        'Cover': 'The Sporty Spider (sp-)',
        'Story1': 'A sporty spider spins a web.',
        'Story2': 'He has a special spot.',
        'Story3': 'He is a speedy, sporty spider.',
        'Story4': 'He can spin with great speed.',
        'Story5': 'He spots a speck of dust.',
        'Story6': 'He is a super, speedy spider.',
        'TheEnd': 'The End'
    },
    'st_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial S-Blend (st-)',
        'Cover': 'The Star on the Stage (st-)',
        'Story1': 'A star stands on the stage.',
        'Story2': 'She has a sturdy staff.',
        'Story3': 'She steps into the spotlight.',
        'Story4': 'She stands still as a statue.',
        'Story5': 'She sings a stunning song.',
        'Story6': 'She is the star of the stage.',
        'TheEnd': 'The End'
    },
    'sw_blend': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Initial S-Blend (sw-)',
        'Cover': 'The Sweet Swan (sw-)',
        'Story1': 'A sweet swan swims swiftly.',
        'Story2': 'She swims in the sweet swamp.',
        'Story3': 'She sweeps her wings so wide.',
        'Story4': 'She swoops down from the sky.',
        'Story5': 'She swims with gentle grace.',
        'Story6': 'Sweet swan, swim along!',
        'TheEnd': 'The End'
    },

    // Digraphs & Segments
    'ch_segment': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Digraph (ch-)',
        'Cover': 'The Chick on the Bench (ch-)',
        'Story1': 'A cheerful chick sits on a bench.',
        'Story2': 'He eats a cherry for lunch.',
        'Story3': 'He is cheerful and chubby.',
        'Story4': 'He chirps a happy tune.',
        'Story5': 'A child comes to watch the chick.',
        'Story6': 'The child is charmed by the chick.',
        'TheEnd': 'The End'
    },
    'sh_segment': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Digraph (sh-)',
        'Cover': 'The Sheep on the Jeep (sh-)',
        'Story1': 'A shiny sheep is on a jeep.',
        'Story2': 'She has a shiny sea shell.',
        'Story3': 'She shows the shell to a shark.',
        'Story4': 'The shark is shocked by the shell.',
        'Story5': 'He has never seen such a shell.',
        'Story6': 'The shy sheep shares her shell.',
        'TheEnd': 'The End'
    },
    'th_segment': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Digraph (th-)',
        'Cover': 'The Thing on the Thorn (th-)',
        'Story1': 'A little thing is on a thorn.',
        'Story2': 'It is thin and thankful.',
        'Story3': 'It is a thirsty moth.',
        'Story4': 'The moth thinks of a drink.',
        'Story5': 'He thanks the thorny bush.',
        'Story6': 'He is a thoughtful moth.',
        'TheEnd': 'The End'
    },
    'wh_segment': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Digraph (wh-)',
        'Cover': 'The White Whale (wh-)',
        'Story1': 'A white whale swims in the waves.',
        'Story2': 'The whale makes a quiet whisper.',
        'Story3': 'He whistles a wonderful song.',
        'Story4': 'Where does the white whale go?',
        'Story5': 'He swims wherever he wishes.',
        'Story6': 'What a wonderful white whale!',
        'TheEnd': 'The End'
    },
    'ck_segment': {
        'Tier': 'Tier 3: Blends & Digraphs',
        'Focus': 'Final Digraph (-ck)',
        'Cover': 'The Duck on the Rock (-ck)',
        'Story1': 'A black duck sat on a rock.',
        'Story2': 'He heard a ticking clock.',
        'Story3': 'He put on a warm sock.',
        'Story4': 'He went down to the dock.',
        'Story5': 'He gave the door a knock.',
        'Story6': 'Quick duck on the rock!',
        'TheEnd': 'The End'
    }
};

// ============================================================================
// TIER 4: Advanced Phonics (VCe Silent-E, Vowel Teams, Bossy R, Diphthongs)
// ============================================================================
const advancedPhonicsBooks = {
    // VCe / Silent E (Magic E)
    'cake_by_lake': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Silent E (a_e)',
        'Cover': 'The Cake by the Lake',
        'Story1': 'A snake sat by the wide blue lake.',
        'Story2': 'He saw a sweet cake to bake.',
        'Story3': 'He made a brave dash to take.',
        'Story4': 'He made a silly mistake.',
        'Story5': 'The cake was made for baby Jake.',
        'Story6': 'What a funny cake by the lake!',
        'TheEnd': 'The End'
    },
    'bike_and_hike': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Silent E (i_e)',
        'Cover': "Mike's Bike Hike",
        'Story1': 'Mike went on a five-mile hike.',
        'Story2': 'He rode on his shiny white bike.',
        'Story3': 'He saw a cute dog named Spike.',
        'Story4': 'They rode up the mountain pike.',
        'Story5': 'They both smiled alike.',
        'Story6': 'What a fine bike hike for Mike!',
        'TheEnd': 'The End'
    },
    'mole_in_hole': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Silent E (o_e)',
        'Cover': 'The Mole in the Hole',
        'Story1': 'A mole lived inside his home hole.',
        'Story2': 'He went on a sunny stroll.',
        'Story3': 'He wore a red coat like a stole.',
        'Story4': 'He ate sweet berries in a bowl.',
        'Story5': 'He was a happy gentle soul.',
        'Story6': 'What a funny little mole!',
        'TheEnd': 'The End'
    },
    'mule_and_flute': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Silent E (u_e)',
        'Cover': 'The Mule with a Flute',
        'Story1': 'A mule had a shiny silver flute.',
        'Story2': 'The mule was very cute.',
        'Story3': 'He played a merry tune on his flute.',
        'Story4': 'He wore a dapper brown suit.',
        'Story5': 'He ate a bite of juicy fruit.',
        'Story6': 'What a musical little mule!',
        'TheEnd': 'The End'
    },
    'pete_the_athlete': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Silent E (e_e)',
        'Cover': 'Pete the Athlete',
        'Story1': 'Pete ran down the long street.',
        'Story2': 'He wore clean shoes on his feet.',
        'Story3': 'He competed in the summer meet.',
        'Story4': 'He did not concede defeat.',
        'Story5': 'He won the race complete.',
        'Story6': 'What an athlete named Pete!',
        'TheEnd': 'The End'
    },

    // Vowel Teams
    'rain_on_train': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Vowel Teams (ai, ay)',
        'Cover': 'The Rain on the Train',
        'Story1': 'Gray rain fell on the train.',
        'Story2': 'The train sped across the plain.',
        'Story3': 'A snail looked through the glass pane.',
        'Story4': 'He saw the conductor hold his cane.',
        'Story5': 'The train did not complain.',
        'Story6': 'Through the storm sped the train.',
        'TheEnd': 'The End'
    },
    'bee_in_tree': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Vowel Teams (ee, ea)',
        'Cover': 'The Bee in the Tree',
        'Story1': 'A queen bee lived in a green tree.',
        'Story2': 'She flew over the deep blue sea.',
        'Story3': 'She drank sweet nectar with glee.',
        'Story4': 'She sat on a blooming sweet pea.',
        'Story5': 'She was as happy as could be.',
        'Story6': 'Buzz along, sweet queen bee!',
        'TheEnd': 'The End'
    },
    'boat_and_goat': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Vowel Teams (oa, oe)',
        'Cover': 'The Goat on the Boat',
        'Story1': 'A goat wore a yellow rain coat.',
        'Story2': 'He sailed on a sturdy wooden boat.',
        'Story3': 'He made the little boat float.',
        'Story4': 'He threw a tiny wooden float.',
        'Story5': 'He smiled across the ocean moat.',
        'Story6': 'Sailing high was the happy goat!',
        'TheEnd': 'The End'
    },
    'night_in_flight': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Vowel Teams (igh, ie)',
        'Cover': 'The Kite in Flight',
        'Story1': 'A bright kite flew high at night.',
        'Story2': 'It reached a great starry height.',
        'Story3': 'The full moon was shining bright.',
        'Story4': 'The kite held on tight in flight.',
        'Story5': 'It was a truly pretty sight.',
        'Story6': 'High above in the calm night.',
        'TheEnd': 'The End'
    },
    'pie_and_tie': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Vowel Teams (ie, igh)',
        'Cover': 'The Pie with a Tie',
        'Story1': 'A crow flew high in the sky.',
        'Story2': 'He wore a bright red neck tie.',
        'Story3': 'He saw a fresh apple pie.',
        'Story4': 'He gave a joyful little cry.',
        'Story5': 'He said, "Oh my, what a pie!"',
        'Story6': 'And he ate the sweet apple pie.',
        'TheEnd': 'The End'
    },

    // R-Controlled Vowels ("Bossy R")
    'star_in_car': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'R-Controlled (ar)',
        'Cover': 'The Star in the Car',
        'Story1': 'A little star traveled far.',
        'Story2': 'He sat inside a speedy car.',
        'Story3': 'He drove past a glass jar.',
        'Story4': 'He played a song on his guitar.',
        'Story5': 'He drove under a cedar bar.',
        'Story6': 'Shine on, little driving star!',
        'TheEnd': 'The End'
    },
    'bird_and_fern': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'R-Controlled (er, ir, ur)',
        'Cover': 'The Bird on the Fern',
        'Story1': 'A chirping bird sat on a green fern.',
        'Story2': 'He watched the water wheel turn.',
        'Story3': 'He had a lot of things to learn.',
        'Story4': 'He found a sweet berry in return.',
        'Story5': 'He perched on an old stone urn.',
        'Story6': 'Sing your song, bird on the fern!',
        'TheEnd': 'The End'
    },
    'corn_on_horn': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'R-Controlled (or, ore)',
        'Cover': 'The Corn on the Horn',
        'Story1': 'A goat woke early in the morn.',
        'Story2': 'He found a yellow ear of corn.',
        'Story3': 'A ribbon was on his curled horn.',
        'Story4': 'He ran past the prickly thorn.',
        'Story5': 'A brand new sunny day was born.',
        'Story6': 'Enjoy your tasty yellow corn!',
        'TheEnd': 'The End'
    },
    'turtle_in_surf': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'R-Controlled (ur, er)',
        'Cover': 'The Turtle in the Surf',
        'Story1': 'A green turtle swam in the surf.',
        'Story2': 'He crawled up on the sandy turf.',
        'Story3': 'He met a gentle ocean smurf.',
        'Story4': 'He swam with great power and mirth.',
        'Story5': 'He loved the ocean on the Earth.',
        'Story6': 'Swim safe in the rolling surf!',
        'TheEnd': 'The End'
    },

    // Diphthongs & Variant Vowels
    'coin_in_soil': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Diphthong (oi, oy)',
        'Cover': 'The Coin in the Soil',
        'Story1': 'A joyful boy dug in the moist soil.',
        'Story2': 'He found a coin wrapped in foil.',
        'Story3': 'He worked with care and toil.',
        'Story4': 'He placed the coin near the olive oil.',
        'Story5': 'He jumped with joy and a coil.',
        'Story6': 'What a treasure in the soil!',
        'TheEnd': 'The End'
    },
    'cloud_and_mouse': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Diphthong (ou, ow)',
        'Cover': 'The Mouse in the Cloud',
        'Story1': 'A little brown mouse sat in a house.',
        'Story2': 'Outside, dark clouds gathered loud.',
        'Story3': 'The mouse looked up at the crowd.',
        'Story4': 'He wore a coat and stood proud.',
        'Story5': 'He shouted with a voice so loud.',
        'Story6': 'Look at the great silver cloud!',
        'TheEnd': 'The End'
    },
    'hawk_in_dawn': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Variant Vowel (au, aw)',
        'Cover': 'The Hawk at Dawn',
        'Story1': 'A hawk flew over the green lawn.',
        'Story2': 'He woke up early at the dawn.',
        'Story3': 'He saw a baby deer fawn.',
        'Story4': 'He saw a line neatly drawn.',
        'Story5': 'He gave a gentle morning yawn.',
        'Story6': 'Fly high, hawk of the dawn!',
        'TheEnd': 'The End'
    },
    'moon_and_spoon': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Variant Vowel (oo, ew)',
        'Cover': 'The Moon and the Spoon',
        'Story1': 'A silver spoon looked at the moon.',
        'Story2': 'He hummed a sleepy evening tune.',
        'Story3': 'The night breeze blew like a monsoon.',
        'Story4': 'The stars lit up the calm lagoon.',
        'Story5': 'Morning light would come soon.',
        'Story6': 'Goodnight, glowing silver moon!',
        'TheEnd': 'The End'
    },
    'cook_and_book': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Variant Vowel (short oo)',
        'Cover': 'The Cook and the Book',
        'Story1': 'A cook sat in a cozy nook.',
        'Story2': 'He read a special wooden book.',
        'Story3': 'He went to fetch water from the brook.',
        'Story4': 'He caught a fish upon a hook.',
        'Story5': 'He gave the recipe a look.',
        'Story6': 'What a smart and cheerful cook!',
        'TheEnd': 'The End'
    },

    // Multisyllabic & Suffixes
    'helpful_rabbit': {
        'Tier': 'Tier 4: VCe & Vowel Teams',
        'Focus': 'Suffixes & Compounds (-ful, -ing)',
        'Cover': 'The Helpful Rabbit',
        'Story1': 'A helpful rabbit lived in the woods.',
        'Story2': 'He shared all his baked goods.',
        'Story3': 'He was jumping over stepping stones.',
        'Story4': 'He helped squirrels with pinecones.',
        'Story5': 'He planted seeds in the sunlit garden.',
        'Story6': 'He was the most helpful little friend.',
        'TheEnd': 'The End'
    },
    // Learning Folk decodable review books (checked against the Sound Studio sequence)
    'lf_lake_day': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: a_e, ai, ay",
        'Cover': "A Day at the Lake",
        'Story1': "Jake and Kay go to the lake.",
        'Story2': "They play in the waves all day.",
        'Story3': "A snail is on a gray stone.",
        'Story4': "Then the rain came.",
        'Story5': "Jake and Kay wait in the cave.",
        'Story6': "They made a game in the cave!",
        'TheEnd': "The End"
    },
    'lf_bright_kite': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: i_e, igh, y",
        'Cover': "Mike's Bright Kite",
        'Story1': "Mike has a bright kite.",
        'Story2': "He likes to fly it by the pines.",
        'Story3': "The kite went up high in the sky.",
        'Story4': "Why is it so high?",
        'Story5': "At night, Mike rode his bike home.",
        'Story6': "What a fine time!",
        'TheEnd': "The End"
    },
    'lf_rose_goat': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: o_e, oa, ow",
        'Cover': "Rose and the Goat",
        'Story1': "Rose has a goat. Its name is Bo.",
        'Story2': "Bo can go slow on the road.",
        'Story3': "Bo ate the rope!",
        'Story4': "Bo ate a bowl of oats.",
        'Story5': "Rose and Bo float in a boat.",
        'Story6': "Bo is home at last.",
        'TheEnd': "The End"
    },
    'lf_green_sheep': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: ee, ea, he, she, we",
        'Cover': "Three Green Sheep",
        'Story1': "We see three green sheep.",
        'Story2': "The sheep eat by the stream.",
        'Story3': "She feeds them a treat.",
        'Story4': "He sweeps the seat clean.",
        'Story5': "The sheep sleep in a heap.",
        'Story6': "We need to be still.",
        'TheEnd': "The End"
    },
    'lf_dark_farm': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: ar, or",
        'Cover': "Dark on the Farm",
        'Story1': "It is dark on the farm.",
        'Story2': "A big storm hits the farm.",
        'Story3': "The horse is in the barn.",
        'Story4': "The pig is in the yard.",
        'Story5': "Mark shuts the barn door.",
        'Story6': "By dawn, the storm is past.",
        'TheEnd': "The End"
    },
    'lf_girl_bird': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: er, ir, ur",
        'Cover': "The Girl and the Bird",
        'Story1': "A girl sat on the curb.",
        'Story2': "She saw a bird in the dirt.",
        'Story3': "The bird had a hurt wing.",
        'Story4': "The girl gave the bird a worm.",
        'Story5': "The bird got firm on its feet.",
        'Story6': "Then it went up, up, up!",
        'TheEnd': "The End"
    },
    'lf_moon_room': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: oo (moon, book)",
        'Cover': "The Moon and the Book",
        'Story1': "Look at the moon!",
        'Story2': "It is cool in my room.",
        'Story3': "I took a good book to bed.",
        'Story4': "The book has a moon in it.",
        'Story5': "I look at it with my mom.",
        'Story6': "Soon we will sleep.",
        'TheEnd': "The End"
    },
    'lf_loud_cow': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: ou, ow",
        'Cover': "The Loud Brown Cow",
        'Story1': "A brown cow is in town.",
        'Story2': "It is so loud! Moo, moo!",
        'Story3': "The cow trots round and round.",
        'Story4': "Now it sits down on the ground.",
        'Story5': "A crowd stands by the cow.",
        'Story6': "How proud the cow is!",
        'TheEnd': "The End"
    },
    'lf_roy_coin': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: oi, oy",
        'Cover': "The Boy and the Coin",
        'Story1': "Roy is a boy with a toy.",
        'Story2': "He digs in the soil.",
        'Story3': "He spots a coin!",
        'Story4': "Roy points at the coin.",
        'Story5': "His mom said, 'Join me!'",
        'Story6': "They drop the coin in a jar.",
        'TheEnd': "The End"
    },
    'lf_hawk_lawn': {
        'Tier': "Tier 4: VCe & Vowel Teams",
        'Focus': "Review: aw, au",
        'Cover': "The Hawk on the Lawn",
        'Story1': "At dawn, Paul saw a hawk.",
        'Story2': "The hawk sat on the lawn.",
        'Story3': "It had big claws.",
        'Story4': "Paul can draw the hawk.",
        'Story5': "The hawk gave a yawn.",
        'Story6': "Then it was off to its nest.",
        'TheEnd': "The End"
    }
};

// ============================================================================
// TIER 5 / SUPPLEMENT: Find It, Draw It (Interactive Fine Motor & Vocabulary)
// ============================================================================
const findItDrawItBooks = {
    'outside_nature': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Nature Vocabulary (Pairs with Tier 1 & 2)',
        'Cover': 'Find It, Draw It: Nature Trail',
        'Story1': 'Find a green leaf and draw its shape.',
        'Story2': 'Find a tall tree and draw its trunk.',
        'Story3': 'Find a small rock and draw its texture.',
        'Story4': 'Find a pretty flower and draw its petals.',
        'Story5': 'Find a patch of green grass and draw it.',
        'Story6': 'Find a pinecone and draw its scales.',
        'TheEnd': 'The End'
    },
    'sky_weather': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Weather Vocabulary (Pairs with Tier 2 & 4)',
        'Cover': 'Find It, Draw It: Sky & Weather',
        'Story1': 'Look up! Find the bright sun and draw it.',
        'Story2': 'Find a fluffy cloud and draw its shape.',
        'Story3': 'Draw a raindrop falling from the sky.',
        'Story4': 'Draw a bright colorful rainbow arc.',
        'Story5': 'Draw a twinkling night star.',
        'Story6': 'Draw a glowing crescent moon.',
        'TheEnd': 'The End'
    },
    'neighborhood': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Community Vocabulary (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: On Our Street',
        'Story1': 'Find a parked car and draw its wheels.',
        'Story2': 'Find a bicycle and draw the handlebars.',
        'Story3': 'Find a sidewalk line and draw a path.',
        'Story4': 'Find a neighborhood sign and draw it.',
        'Story5': 'Find a street light and draw its bulb.',
        'Story6': 'Find a front door and draw the handle.',
        'TheEnd': 'The End'
    },
    'water_world': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Water Vocabulary (Pairs with Tier 3 & 4)',
        'Cover': 'Find It, Draw It: Water & Splash',
        'Story1': 'Find a water drop and draw its ripple.',
        'Story2': 'Find a muddy puddle and draw its splash.',
        'Story3': 'Draw smooth wet dirt on the ground.',
        'Story4': 'Draw raindrops falling on a leaf.',
        'Story5': 'Draw a little fish swimming in water.',
        'Story6': 'Draw a flat green lily pad.',
        'TheEnd': 'The End'
    },
    'backyard_critters': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Animals Vocabulary (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: Backyard Critters',
        'Story1': 'Find a friendly cat and draw its whiskers.',
        'Story2': 'Find a playful dog and draw its floppy ears.',
        'Story3': 'Find a squirrel and draw its bushy tail.',
        'Story4': 'Find a hopping rabbit and draw its nose.',
        'Story5': 'Find a singing bird and draw its wings.',
        'Story6': 'Find a crawling bug and draw its legs.',
        'TheEnd': 'The End'
    },
    'my_closet': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Clothing Vocabulary (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: Clothes & Shoes',
        'Story1': 'Find your favorite hat and draw its brim.',
        'Story2': 'Find a shoe and draw its shoelaces.',
        'Story3': 'Find a sock and draw colorful stripes on it.',
        'Story4': 'Find a shirt and draw the buttons.',
        'Story5': 'Find a pair of pants and draw the pockets.',
        'Story6': 'Find a warm winter coat and draw the zipper.',
        'TheEnd': 'The End'
    },
    'sports_park': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Park Vocabulary (Pairs with Tier 3)',
        'Cover': 'Find It, Draw It: At the Park',
        'Story1': 'Find a bouncy ball and draw its patterns.',
        'Story2': 'Find a baseball bat and draw its handle.',
        'Story3': 'Find a playground swing and draw the chains.',
        'Story4': 'Find a tall slide and draw its curve.',
        'Story5': 'Find a sandbox and draw a sandcastle.',
        'Story6': 'Find a park bench and draw the wooden slats.',
        'TheEnd': 'The End'
    },
    'fruit_stand': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Fruit Vocabulary (Pairs with Tier 4 Vowel Teams)',
        'Cover': 'Find It, Draw It: Fruit Stand',
        'Story1': 'Find a round red apple and draw its stem.',
        'Story2': 'Find a yellow banana and draw its peel.',
        'Story3': 'Find an orange and draw tiny dots on its skin.',
        'Story4': 'Find a grape and draw a bunch of grapes.',
        'Story5': 'Find a sweet strawberry and draw its seeds.',
        'Story6': 'Find a blueberry and draw a fruit bowl.',
        'TheEnd': 'The End'
    },
    'color_hunt': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Colors (Pairs with Tier 1 & 2)',
        'Cover': 'Find It, Draw It: Color Hunt',
        'Story1': 'Find something RED in your room and draw it.',
        'Story2': 'Find something BLUE near you and draw it.',
        'Story3': 'Find something GREEN outside and draw it.',
        'Story4': 'Find something YELLOW and bright and draw it.',
        'Story5': 'Find something ORANGE and draw its shape.',
        'Story6': 'Find something PURPLE and draw its details.',
        'TheEnd': 'The End'
    },
    'counting_fun': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Numbers 1–6 (Pairs with Tier 1)',
        'Cover': 'Find It, Draw It: Count Around You',
        'Story1': 'Find 1 clock on the wall and draw it.',
        'Story2': 'Find 2 shoes by the door and draw them.',
        'Story3': 'Find 3 books on a shelf and draw them.',
        'Story4': 'Find 4 legs on a chair and draw the chair.',
        'Story5': 'Count 5 fingers on your hand and trace them.',
        'Story6': 'Find 6 windows in your house and draw them.',
        'TheEnd': 'The End'
    },
    'alphabet_fun': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Letter Formation A–F (Pairs with Tier 1)',
        'Cover': 'Find It, Draw It: Alphabet Shapes',
        'Story1': 'Draw a capital letter A shaped like a tent.',
        'Story2': 'Draw a letter B with two round bumps.',
        'Story3': 'Draw a curvy letter C like a half moon.',
        'Story4': 'Draw a letter D with a big round belly.',
        'Story5': 'Draw a letter E with three straight arms.',
        'Story6': 'Draw a letter F standing tall and proud.',
        'TheEnd': 'The End'
    },
    'feelings_faces': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Social Emotional (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: Feelings & Faces',
        'Story1': 'Draw a big HAPPY face with a wide smile.',
        'Story2': 'Draw a SAD face with a little tear.',
        'Story3': 'Draw a SURPRISED face with big round eyes.',
        'Story4': 'Draw a SILLY face sticking out its tongue.',
        'Story5': 'Draw a SLEEPY face with eyes closed.',
        'Story6': 'Draw a PROUD face with a happy grin.',
        'TheEnd': 'The End'
    },
    'basic_shapes': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Geometry Shapes (Pairs with Tier 1 & 2)',
        'Cover': 'Find It, Draw It: Finding Shapes',
        'Story1': 'Find a CIRCLE in your home and draw it.',
        'Story2': 'Find a SQUARE with 4 equal sides and draw it.',
        'Story3': 'Find a TRIANGLE with 3 corners and draw it.',
        'Story4': 'Find a long RECTANGLE and draw its outline.',
        'Story5': 'Draw a shining 5-point STAR shape.',
        'Story6': 'Draw a sweet HEART shape.',
        'TheEnd': 'The End'
    },
    'opposites_size': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Adjectives / Opposites (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: Big and Small',
        'Story1': 'Find something BIG and draw it filling the page.',
        'Story2': 'Find something TINY and draw it in the corner.',
        'Story3': 'Find something TALL that reaches up high.',
        'Story4': 'Find something SHORT close to the ground.',
        'Story5': 'Find something LONG like a ribbon or rope.',
        'Story6': 'Find something WIDE like a table or box.',
        'TheEnd': 'The End'
    },
    'sound_hunt': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Auditory & Senses (Pairs with Tier 3 & 4)',
        'Cover': 'Find It, Draw It: Loud & Quiet Sounds',
        'Story1': 'Draw something that makes a LOUD noise.',
        'Story2': 'Draw something that makes a QUIET sound.',
        'Story3': 'Draw a ticking clock going "tick-tock".',
        'Story4': 'Draw a little bird singing a sweet chirp.',
        'Story5': 'Draw a musical bell that rings out clear.',
        'Story6': 'Draw wind whispering through the trees.',
        'TheEnd': 'The End'
    },
    'direction_game': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Spatial Prepositions (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: Positions & Space',
        'Story1': 'Draw an arrow pointing UP to the sky.',
        'Story2': 'Draw an arrow pointing DOWN to the floor.',
        'Story3': 'Draw a toy INSIDE a box.',
        'Story4': 'Draw a ball OUTSIDE next to the box.',
        'Story5': 'Draw a cup ON TOP of a table.',
        'Story6': 'Draw a cat sleeping UNDER a chair.',
        'TheEnd': 'The End'
    },
    'action_moves': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Verbs / Actions (Pairs with Tier 2 & 4)',
        'Cover': 'Find It, Draw It: Action Moves',
        'Story1': 'Draw yourself RUNNING in your sneakers.',
        'Story2': 'Draw yourself JUMPING high in the air.',
        'Story3': 'Draw a pair of feet WALKING on a path.',
        'Story4': 'Draw a funny frog HOPPING over a stone.',
        'Story5': 'Draw a child DANCING to happy music.',
        'Story6': 'Draw hands CLAPPING together with joy.',
        'TheEnd': 'The End'
    },
    'my_kitchen': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Home Objects (Pairs with Tier 2 & 3)',
        'Cover': 'Find It, Draw It: In the Kitchen',
        'Story1': 'Find a spoon and draw its smooth round bowl.',
        'Story2': 'Find a fork and draw its four pointy tines.',
        'Story3': 'Find a favorite cup and draw its handle.',
        'Story4': 'Find a dinner plate and draw tasty food on it.',
        'Story5': 'Find a big pot and draw steam rising up.',
        'Story6': 'Draw a yummy sandwich cut into triangles.',
        'TheEnd': 'The End'
    },
    'vehicle_world': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Vehicles & Transport (Pairs with Tier 3 & 4)',
        'Cover': 'Find It, Draw It: Things That Go',
        'Story1': 'Draw a long train chugging down the rails.',
        'Story2': 'Draw an airplane flying high above clouds.',
        'Story3': 'Draw a sailboat floating across the water.',
        'Story4': 'Draw a big dump truck carrying rocks.',
        'Story5': 'Draw a yellow school bus with wide wheels.',
        'Story6': 'Draw a helicopter with spinning blades.',
        'TheEnd': 'The End'
    },
    'farm_life': {
        'Tier': 'Supplement: Fine Motor & Vocabulary',
        'Focus': 'Farm Life (Pairs with Tier 2 & 4 R-Controlled)',
        'Cover': 'Find It, Draw It: Down on the Farm',
        'Story1': 'Draw a big red barn with a tall roof.',
        'Story2': 'Draw a green tractor with giant rear tires.',
        'Story3': 'Draw a mother hen pecking for corn seeds.',
        'Story4': 'Draw a woolly sheep grazing in the pasture.',
        'Story5': 'Draw a spotted cow chewing sweet green grass.',
        'Story6': 'Draw a happy pink pig splashing in the mud.',
        'TheEnd': 'The End'
    }
};

// Tier 5: Syllables & Morphology (Learning Folk decodable books)
const tier5Books = {
    'lf_foxes_boxes': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "-s, -es",
        'Cover': "Foxes and Boxes",
        'Story1': "Six foxes sat on six boxes.",
        'Story2': "The foxes had red hats.",
        'Story3': "They ate fish in dishes.",
        'Story4': "Ten cats came to see the foxes.",
        'Story5': "The cats had bells and bows.",
        'Story6': "The foxes and cats are pals.",
        'TheEnd': "The End"
    },
    'lf_fishing': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "-ing",
        'Cover': "Fishing and Singing",
        'Story1': "Dad and I are fishing.",
        'Story2': "We are sitting in a boat.",
        'Story3': "Dad is singing a song.",
        'Story4': "A fish is jumping!",
        'Story5': "I am reeling it in.",
        'Story6': "We are rowing home to eat.",
        'TheEnd': "The End"
    },
    'lf_jake_jumped': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "-ed (/t/, /d/, /ed/)",
        'Cover': "Jake Jumped",
        'Story1': "Jake jumped in the mud.",
        'Story2': "He landed with a splash.",
        'Story3': "Mom looked at Jake.",
        'Story4': "Jake smiled.",
        'Story5': "Mom filled the tub.",
        'Story6': "Jake rested in the bath.",
        'TheEnd': "The End"
    },
    'lf_popcorn': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "Compound words",
        'Cover': "Popcorn at Bedtime",
        'Story1': "It is bedtime.",
        'Story2': "We get popcorn and cupcakes.",
        'Story3': "My backpack is on the bed.",
        'Story4': "I see a rainbow on my quilt.",
        'Story5': "Dad has a book with a starfish.",
        'Story6': "Then it is lights out.",
        'TheEnd': "The End"
    },
    'lf_kitten_basket': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "Closed syllables (rab|bit)",
        'Cover': "The Kitten in the Basket",
        'Story1': "A kitten is in a basket.",
        'Story2': "The kitten has a napkin.",
        'Story3': "We had a picnic.",
        'Story4': "The kitten ate a muffin!",
        'Story5': "Then it had a nap on a blanket.",
        'Story6': "What a fun picnic!",
        'TheEnd': "The End"
    },
    'lf_robot_pilot': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "Open syllables (ro|bot)",
        'Cover': "The Robot Pilot",
        'Story1': "Bo is a robot.",
        'Story2': "Bo is a pilot.",
        'Story3': "Bo can open the jet.",
        'Story4': "The jet is silent.",
        'Story5': "Then Bo hums a tune.",
        'Story6': "Bo is a robot with music!",
        'TheEnd': "The End"
    },
    'lf_funny_puppy': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "-y ending",
        'Cover': "The Funny Puppy",
        'Story1': "Sam has a puppy.",
        'Story2': "The puppy is funny.",
        'Story3': "It is sunny and windy.",
        'Story4': "The puppy gets muddy.",
        'Story5': "Sam and the puppy get in the tub.",
        'Story6': "Now the puppy is happy!",
        'TheEnd': "The End"
    },
    'lf_little_turtle': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "-le ending",
        'Cover': "The Little Turtle",
        'Story1': "A little turtle sat on a table.",
        'Story2': "It had a purple apple.",
        'Story3': "A bubble popped.",
        'Story4': "The turtle giggled.",
        'Story5': "It is a simple puzzle.",
        'Story6': "The little turtle is happy.",
        'TheEnd': "The End"
    },
    'lf_faster': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "-er, -est",
        'Cover': "Faster and Faster",
        'Story1': "Max runs fast.",
        'Story2': "Kim runs faster.",
        'Story3': "Jen is the fastest.",
        'Story4': "The hill is steeper now.",
        'Story5': "Max is slower, but he is strong.",
        'Story6': "The best part is the end!",
        'TheEnd': "The End"
    },
    'lf_unpack': {
        'Tier': "Tier 5: Syllables & Morphology",
        'Focus': "un-, re-",
        'Cover': "Unpack and Repaint",
        'Story1': "We unpack the van.",
        'Story2': "Dad can unlock the shed.",
        'Story3': "We repaint the gate.",
        'Story4': "Mom refills the paint can.",
        'Story5': "I am unhappy with my part.",
        'Story6': "So I repaint it!",
        'TheEnd': "The End"
    }
};

// Global unified registry of all books across all 5 Tiers
const allBooksRegistry = {
    ...(typeof foundationsBooks !== 'undefined' ? foundationsBooks : {}),
    ...(typeof learnToReadBooks !== 'undefined' ? learnToReadBooks : {}),
    ...(typeof blendsAndSegmentsBooks !== 'undefined' ? blendsAndSegmentsBooks : {}),
    ...(typeof advancedPhonicsBooks !== 'undefined' ? advancedPhonicsBooks : {}),
    ...(typeof tier5Books !== 'undefined' ? tier5Books : {}),
    ...(typeof findItDrawItBooks !== 'undefined' ? findItDrawItBooks : {})
};
