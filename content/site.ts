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
  email: "info@theworshiptribe.org",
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
  { label: "Gallery", href: "/gallery" },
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

// "Who We Are" copy supplied by the client, 31 Dec 2026.
export const about = {
  eyebrow: "About Us",
  title: "Who We Are",
  paragraphs: [
    "At The Worship Tribe, we believe worship is more than singing songs; it is a lifestyle of wholehearted surrender, devotion and obedience to God. It is the expression of a heart that loves Him, seeks His presence and desires to live according to His Word.",
    "Our foundation is rooted in the words of Jesus in John 4:23–24, where He declares that the Father is seeking true worshippers who will worship Him in spirit and in truth.",
    "To worship in spirit is to connect with God from a sincere heart, allowing the Holy Spirit to lead and transform our lives. To worship in truth is to honour God according to His Word, reflecting His character and principles in our everyday living. We believe that genuine worship goes beyond music, instruments and gatherings; it must be evident in how we live, love and serve.",
    "The Worship Tribe is a family of believers from different backgrounds, cultures and generations, united by a shared desire to know God more deeply and express our love for Him through worship, prayer, fellowship and service.",
    "Our heart is to cultivate a community of genuine worshippers whose devotion extends beyond the church gathering into everyday life. We desire to see lives transformed, faith strengthened and communities impacted through the presence of God and the truth of His Word.",
    "Whether you are exploring Christianity, seeking a spiritual family or longing for a deeper relationship with God, there is a place for you here. You do not have to be a singer or musician; you simply need a heart that desires God.",
  ],
  closing: "The Worship Tribe – A family of worshippers, living in spirit and in truth.",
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
      image: "saviours-team",
    },
    {
      name: "Women of Faith",
      text:
        "A community encouraging women to grow spiritually, strengthen one another and fulfil their God-given purpose.",
      image: "women-of-faith",
    },
    {
      name: "Youthilized",
      text:
        "Our youth and Gen Z expression, designed to encourage young people to discover their identity in Christ, develop their gifts and live out their faith confidently.",
      image: "youth-studio",
    },
    {
      name: "Beautiful Feet",
      text:
        "An outreach and evangelism expression focused on sharing the love of Christ, reaching people and serving communities.",
      image: "outreach-drumming",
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
      photo: "/images/leaders/seyi-israel.jpg",
    },
    {
      name: "Rev. Emmanuel Awipi",
      role: "Worship Tribe Music Lead",
      photo: "/images/leaders/emmanuel-awipi.jpg",
    },
    {
      name: "Pastor Labi Mebude",
      role: "Chairman, Board of Trustees",
      photo: "/images/leaders/labi-mebude.jpg",
    },
  ],
};

// Theme for the year (from the client's 2027 poster). Update or remove at the end of 2027.
export const theme = {
  eyebrow: "Our 2027 Theme",
  title: "The Year of Revival",
  verse: "I will build My church, and the gates of Hades shall not prevail against it.",
  reference: "Matthew 16:18b",
  poster: "/images/theme-2027.jpg",
  posterAlt: "The Worship Tribe 2027 poster: The Year of Revival, with people walking into a church at sunrise",
};

// "About Rev. Seyi Israel" section (copy supplied by the client, 30 Dec 2026).
export const pastor = {
  eyebrow: "Our Founder",
  title: "About Rev. Seyi Israel",
  photo: "/images/leaders/seyi-israel-founder.jpg",
  paragraphs: [
    "Rev. Seyi Israel is a Christian minister, pastor, worship leader and the founder of The Worship Tribe, a ministry established with a passion for creating an atmosphere where people can encounter God through authentic worship, the Word and the ministry of the Holy Spirit.",
    "With a heart devoted to God's presence and a commitment to the advancement of the Gospel, Rev. Seyi Israel carries a vision of seeing lives transformed, hearts renewed and believers drawn into a deeper relationship with Jesus Christ.",
    "His ministry is centred on the conviction that worship is more than music or a Sunday gathering; it is a lifestyle, a spiritual expression of surrender and an invitation to experience the reality of God's presence.",
  ],
  vision: {
    title: "The Vision: The Worship Tribe",
    paragraphs: [
      "As the founder of The Worship Tribe, Rev. Seyi Israel leads a worship movement built around the vision of Filling the Thirsty Soul.",
      "The Worship Tribe exists to create meaningful opportunities for people to encounter God through worship, spiritual fellowship and the expression of faith.",
      "Through worship gatherings, musical ministrations and ministry engagements, the vision is to cultivate an environment where individuals can reconnect with God, experience spiritual refreshing and grow in their walk with Christ.",
      "At the heart of this vision is a desire to see worship restored to its rightful place: not merely as a musical experience, but as a genuine expression of devotion to God.",
    ],
  },
  ministry: {
    title: "Ministry and Leadership",
    paragraphs: [
      "Rev. Seyi Israel's leadership reflects a passion for bringing people together through worship and building an atmosphere that encourages spiritual growth.",
    ],
    intro: "His ministry embraces:",
    points: [
      { name: "Authentic Worship", text: "Encouraging genuine, Christ-centred worship." },
      { name: "The Word of God", text: "Promoting biblical truth and spiritual maturity." },
      { name: "Spiritual Renewal", text: "Creating opportunities for people to experience refreshing and renewed faith." },
      { name: "Worship Development", text: "Encouraging musicians, singers and worship ministers to serve with excellence and spiritual understanding." },
      { name: "Kingdom Advancement", text: "Using worship and ministry to reach lives with the message of Jesus Christ." },
    ],
  },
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
    { name: "Worship Videos", text: "Watch worship sessions and special gatherings.", image: "worship-leader", href: "https://www.youtube.com/@officialseyiisrael" },
    { name: "Messages and Teachings", text: "Biblical teachings, sermons and spiritual encouragement.", image: "pulpit", href: "" },
    { name: "Photo Gallery", text: "Explore memories from our gatherings and events.", image: "worship-standing", href: "/gallery" },
    { name: "Music", text: "Discover worship music and musical expressions from the ministry.", image: "service-view", href: "https://open.spotify.com/artist/3IDJfcUO5QlnOGysjHSDOH" },
  ],
  // TODO: add a link for Messages and Teachings. Cards without a link show "Coming soon".
} as const;

