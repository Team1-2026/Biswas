export interface GalleryItem {
  id: number;
  title: string;
  category: 'onam' | 'xmas' | 'awards' | 'anniversary' | 'inauguration' | 'classes' | 'results' | string;
  categoryLabel: string;
  image: string;
  description: string;
  year?: string;
  badge?: string;
  order?: number;
}

export interface GalleryCategory {
  key: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  thumbnail: string;
  description: string;
  badge: string;
  count: number;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    "key": "onam",
    "title": "Onam Celebrations",
    "shortTitle": "Onam",
    "categoryLabel": "Onam Festivities",
    "thumbnail": "/images/gallery/thumb/onam.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "badge": "Cultural Fest",
    "count": 16
  },
  {
    "key": "xmas",
    "title": "Christmas & New Year Celebration",
    "shortTitle": "Christmas",
    "categoryLabel": "Christmas & New Year",
    "thumbnail": "/images/gallery/thumb/xmas.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "badge": "Holiday Joy",
    "count": 9
  },
  {
    "key": "awards",
    "title": "Annual Awards & Recognition Ceremony",
    "shortTitle": "Awards",
    "categoryLabel": "Awards Ceremony",
    "thumbnail": "/images/gallery/thumb/awards.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "badge": "Merit Achievers",
    "count": 18
  },
  {
    "key": "anniversary",
    "title": "Anniversary & Milestone Celebrations",
    "shortTitle": "Anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "thumbnail": "/images/gallery/thumb/anniversary.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "badge": "Milestones",
    "count": 14
  },
  {
    "key": "inauguration",
    "title": "Campus Inauguration & Foundation",
    "shortTitle": "Inauguration",
    "categoryLabel": "Inauguration",
    "thumbnail": "/images/gallery/thumb/inauguration.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "badge": "Foundation",
    "count": 11
  },
  {
    "key": "classes",
    "title": "Classroom Coaching & Campus Life",
    "shortTitle": "Classes",
    "categoryLabel": "Campus & Classes",
    "thumbnail": "/images/gallery/thumb/classes.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "badge": "Classroom Life",
    "count": 17
  },
  {
    "key": "results",
    "title": "CA & CMA Exam Results & Rankers",
    "shortTitle": "Results",
    "categoryLabel": "Exam Results",
    "thumbnail": "/images/gallery/thumb/results.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "badge": "AIR Rankers",
    "count": 10
  }
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    "id": 1,
    "title": "Onam Celebrations – Photo #1",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam1.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 1
  },
  {
    "id": 2,
    "title": "Onam Celebrations – Photo #2",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam2.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 2
  },
  {
    "id": 3,
    "title": "Onam Celebrations – Photo #3",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam3.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 3
  },
  {
    "id": 4,
    "title": "Onam Celebrations – Photo #4",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam4.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 4
  },
  {
    "id": 5,
    "title": "Onam Celebrations – Photo #5",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam5.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 5
  },
  {
    "id": 6,
    "title": "Onam Celebrations – Photo #6",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam6.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 6
  },
  {
    "id": 7,
    "title": "Onam Celebrations – Photo #7",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam7.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 7
  },
  {
    "id": 8,
    "title": "Onam Celebrations – Photo #8",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam8.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 8
  },
  {
    "id": 9,
    "title": "Onam Celebrations – Photo #9",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam10.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 9
  },
  {
    "id": 10,
    "title": "Onam Celebrations – Photo #10",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam11.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 10
  },
  {
    "id": 11,
    "title": "Onam Celebrations – Photo #11",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam12.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 11
  },
  {
    "id": 12,
    "title": "Onam Celebrations – Photo #12",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam13.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 12
  },
  {
    "id": 13,
    "title": "Onam Celebrations – Photo #13",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam14.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 13
  },
  {
    "id": 14,
    "title": "Onam Celebrations – Photo #14",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam15.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 14
  },
  {
    "id": 15,
    "title": "Onam Celebrations – Photo #15",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam16.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 15
  },
  {
    "id": 16,
    "title": "Onam Celebrations – Photo #16",
    "category": "onam",
    "categoryLabel": "Onam Festivities",
    "image": "/images/gallery/onam/onam17.webp",
    "description": "Vibrant Onam festivities, traditional Pookalam floral designs, cultural performances, and traditional feast at Biswas Institute.",
    "year": "2026",
    "badge": "Cultural Fest",
    "order": 16
  },
  {
    "id": 17,
    "title": "Christmas & New Year Celebration – Photo #1",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas1.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 1
  },
  {
    "id": 18,
    "title": "Christmas & New Year Celebration – Photo #2",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas2.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 2
  },
  {
    "id": 19,
    "title": "Christmas & New Year Celebration – Photo #3",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas2n.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 3
  },
  {
    "id": 20,
    "title": "Christmas & New Year Celebration – Photo #4",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas3.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 4
  },
  {
    "id": 21,
    "title": "Christmas & New Year Celebration – Photo #5",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas4.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 5
  },
  {
    "id": 22,
    "title": "Christmas & New Year Celebration – Photo #6",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas5.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 6
  },
  {
    "id": 23,
    "title": "Christmas & New Year Celebration – Photo #7",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas6.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 7
  },
  {
    "id": 24,
    "title": "Christmas & New Year Celebration – Photo #8",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas7.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 8
  },
  {
    "id": 25,
    "title": "Christmas & New Year Celebration – Photo #9",
    "category": "xmas",
    "categoryLabel": "Christmas & New Year",
    "image": "/images/gallery/xmas/xmas8.webp",
    "description": "Festive Christmas joy, Secret Santa gift exchanges, and year-end celebrations with faculty and students.",
    "year": "2026",
    "badge": "Holiday Joy",
    "order": 9
  },
  {
    "id": 26,
    "title": "Annual Awards & Recognition Ceremony – Photo #1",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award1.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 1
  },
  {
    "id": 27,
    "title": "Annual Awards & Recognition Ceremony – Photo #2",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award2.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 2
  },
  {
    "id": 28,
    "title": "Annual Awards & Recognition Ceremony – Photo #3",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award3.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 3
  },
  {
    "id": 29,
    "title": "Annual Awards & Recognition Ceremony – Photo #4",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award4.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 4
  },
  {
    "id": 30,
    "title": "Annual Awards & Recognition Ceremony – Photo #5",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award5.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 5
  },
  {
    "id": 31,
    "title": "Annual Awards & Recognition Ceremony – Photo #6",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award6.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 6
  },
  {
    "id": 32,
    "title": "Annual Awards & Recognition Ceremony – Photo #7",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award7.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 7
  },
  {
    "id": 33,
    "title": "Annual Awards & Recognition Ceremony – Photo #8",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award10.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 8
  },
  {
    "id": 34,
    "title": "Annual Awards & Recognition Ceremony – Photo #9",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award11.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 9
  },
  {
    "id": 35,
    "title": "Annual Awards & Recognition Ceremony – Photo #10",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award12.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 10
  },
  {
    "id": 36,
    "title": "Annual Awards & Recognition Ceremony – Photo #11",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award13.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 11
  },
  {
    "id": 37,
    "title": "Annual Awards & Recognition Ceremony – Photo #12",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award14.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 12
  },
  {
    "id": 38,
    "title": "Annual Awards & Recognition Ceremony – Photo #13",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award15.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 13
  },
  {
    "id": 39,
    "title": "Annual Awards & Recognition Ceremony – Photo #14",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award16.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 14
  },
  {
    "id": 40,
    "title": "Annual Awards & Recognition Ceremony – Photo #15",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award17.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 15
  },
  {
    "id": 41,
    "title": "Annual Awards & Recognition Ceremony – Photo #16",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award18.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 16
  },
  {
    "id": 42,
    "title": "Annual Awards & Recognition Ceremony – Photo #17",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award19.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 17
  },
  {
    "id": 43,
    "title": "Annual Awards & Recognition Ceremony – Photo #18",
    "category": "awards",
    "categoryLabel": "Awards Ceremony",
    "image": "/images/gallery/awards/award88.webp",
    "description": "Annual felicitation ceremony presenting distinction trophies and merit certificates to CA & CMA rank holders.",
    "year": "2026",
    "badge": "Merit Achievers",
    "order": 18
  },
  {
    "id": 44,
    "title": "Anniversary & Milestone Celebrations – Photo #1",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver1.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 1
  },
  {
    "id": 45,
    "title": "Anniversary & Milestone Celebrations – Photo #2",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver2.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 2
  },
  {
    "id": 46,
    "title": "Anniversary & Milestone Celebrations – Photo #3",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver3.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 3
  },
  {
    "id": 47,
    "title": "Anniversary & Milestone Celebrations – Photo #4",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver4.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 4
  },
  {
    "id": 48,
    "title": "Anniversary & Milestone Celebrations – Photo #5",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver5.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 5
  },
  {
    "id": 49,
    "title": "Anniversary & Milestone Celebrations – Photo #6",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver6.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 6
  },
  {
    "id": 50,
    "title": "Anniversary & Milestone Celebrations – Photo #7",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver7.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 7
  },
  {
    "id": 51,
    "title": "Anniversary & Milestone Celebrations – Photo #8",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver8.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 8
  },
  {
    "id": 52,
    "title": "Anniversary & Milestone Celebrations – Photo #9",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver9.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 9
  },
  {
    "id": 53,
    "title": "Anniversary & Milestone Celebrations – Photo #10",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver10.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 10
  },
  {
    "id": 54,
    "title": "Anniversary & Milestone Celebrations – Photo #11",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver11.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 11
  },
  {
    "id": 55,
    "title": "Anniversary & Milestone Celebrations – Photo #12",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver12.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 12
  },
  {
    "id": 56,
    "title": "Anniversary & Milestone Celebrations – Photo #13",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver13.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 13
  },
  {
    "id": 57,
    "title": "Anniversary & Milestone Celebrations – Photo #14",
    "category": "anniversary",
    "categoryLabel": "Anniversary & Milestones",
    "image": "/images/gallery/anniversary/anniver14.webp",
    "description": "Commemorating 20+ years of educational excellence with faculty, alumni, students, and founders.",
    "year": "2026",
    "badge": "Milestones",
    "order": 14
  },
  {
    "id": 58,
    "title": "Campus Inauguration & Foundation – Photo #1",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu1.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 1
  },
  {
    "id": 59,
    "title": "Campus Inauguration & Foundation – Photo #2",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu2.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 2
  },
  {
    "id": 60,
    "title": "Campus Inauguration & Foundation – Photo #3",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu3.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 3
  },
  {
    "id": 61,
    "title": "Campus Inauguration & Foundation – Photo #4",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu4.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 4
  },
  {
    "id": 62,
    "title": "Campus Inauguration & Foundation – Photo #5",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu5.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 5
  },
  {
    "id": 63,
    "title": "Campus Inauguration & Foundation – Photo #6",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu6.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 6
  },
  {
    "id": 64,
    "title": "Campus Inauguration & Foundation – Photo #7",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu7.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 7
  },
  {
    "id": 65,
    "title": "Campus Inauguration & Foundation – Photo #8",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu8.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 8
  },
  {
    "id": 66,
    "title": "Campus Inauguration & Foundation – Photo #9",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu9.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 9
  },
  {
    "id": 67,
    "title": "Campus Inauguration & Foundation – Photo #10",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu10.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 10
  },
  {
    "id": 68,
    "title": "Campus Inauguration & Foundation – Photo #11",
    "category": "inauguration",
    "categoryLabel": "Inauguration",
    "image": "/images/gallery/inauguration/inaugu11.webp",
    "description": "Grand inauguration of modern academic facilities with dignitaries, chartered accountants, and faculty.",
    "year": "2026",
    "badge": "Foundation",
    "order": 11
  },
  {
    "id": 69,
    "title": "Classroom Coaching & Campus Life – Photo #1",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class1.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 1
  },
  {
    "id": 70,
    "title": "Classroom Coaching & Campus Life – Photo #2",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class2.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 2
  },
  {
    "id": 71,
    "title": "Classroom Coaching & Campus Life – Photo #3",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class3.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 3
  },
  {
    "id": 72,
    "title": "Classroom Coaching & Campus Life – Photo #4",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class4.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 4
  },
  {
    "id": 73,
    "title": "Classroom Coaching & Campus Life – Photo #5",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class5.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 5
  },
  {
    "id": 74,
    "title": "Classroom Coaching & Campus Life – Photo #6",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class6.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 6
  },
  {
    "id": 75,
    "title": "Classroom Coaching & Campus Life – Photo #7",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class7.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 7
  },
  {
    "id": 76,
    "title": "Classroom Coaching & Campus Life – Photo #8",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class8.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 8
  },
  {
    "id": 77,
    "title": "Classroom Coaching & Campus Life – Photo #9",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class9.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 9
  },
  {
    "id": 78,
    "title": "Classroom Coaching & Campus Life – Photo #10",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class10.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 10
  },
  {
    "id": 79,
    "title": "Classroom Coaching & Campus Life – Photo #11",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class11.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 11
  },
  {
    "id": 80,
    "title": "Classroom Coaching & Campus Life – Photo #12",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class12.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 12
  },
  {
    "id": 81,
    "title": "Classroom Coaching & Campus Life – Photo #13",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class13.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 13
  },
  {
    "id": 82,
    "title": "Classroom Coaching & Campus Life – Photo #14",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class14.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 14
  },
  {
    "id": 83,
    "title": "Classroom Coaching & Campus Life – Photo #15",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class15.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 15
  },
  {
    "id": 84,
    "title": "Classroom Coaching & Campus Life – Photo #16",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class16.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 16
  },
  {
    "id": 85,
    "title": "Classroom Coaching & Campus Life – Photo #17",
    "category": "classes",
    "categoryLabel": "Campus & Classes",
    "image": "/images/gallery/classes/class17.webp",
    "description": "Interactive face-to-face coaching, doubt-clearing desks, mentoring sessions, and vibrant student campus life.",
    "year": "2026",
    "badge": "Classroom Life",
    "order": 17
  },
  {
    "id": 86,
    "title": "CA & CMA Exam Results & Rankers – Photo #1",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg5-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 1
  },
  {
    "id": 87,
    "title": "CA & CMA Exam Results & Rankers – Photo #2",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg6-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 2
  },
  {
    "id": 88,
    "title": "CA & CMA Exam Results & Rankers – Photo #3",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg7-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 3
  },
  {
    "id": 89,
    "title": "CA & CMA Exam Results & Rankers – Photo #4",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg8-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 4
  },
  {
    "id": 90,
    "title": "CA & CMA Exam Results & Rankers – Photo #5",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg9-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 5
  },
  {
    "id": 91,
    "title": "CA & CMA Exam Results & Rankers – Photo #6",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg11-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 6
  },
  {
    "id": 92,
    "title": "CA & CMA Exam Results & Rankers – Photo #7",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg12-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 7
  },
  {
    "id": 93,
    "title": "CA & CMA Exam Results & Rankers – Photo #8",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg13-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 8
  },
  {
    "id": 94,
    "title": "CA & CMA Exam Results & Rankers – Photo #9",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg14-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 9
  },
  {
    "id": 95,
    "title": "CA & CMA Exam Results & Rankers – Photo #10",
    "category": "results",
    "categoryLabel": "Exam Results",
    "image": "/images/gallery/results/Pg15-BIMS.webp",
    "description": "Stellar performance by Biswas Institute students securing top all-India ranks and high distinction scores.",
    "year": "2026",
    "badge": "AIR Rankers",
    "order": 10
  }
];
