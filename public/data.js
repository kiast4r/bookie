const books = [
  {
    id: 'book-1',
    title: 'The Summer I Turned Pretty',
    author: 'Jenny Han',
    rating: '★★★★★',
    reviewer: 'Maria, 24 - NYC',
    review: 'This book is absolutely everything! The tropical beach vibes, the romance, the nostalgia - it\'s peak Y2K aesthetic. I loved following Belly\'s journey and the love triangle kept me so invested. Perfect for summer reads!',
    description: 'A coming-of-age story about Belly Conklin\'s transformative summer at a beach house.',
    emoji: '🏖️'
  },
  {
    id: 'book-2',
    title: 'To All the Boys I\'ve Loved Before',
    author: 'Jenny Han',
    rating: '★★★★★',
    reviewer: 'Jessica, 22 - LA',
    review: 'Lara Jean is such a relatable character! The whole letter concept is so unique and the romance is so sweet. The Asian-American representation is beautiful and the tropical aesthetics match the Y2K vibe perfectly!',
    description: 'Lara Jean writes secret love letters to all the boys she\'s had a crush on - until they get mailed out.',
    emoji: '💌'
  },
  {
    id: 'book-3',
    title: 'The Inheritance Games',
    author: 'Jennifer Lynn Barnes',
    rating: '★★★★☆',
    reviewer: 'Alex, 25 - Miami',
    review: 'Such a fun mystery with gorgeous estate vibes! The puzzle-solving keeps you hooked and the characters are amazing. It has that tropical luxury feel that pairs perfectly with the Y2K nostalgia.',
    description: 'A girl inherits a billionaire\'s mansion and must solve puzzles to unlock her inheritance.',
    emoji: '🎁'
  },
  {
    id: 'book-4',
    title: 'Truly Devious',
    author: 'Maureen Johnson',
    rating: '★★★★★',
    reviewer: 'Sophie, 23 - Boston',
    review: 'I\'m absolutely obsessed! The dual timeline kept me guessing and the characters feel so real. Perfect mystery with that classic 2000s boarding school aesthetic that fits the Y2K vibe.',
    description: 'A girl attends Stevenson School while investigating a decades-old mystery.',
    emoji: '🔍'
  },
  {
    id: 'book-5',
    title: 'Red, White & Royal Blue',
    author: 'Casey McQuiston',
    rating: '★★★★★',
    reviewer: 'Chris, 26 - Seattle',
    review: 'Absolutely charming! The romance between Alex and Henry is so swoon-worthy and the humor is on point. It\'s fun, heartfelt, and has such a vibrant, tropical-adjacent paradise vibe throughout!',
    description: 'The First Son of the US falls for the Prince of Wales and they fall in love via email.',
    emoji: '💙'
  },
  {
    id: 'book-6',
    title: 'One Day',
    author: 'David Nicholls',
    rating: '★★★★☆',
    reviewer: 'Emma, 27 - London',
    review: 'This book hit me right in the feels! Following Em and Dexter through the years is both beautiful and heartbreaking. It has such a nostalgic Y2K British charm mixed with emotional depth.',
    description: 'Following two friends over 20 years, told through snapshots of the same day each year.',
    emoji: '📅'
  }
];

const films = [
  {
    id: 'film-1',
    title: '10 Things I Hate About You',
    year: '1999',
    rating: '★★★★★',
    description: 'A fun twist on Shakespeare\'s "The Taming of the Shrew" set in modern-day Seattle. Kat Stratford is independent and refuses to date, so her father hires new student Patrick Verona to date her younger sister Bianca. The film is packed with 90s/Y2K style, witty banter, and unforgettable moments that defined teen comedy.',
    emoji: '💔'
  },
  {
    id: 'film-2',
    title: 'She\'s the Man',
    year: '2006',
    rating: '★★★★★',
    description: 'A hilarious gender-bending comedy where Viola Johnson disguises herself as her twin brother to join a soccer team at an elite prep school. With colorful tropical-inspired fashion, adorable romance, and comedy gold, it\'s the ultimate feel-good teen movie with major Y2K energy.',
    emoji: '⚽'
  },
  {
    id: 'film-3',
    title: 'Bring It On',
    year: '2000',
    rating: '★★★★☆',
    description: 'Kirsten Dunst leads the Toros cheer squad in this iconic cheerleading film. When they discover their cheers have been stolen from an inner-city squad, it becomes about redemption and fierce competition. Bright colors, high energy, and the ultimate Y2K cheerleading aesthetic.',
    emoji: '📣'
  },
  {
    id: 'film-4',
    title: 'Clueless',
    year: '1995',
    rating: '★★★★★',
    description: 'Cher Horowitz is a wealthy, fashionable teen who meddles in everyone\'s lives while navigating her own complicated love life. This film is the definition of Y2K fashion and attitude, with fabulous outfits, witty humor, and iconic one-liners. Totally iconic!',
    emoji: '👗'
  },
  {
    id: 'film-5',
    title: 'Mean Girls',
    year: '2004',
    rating: '★★★★★',
    description: 'Cady Heron joins high school and gets caught up with the Plastics, a clique of popular girls. This cult classic explores friendship, popularity, and self-acceptance with hilarious moments and memorable quotes. The aesthetic is pure Y2K chaos and fun.',
    emoji: '👯'
  },
  {
    id: 'film-6',
    title: 'The Sisterhood of the Traveling Pants',
    year: '2005',
    rating: '★★★★☆',
    description: 'Four best friends find a pair of jeans that magically fits them all perfectly, and as they spend their first summer apart, the pants travel with each girl on her own adventure. It\'s a beautiful story about friendship, personal growth, and tropical destinations with that perfect Y2K warm glow.',
    emoji: '👖'
  },
  {
    id: 'film-7',
    title: 'Aquamarine',
    year: '2006',
    rating: '★★★★☆',
    description: 'When a mermaid (aquamarine) appears in a swimming pool, two teenage girls help her find love before she returns to the sea. It\'s colorful, fun, and filled with tropical vibes, friendship moments, and that signature early-2000s charm and magic.',
    emoji: '🧜‍♀️'
  },
  {
    id: 'film-8',
    title: 'Legally Blonde',
    year: '2001',
    rating: '★★★★★',
    description: 'Elle Woods, a sorority girl from California, enrolls in Harvard Law School to win back her ex-boyfriend but discovers she\'s much smarter than she thought. It\'s empowering, hilarious, and packed with pink everything and Y2K fashion excellence.',
    emoji: '💗'
  },
  {
    id: 'film-9',
    title: 'Princess Protection Program',
    year: '2009',
    rating: '★★★★☆',
    description: 'When a princess is endangered, she goes undercover as a regular teen living with an American girl. It\'s lighthearted Disney fun with tropical settings, adventure, and friendship themes perfect for the Y2K nostalgia crowd.',
    emoji: '👑'
  },
  {
    id: 'film-10',
    title: 'The Princess Diaries',
    year: '2001',
    rating: '★★★★★',
    description: 'Mia Thermopolis discovers she\'s actually a princess and must learn royal etiquette while keeping it secret. Anne Hathaway\'s transformation and the San Francisco and European settings create the ultimate Y2K fairy tale with heart and humor.',
    emoji: '👸'
  }
];
