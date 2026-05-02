export const posts = [
  {
    id: 1,
    title: "The Future of AI-Assisted Writing: Beyond Autocomplete",
    excerpt:
      "Explore how generative AI is transforming the creative writing process — from idea generation to final polish — and what it means for human creativity.",
    author: "Elena Vasquez",
    handle: "@evasquez",
    cat: "Technology",
    catClass: "c-purple",
    avClass: "av-purple",
    initials: "EV",
    date: "Apr 18",
    readTime: "6 min",
    likes: 847,
    comments: 94,
    bookmarked: false,
    featured: true,
  },
  {
    id: 2,
    title: "Design Systems That Actually Scale",
    excerpt:
      "Building a robust design system isn't just about components — it's about creating shared language, clear governance, and sustainable evolution.",
    author: "Marcus Chen",
    handle: "@mchen",
    cat: "Design",
    catClass: "c-blue",
    avClass: "av-blue",
    initials: "MC",
    date: "Apr 17",
    readTime: "8 min",
    likes: 523,
    comments: 67,
    bookmarked: true,
    featured: false,
  },
  {
    id: 3,
    title: "The Psychology of Dark Mode: Why We Love It",
    excerpt:
      "Dark mode isn't just an aesthetic preference — it's rooted in psychology, circadian biology, and the way our visual system processes contrast.",
    author: "Sofia Andrade",
    handle: "@sandrade",
    cat: "UX/UI",
    catClass: "c-pink",
    avClass: "av-pink",
    initials: "SA",
    date: "Apr 16",
    readTime: "5 min",
    likes: 1204,
    comments: 142,
    bookmarked: false,
    featured: false,
  },
  {
    id: 4,
    title: "Web3 and the Creator Economy: A Practical Guide",
    excerpt:
      "Tokenizing your work, building communities, and monetizing through decentralized platforms — the real opportunities for content creators in Web3.",
    author: "David Kim",
    handle: "@dkim",
    cat: "Web3",
    catClass: "c-cyan",
    avClass: "av-cyan",
    initials: "DK",
    date: "Apr 15",
    readTime: "11 min",
    likes: 334,
    comments: 45,
    bookmarked: false,
    featured: false,
  },
  {
    id: 5,
    title: "Micro-Frontends: The Architecture Nobody Asked For",
    excerpt:
      "After three years of building micro-frontends at scale, here's the honest truth about when they make sense and when they're just complexity theater.",
    author: "Priya Nair",
    handle: "@pnair",
    cat: "Engineering",
    catClass: "c-green",
    avClass: "av-green",
    initials: "PN",
    date: "Apr 14",
    readTime: "9 min",
    likes: 692,
    comments: 88,
    bookmarked: true,
    featured: false,
  },
];

export const trending = [
  { title: "Why Rust is Eating C++'s Lunch", author: "Ryan Torres", reads: "24K reads" },
  { title: "The Art of Saying No in Product Management", author: "Lisa Wang", reads: "18K reads" },
  { title: "Serverless in 2025: Worth It?", author: "Alex Osei", reads: "15K reads" },
  { title: "Typography Trends Shaping 2025", author: "Nina Kolb", reads: "12K reads" },
  { title: "From Junior to Staff in 3 Years", author: "James Park", reads: "9K reads" },
];

export const suggestedAuthors = [
  { name: "Elena Vasquez", handle: "@evasquez", avClass: "av-purple", initials: "EV", followers: "12.4K" },
  { name: "Marcus Chen",   handle: "@mchen",    avClass: "av-blue",   initials: "MC", followers: "8.9K"  },
  { name: "Sofia Andrade", handle: "@sandrade", avClass: "av-pink",   initials: "SA", followers: "21.1K" },
];

export const notifications = [
  { icon: "❤️", bg: "rgba(236,72,153,0.1)",   text: ["Elena Vasquez", ' liked your post "Building for Accessibility"'],          time: "2 min ago",  unread: true  },
  { icon: "💬", bg: "rgba(139,92,246,0.1)",   text: ["Marcus Chen",   ' commented: "This is exactly what I needed to read!"'],   time: "18 min ago", unread: true  },
  { icon: "👤", bg: "rgba(59,130,246,0.1)",   text: ["Sofia Andrade", " started following you"],                                  time: "1 hr ago",   unread: true  },
  { icon: "🔖", bg: "rgba(6,182,212,0.1)",    text: ["David Kim",     ' bookmarked your post "Design Systems That Scale"'],       time: "3 hrs ago",  unread: false },
  { icon: "📈", bg: "rgba(34,197,94,0.1)",    text: ["",              "Your post reached 10,000 views — congrats!"],              time: "5 hrs ago",  unread: false },
  { icon: "💡", bg: "rgba(245,158,11,0.1)",   text: ["Weekly Digest", ": Your writing streak is 12 days! Keep going."],          time: "1 day ago",  unread: false },
];

export const commentData = [
  { name: "Marcus Chen",  initials: "MC", avClass: "av-blue",  time: "2 hours ago", text: "This is a genuinely fascinating take. The comparison to Gutenberg really landed for me — we're not just changing tools, we're changing who gets to be a writer.", likes: 14 },
  { name: "Priya Nair",   initials: "PN", avClass: "av-green", time: "5 hours ago", text: "I've been experimenting with AI writing assistants for 6 months. The piece correctly identifies that the bottleneck has shifted from 'can I produce words' to 'can I produce ideas worth pursuing'.", likes: 8 },
  { name: "Sofia Andrade",initials: "SA", avClass: "av-pink",  time: "8 hours ago", text: "The section on voice preservation is important. I've seen too many writers homogenize their style trying to optimize for AI fluency.", likes: 22 },
];

export const tags = ["All", "Technology", "Design", "Engineering", "Product", "UX/UI", "Web3", "Career", "AI", "Finance"];

export const barData   = [60, 80, 45, 90, 70, 110, 85, 130, 95, 120, 145, 160];
export const barLabels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
