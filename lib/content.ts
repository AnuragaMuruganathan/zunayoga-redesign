export const WHATSAPP = "https://wa.me/6281139601528";

export const waLink = (text: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { id: "philosophy", label: "Philosophy" },
  { id: "method", label: "Method" },
  { id: "programs", label: "Programs" },
  { id: "teachers", label: "Teachers" },
  { id: "bali", label: "Bali" },
  { id: "stories", label: "Stories" },
  { id: "dates", label: "Dates" },
] as const;

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/zunayoga" },
  { label: "Facebook", href: "https://www.facebook.com/zunayoga" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCVY67etxkaFjxCtHup-qv7Q" },
] as const;

export const VALUES = [
  {
    word: "Truth",
    line: "To see clearly what is, untainted by expectation, need or judgment.",
    body: "Truth at its purest is anchored in love and empowered by courage.",
  },
  {
    word: "Love",
    line: "The ability to perceive and soulfully embrace the essence of a person or thing.",
    body: "Love is fueled by courage and liberated by truth.",
  },
  {
    word: "Courage",
    line: "The ability to confront our fears while standing firm or taking action.",
    body: "Courage reveals truth and is a catalyst for love.",
  },
] as const;

export const METHOD = [
  {
    title: "Philosophy",
    text: "Timeless wisdom, translated into a modern context, shared in a way that brings real insight to everyday life.",
    img: "/img/method-philosophy.webp",
    alt: "Students in prayer position during a Zuna Yoga practice",
  },
  {
    title: "Bio-mechanics",
    text: "Learn to read the body and find alignment that gives strength and stability with the least effort.",
    img: "/img/method-biomechanics.webp",
    alt: "Close-up of a student resting on a pink mat",
  },
  {
    title: "Vinyasa Krama",
    text: "“To wisely arrange in order for the purpose of progress.” Every class follows an arc: preparation, apex, resolution.",
    img: "/img/method-krama.webp",
    alt: "Student in bow pose during a teacher training class",
  },
  {
    title: "Breathwork",
    text: "The organising force between body and mind, bringing stability to movement and depth to meditation.",
    img: "/img/method-breath.webp",
    alt: "Students practising a seated twist in the open-air shala",
  },
  {
    title: "Meditation",
    text: "A journey through many techniques, starting with a good seat and posture. Get that right and the rest follows.",
    img: "/img/method-meditation.webp",
    alt: "Student with eyes closed in a deep back bend",
  },
] as const;

export const TEACH = [
  {
    title: "Practice, science, philosophy",
    text: "Practice in the morning, then the thinking behind it, then the evidence underneath. Same material, three angles, one day.",
    img: "/img/teach-curriculum.webp",
    alt: "Two students planning a practice teaching sequence together",
  },
  {
    title: "Fifteen participants maximum",
    text: "You will be seen, corrected, supported and known by name.",
    img: "/img/teach-groups.webp",
    alt: "Students practising Parsva Kakasana during a morning class",
  },
  {
    title: "From the heart, not a script",
    text: "Each training arc is built for the people in it, and the curriculum is always delivered in full.",
    img: "/img/teach-heart.webp",
    alt: "Everett Newell demonstrating Vishvamitrasana in the jungle shala",
  },
] as const;

export const WHY = [
  {
    title: "Know more, be more",
    sub: "Self-knowledge, not dogma",
    text: "Non-dogmatic, non-hierarchical and non-religious. A structured path of inquiry that makes you your own authority.",
    img: "/img/why-know.webp",
    imgSm: "/img/why-know-900.webp",
    alt: "Student writing notes beside an open anatomy book",
  },
  {
    title: "Get strong, stay sensitive",
    sub: "Somatic integration and conscious breath",
    text: "The body is not something to perfect, but to refine. Strength arises through precision and efficiency.",
    img: "/img/why-strong.webp",
    imgSm: "/img/why-strong-900.webp",
    alt: "Teacher giving a hands-on adjustment to a student",
  },
  {
    title: "Lead with confidence",
    sub: "One method, deeply integrated",
    text: "Learn how and why practices work, and teach Hatha, Vinyasa, Yin, Power Yoga and Meditation in your own voice.",
    img: "/img/why-lead.webp",
    imgSm: "/img/why-lead-900.webp",
    alt: "Student in a supported back bend in the shala",
  },
  {
    title: "Soul Science",
    sub: "Superfood for mind, body and soul",
    text: "Asana, pranayama, bandha, mudra, mantra, meditation and inquiry, used not merely for wellness but for self-mastery.",
    img: "/img/why-soul.webp",
    imgSm: "/img/why-soul-900.webp",
    alt: "Two students in a side stretch surrounded by jungle",
  },
] as const;

