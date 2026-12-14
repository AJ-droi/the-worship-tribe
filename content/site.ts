// All website copy lives here, taken from the client's document ("Document 97.pdf").
// Edit text in this file — components only handle layout.
// Items marked TODO still need details from the client.

export const site = {
  name: "The Worship Tribe",
  shortName: "The Worship Tribe",
  tagline: "Filling the Thirsty Soul.",
  description:
    "The Worship Tribe is a growing Christian community in Derby passionate about worship, prayer, fellowship and the presence of God. Join us every Sunday, 5:00 pm – 7:00 pm.",
  url: "https://theworshiptribe.org", // TODO: confirm the real domain
  // TODO: add the official ministry email address
  email: "",
  // TODO: add official Instagram, Facebook, YouTube and other links (leave "" to hide)
  socials: {
    instagram: "",
    facebook: "",
    youtube: "",
    tiktok: "",
  },
};

export const nav = [
  { label: "About", href: "/#about" },
  { label: "What We Do", href: "/#ministries" },
  { label: "Gatherings", href: "/#gatherings" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Get Involved", href: "/#involved" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  title: "A People. A Presence. A Lifestyle of Worship.",
  kicker: "Filling the Thirsty Soul.",
  body:
    "The Worship Tribe is a growing Christian community passionate about worship, prayer, fellowship and the presence of God. We exist to cultivate authentic worshippers, build a people rooted in God's presence and bring communities together through the love of Christ.",
  note: "Join us every Sunday in Derby.",
  buttons: [
    { label: "Plan Your Visit", href: "/#gatherings", primary: true },
    { label: "Discover Our Story", href: "/#about" },
    { label: "Get Involved", href: "/#involved" },
  ],
};

export const welcome = {
  title: "Welcome to The Worship Tribe!",
  paragraphs: [
    "We believe worship is more than a song; it is a lifestyle. It is the expression of a heart surrendered to God, a life devoted to His presence and a commitment to living according to His Word.",
    "The Worship Tribe is a family of believers from different backgrounds, cultures and generations, united by one desire: to know God more deeply and express our love for Him through worship, prayer, fellowship and service.",
    "Whether you are exploring Christianity, looking for a spiritual family or seeking a deeper relationship with God, there is a place for you here.",
  ],
  closing: "Come as you are. Grow with us. Worship with us. Be part of the Tribe.",
};

export const about = {
  eyebrow: "About Us",
  title: "Who We Are",
  paragraphs: [
    "The Worship Tribe is a Christian worship and prayer ministry based in Derby, United Kingdom.",
    "We are a community of believers united by our passion for God's presence and our desire to see lives transformed through authentic worship, prayer, discipleship and fellowship.",
    "We believe that worship extends beyond the walls of a church building. It is expressed through how we live, how we love, how we serve and how we respond to God daily.",
    "Our community brings together people from different nationalities, cultures, generations and backgrounds, creating a welcoming environment where everyone can grow in faith and discover their place in God's family.",
  ],
  vision: {
    title: "Our Vision",
    body:
      "To raise a generation of authentic worshippers who live for God's presence, reflect Christ in their daily lives and influence their communities through worship, prayer and love.",
  },
  mission: {
    title: "Our Mission",
    intro: "To create an atmosphere and community where people can:",
    points: [
      "Encounter God through authentic worship.",
      "Develop a consistent lifestyle of prayer.",
      "Grow spiritually through God's Word.",
      "Build meaningful Christian relationships.",
      "Discover and develop their God-given gifts and purpose.",
      "Serve others and positively impact their communities.",
      "Experience the unity of God's family across cultures and generations.",
    ],
  },
};

export const values = {
  title: "Our Core Values",
  items: [
    { name: "God's Presence", text: "Making God's presence central to everything we do." },
    { name: "Authentic Worship", text: "Living lives of genuine surrender to God." },
    { name: "Prayer", text: "Building a community grounded in prayer." },
    { name: "The Word", text: "Upholding the truth and authority of Scripture." },
    { name: "Love", text: "Demonstrating the love of Christ to everyone." },
    { name: "Unity", text: "Celebrating diversity and building one family in Christ." },
    { name: "Service", text: "Using our gifts to serve God and humanity." },
    { name: "Spiritual Growth", text: "Encouraging continuous transformation and maturity." },
  ],
};

export const ministries = {
  eyebrow: "What We Do",
  title: "Ministry departments and expressions",
  items: [
    {
      name: "Worship Tribe Music",
      text:
        "Our music ministry brings people into an atmosphere of worship through singing, instrumental music, songwriting and musical expressions of faith. We seek to raise worshippers who minister from a place of intimacy with God.",
      image: "worship-team",
    },
    {
      name: "Saviours Team",
      text:
        "A prayer and intercession community committed to standing in the gap, praying for individuals, families, the Church and communities.",
      image: "prayer-group",
    },
    {
      name: "Women of Faith",
      text:
        "A community encouraging women to grow spiritually, strengthen one another and fulfil their God-given purpose.",
      image: "worshipper",
    },
    {
      name: "Youthilized",
      text:
        "Our youth and Gen Z expression, designed to encourage young people to discover their identity in Christ, develop their gifts and live out their faith confidently.",
      image: "drummer",
    },
    {
      name: "Beautiful Feet",
      text:
        "An outreach and evangelism expression focused on sharing the love of Christ, reaching people and serving communities.",
      image: "gathering-hall",
    },
  ],
} as const;

export const gatherings = {
  eyebrow: "Our Services and Gatherings",
  main: {
    title: "Sunday Night Service",
    when: "Every Sunday | 5:00 pm – 7:00 pm",
    paragraphs: [
      "Our Sunday Night Service is a time of worship, prayer, biblical teaching, fellowship and spiritual refreshing.",
      "We gather as one family to worship God, grow in His Word and encourage one another in faith.",
    ],
    venue: "Baby People, 3 Forman Street, Derby, DE1 1JQ.",
  },
  othersTitle: "Other gatherings",
  others: [
    {
      name: "1st Friday Prayer and Worship",
      when: "Monthly | 9:00 pm – midnight",
      text: "A dedicated time of prayer, worship and seeking God's presence.",
      note: "Dates and arrangements to be announced.", // TODO: publish dates once confirmed
    },
    {
      name: "A Night of Worship & Miracle",
      when: "",
      text: "A gathering dedicated to praying together as families and as a community of believers.",
      note: "",
    },
    {
      name: "Crossover Worship Night",
      when: "31 December",
      text:
        "An annual gathering on 31 December to thank God for His faithfulness, pray for the coming year and enter the new year in worship.",
      note: "",
    },
    {
      name: "Special Worship Events",
      when: "",
      text:
        "We periodically host worship experiences / concert, conferences and special gatherings designed to bring people together in God's presence.",
      note: "",
    },
  ],
};

export const leadership = {
  eyebrow: "Our Leadership",
  title: "The people behind the vision",
  people: [
    {
      name: "Rev. Seyi Israel",
      role: "Founder and Lead Minister",
      bio:
        "Rev. Seyi Israel is a pastor, teacher, worship leader, singer and songwriter with a passion for God's presence and raising authentic worshippers. He leads The Worship Tribe with a vision to build a community rooted in worship, prayer, the Word of God and genuine Christian fellowship.",
      photo: "", // TODO: add a portrait, e.g. "/images/leaders/seyi-israel.jpg"
    },
    {
      name: "Rev. Emmanuel Awipi",
      role: "Worship Tribe Music Lead",
      bio: "Provides leadership for the music and worship expression of the ministry.",
      photo: "", // TODO: add a portrait
    },
  ],
};

export const multicultural = {
  eyebrow: "A Multicultural Family",
  title: "One Faith. One Family. Many Nations.",
  paragraphs: [
    "The Worship Tribe celebrates the beauty of God's family across cultures, nationalities and generations.",
    "We believe that the Church is not defined by nationality, language or background. It is united by faith in Jesus Christ.",
    "Our growing multicultural community welcomes people from different parts of the world. We are particularly intentional about creating an environment where people can worship, pray and fellowship together, regardless of their first language.",
    "We believe that every person belongs, every culture has a place and every believer has something to contribute to the body of Christ.",
  ],
  highlight:
    "Our Sunday gatherings include English-to-Cantonese interpretation to help Cantonese-speaking members participate fully in worship and the Word.",
};

export const involved = {
  eyebrow: "Get Involved",
  title: "There is a place for you in The Worship Tribe.",
  intro:
    "We believe ministry is not built by a few people doing everything, but by a community of believers using their gifts to serve God and one another.",
  listIntro: "You can become part of what God is doing through:",
  points: [
    "Joining our worship and music team.",
    "Serving in prayer and intercession.",
    "Supporting administration.",
    "Participating in outreach and evangelism.",
    "Serving in youth and children's ministry, subject to appropriate safeguarding arrangements.",
    "Supporting events and hospitality.",
    "Joining our fellowship and discipleship community.",
  ],
  cta: "Discover your place. Find your expression. Serve with us.",
};

export const media = {
  eyebrow: "Media and Resources",
  title: "Watch, listen and be encouraged",
  items: [
    { name: "Worship Videos", text: "Watch worship sessions and special gatherings.", image: "worship-leader", href: "" },
    { name: "Messages and Teachings", text: "Biblical teachings, sermons and spiritual encouragement.", image: "pulpit", href: "" },
    { name: "Photo Gallery", text: "Explore memories from our gatherings and events.", image: "worship-standing", href: "" },
    { name: "Music", text: "Discover worship music and musical expressions from the ministry.", image: "service-view", href: "" },
  ],
  // TODO: add links (YouTube, gallery, SoundCloud/Spotify). Cards without a link show "Coming soon".
} as const;

export const prayer = {
  eyebrow: "Prayer Requests",
  title: "We would love to pray with you.",
  paragraphs: [
    "Whatever you may be going through, you do not have to face it alone. We believe in the power of prayer and the importance of standing together in faith.",
    "Share your prayer request with us, and our prayer team will stand with you.",
  ],
  // Privacy wording drafted for the client to review.
  privacyNote:
    "Your request is sent privately to our prayer team and is kept confidential. Your name and email are optional, and we only contact you if you ask us to. Please avoid sharing more personal detail than you need to.",
  confirmation: "Thank you. Your prayer request has been received, and our prayer team will stand with you.",
  error: "Sorry, your request couldn't be sent just now. Please try again in a moment.",
  to: "", // fallback inbox if PRAYER_TO isn't set
};

export const contact = {
  eyebrow: "Contact Us",
  title: "We would love to hear from you.",
  body:
    "Whether you want to visit, connect, ask a question, share a testimony or learn more about The Worship Tribe, we would be delighted to hear from you.",
  venueTitle: "Our Gathering Venue",
  venue: "Baby People, 3 Forman Street, Derby, DE1 1JQ, United Kingdom.",
  serviceTitle: "Sunday Night Service",
  service: "Every Sunday, 5:00 pm – 7:00 pm.",
  mapQuery: "Baby People, 3 Forman Street, Derby DE1 1JQ",
};