// Gallery folders: /gallery lists them, /gallery/<slug> shows the photos in this order.
// The first photo is the folder cover unless `cover` is set. Files live in public/images/gallery.
export const gallery = {
  eyebrow: "Photo Gallery",
  title: "Memories from our gatherings and events",
  intro: "Choose a folder to see the photos.",
  folders: [
    {
      slug: "sunday-night-service",
      title: "Sunday Night Service",
      cover: 0,
      photos: [
        { src: "/images/gallery/sunday-1.jpg", width: 1529, height: 688, alt: "The congregation in prayer as a minister leads from the lectern" },
        { src: "/images/gallery/sunday-2.jpg", width: 1352, height: 768, alt: "Singers and musicians leading worship" },
        { src: "/images/gallery/sunday-3.jpg", width: 1200, height: 896, alt: "Ministers praying for members of the congregation" },
        { src: "/images/gallery/sunday-4.jpg", width: 921, height: 1632, alt: "A minister teaching from the lectern" },
        { src: "/images/gallery/sunday-5.jpg", width: 768, height: 1024, alt: "A speaker addressing the congregation with a microphone" },
        { src: "/images/gallery/sunday-6.jpg", width: 1363, height: 768, alt: "A minister preaching while an interpreter speaks beside him" },
        { src: "/images/gallery/sunday-7.jpg", width: 1918, height: 1080, alt: "A drummer playing during worship" },
        { src: "/images/gallery/sunday-8.jpg", width: 1368, height: 768, alt: "The congregation standing together in prayer" },
      ],
    },
    {
      slug: "christmas-dinner",
      title: "Christmas Dinner & Love Feast Service",
      cover: 7,
      photos: [
        { src: "/images/gallery/gallery-1.jpg", width: 1600, height: 900, alt: "Families eating together around a table" },
        { src: "/images/gallery/gallery-2.jpg", width: 1086, height: 1448, alt: "Jollof rice, chicken and drinks laid out on the serving table" },
        { src: "/images/gallery/gallery-3.jpg", width: 1600, height: 900, alt: "Children sitting together enjoying their meal" },
        { src: "/images/gallery/gallery-4.jpg", width: 1086, height: 1448, alt: "Two men greeting each other with a handshake" },
        { src: "/images/gallery/gallery-5.jpg", width: 1448, height: 1086, alt: "A leader greeting guests at their table" },
        { src: "/images/gallery/gallery-6.jpg", width: 1448, height: 1086, alt: "Members talking together beside a table" },
        { src: "/images/gallery/gallery-7.jpg", width: 1086, height: 1448, alt: "A leader sharing a high five with a young person" },
        { src: "/images/gallery/gallery-8.jpg", width: 1086, height: 1448, alt: "A full room of guests listening during the meal" },
        { src: "/images/gallery/gallery-9.jpg", width: 1086, height: 1448, alt: "A speaker with a microphone at the lectern" },
        { src: "/images/gallery/gallery-10.jpg", width: 1448, height: 1086, alt: "A speaker addressing guests from the front, with a keyboard player behind" },
        { src: "/images/gallery/gallery-11.jpg", width: 1448, height: 1086, alt: "A leader speaking to families seated at tables" },
        { src: "/images/gallery/gallery-12.jpg", width: 1448, height: 1086, alt: "A leader shaking hands with a guest at the table" },
        { src: "/images/gallery/gallery-13.jpg", width: 1200, height: 1599, alt: "Flyer: Worship Tribe invites you to Christmas Dinner and Love Feast Service, Sunday 20th December 2026, 5:00 pm to 7:00 pm, Baby People, 3 Forman Street, Derby, DE1 1JQ" },
      ],
    },
    {
      slug: "worship-and-fellowship",
      title: "Worship and Fellowship",
      cover: 0,
      photos: [
        { src: "/images/gallery/worship-1.jpg", width: 1784, height: 882, alt: "Two worship leaders singing on stage with the band" },
        { src: "/images/gallery/worship-2.jpg", width: 1289, height: 1220, alt: "A worship leader singing into a microphone" },
        { src: "/images/gallery/worship-3.jpg", width: 1666, height: 944, alt: "A woman worshipping with her hand raised" },
        { src: "/images/gallery/worship-4.jpg", width: 1376, height: 768, alt: "A minister speaking beside two members of the congregation" },
        { src: "/images/gallery/worship-5.jpg", width: 1080, height: 802, alt: "A minister and two members standing hand in hand at the front" },
      ],
    },
  ],
};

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
  addressLines: ["Baby People", "3 Forman Street", "Derby DE1 1JQ", "United Kingdom"], // footer
  serviceTitle: "Sunday Night Service",
  service: "Every Sunday, 5:00 pm – 7:00 pm.",
  mapQuery: "Baby People, 3 Forman Street, Derby DE1 1JQ",
};
