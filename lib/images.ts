// Photos supplied by the client, in /public/images.
export const images = {
  "worship-standing": { src: "/images/worship-standing.jpg", alt: "The congregation standing in worship at a Sunday Night Service", position: "center 40%" },
  congregation: { src: "/images/congregation.jpg", alt: "People gathered at The Worship Tribe Sunday service", position: "center" },
  preaching: { src: "/images/preaching.jpg", alt: "A minister preaching with the worship team behind him", position: "center 30%" },
  drummer: { src: "/images/drummer.jpg", alt: "A young drummer playing during worship", position: "center 30%" },
  "prayer-ministry": { src: "/images/prayer-ministry.jpg", alt: "Ministers praying for members of the congregation", position: "center 30%" },
  testimony: { src: "/images/testimony.jpg", alt: "Members of the congregation sharing together at the front", position: "center 30%" },
  "service-view": { src: "/images/service-view.jpg", alt: "View of the worship team from the congregation", position: "center" },
  pulpit: { src: "/images/pulpit.jpg", alt: "A minister speaking from the pulpit", position: "center 16%" },
  "worship-team": { src: "/images/worship-team.jpg", alt: "Singers and musicians leading worship", position: "center 35%" },
  "prayer-group": { src: "/images/prayer-group.jpg", alt: "A minister with a microphone standing hand in hand with two members", position: "center" },
  "gathering-hall": { src: "/images/gathering-hall.jpg", alt: "A community gathering in a large hall", position: "center" },
  "worship-leader": { src: "/images/worship-leader.jpg", alt: "A worship leader singing into a microphone", position: "center 25%" },
  worshipper: { src: "/images/worshipper.jpg", alt: "A woman worshipping with her hand raised", position: "center 30%" },
  "welcome-conversation": { src: "/images/welcome-conversation.jpg", alt: "A minister and a member speaking with microphones while a musician plays the keyboard", position: "center 40%" },
  "love-feast-message": { src: "/images/love-feast-message.jpg", alt: "A minister speaking to families seated at tables during a gathering", position: "center" },
  "love-feast-hall": { src: "/images/love-feast-hall.jpg", alt: "The Worship Tribe family sharing a meal together around tables", position: "center" },
  "youth-studio": { src: "/images/youth-studio.jpg", alt: "Young people writing music together in a studio with a guitar and notebook", position: "right center" },
  "outreach-drumming": { src: "/images/outreach-drumming.jpg", alt: "Children and adults sharing a drumming circle outdoors", position: "center" },
  "women-of-faith": { src: "/images/women-of-faith.jpg", alt: "A woman singing in worship with her hand raised", position: "center 20%" },
  "sunday-gathering": { src: "/images/sunday-gathering.jpg", alt: "The congregation in prayer at a Sunday Night Service as a minister leads from the lectern", position: "65% center" },
  "saviours-team": { src: "/images/gallery/sunday-6.jpg", alt: "A minister preaching at the lectern while an interpreter speaks beside him", position: "60% center" },
} as const;

export type ImageKey = keyof typeof images;