export const REVIEWS = [
  { name: "Mutaz Al Qasim", text: "I did the 300 MTT and it was a transformational experience. Zuna Yoga is the Harvard of Yoga." },
  { name: "Katya Derezenko", text: "The level of training is absolutely exceptional: deeply structured, intelligent and enriching on every layer." },
  { name: "Carmen Dawson", text: "Four weeks practising in the jungle over rice fields at the base of Mount Batukaru. The course was world class." },
  { name: "Hans", text: "Best Yoga on the planet. Period." },
  { name: "Hoda Kermani", text: "Beyond a training to become a teacher, it was a journey inward to connect with myself more deeply than ever." },
  { name: "Ziliang Yang", text: "It transformed how I view yoga and life. Great teachers, stunning surroundings and amazing food." },
  { name: "Helena Reiswich", text: "One of the best things I ever did in my life. It opened my eyes to change things I was scared of." },
  { name: "Nate Schickler", text: "The most transformative three weeks of my life. I can’t imagine a better YTT." },
  { name: "Lulu Honolulu", text: "It seamlessly blends tradition with modern science. You don’t just practise yoga here, you embody it." },
  { name: "Anina Jud", text: "A great balance between spirituality and science. This training helped me reconnect with my true self." },
  // Second lines quoted from the same Google reviews.
  { name: "Lulu Honolulu", text: "It’s the perfect balance of wisdom and practicality. Everett’s teaching style is what really sets Zuna apart." },
  { name: "Mutaz Al Qasim", text: "We built excellent routines, which were life-changing. We laughed, we practiced, we learned, and we cried." },
  { name: "Katya Derezenko", text: "Every lecture, every practice, every breathwork session felt like a doorway into something higher." },
  { name: "Carmen Dawson", text: "Everyone should do this course, whether you are looking to teach or purely just to learn how to meditate." },
  { name: "Hoda Kermani", text: "I not only feel confident to start teaching soon but also got many tools to maintain a deeper connection within myself." },
] as const;

// img: a training photo that fades in behind the card on hover (desktop only).
export const DATES = [
  { when: "Mar 10 – 31", program: "200 Hour YTT", place: "Tabanan, Bali", offer: "Save $500", img: "/img/prog-200.webp" },
  { when: "Mar 10 – Apr 30", program: "500 Hour YTT", place: "Tabanan, Bali", offer: "Save $1000", img: "/img/why-strong-900.webp" },
  { when: "Apr 2 – 30", program: "300 Hour YTT", place: "Tabanan, Bali", offer: "Save up to $1000", img: "/img/why-lead-900.webp" },
  { when: "Jun 9 – 30", program: "200 Hour YTT", place: "Ubud, Bali", offer: "Save $500", img: "/img/teach-groups.webp" },
  { when: "Jul 6 – 27", program: "200 Hour YTT", place: "Ubud, Bali", offer: "Save $500", img: "/img/teach-heart.webp" },
  { when: "Sep 1 – 22", program: "200 Hour YTT", place: "Ubud, Bali", offer: "Save $500", img: "/img/prog-retreat.webp" },
  { when: "Oct 2 – 30", program: "300 Hour Meditation TT", place: "Tabanan, Bali", offer: "Save up to $1000", img: "/img/prog-meditation-700.webp" },
  { when: "Oct 2 – Nov 25", program: "500 Hour YTT", place: "Tabanan, Bali", offer: "Save up to $1000", img: "/img/why-know-900.webp" },
  { when: "Nov 4 – 25", program: "200 Hour YTT", place: "Tabanan, Bali", offer: "Save $500", img: "/img/teach-curriculum.webp" },
] as const;

export const VIDEOS = {
  inspired: "https://player.vimeo.com/video/1051454927?autoplay=1&title=0&byline=0&portrait=0",
  unique: "https://player.vimeo.com/video/1051456577?autoplay=1&title=0&byline=0&portrait=0",
  bali: "https://player.vimeo.com/video/547454988?autoplay=1&title=0&byline=0&portrait=0",
} as const;
