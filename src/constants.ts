import { Book, BlogPost, Event } from './types';

export const BOOKS: Book[] = [
  {
    id: 'janet-uzor',
    title: 'What Happened to Janet Uzor?',
    subtitle: 'Everyone in the community knows her name. No one will say what happened.',
    synopsis: 'The truth, when it finally comes, will change everything you thought you knew.',
    fullSynopsis: "You've heard her name. Everyone has. But ask anyone in the neighbourhood what actually happened to Janet Uzor, and watch how quickly they look away. Everyone in the community knows her name. No one will say what happened. The truth, when it finally comes, will change everything you thought you knew.",
    coverImage: 'https://picsum.photos/seed/mystery/600/900',
    pricePaperback: 3500,
    priceEbook: 1500,
    rating: 5,
    genre: ['Mystery', 'Thriller', 'Young Adult', 'Nigerian Fiction'],
    isBestseller: true,
    goodreadsLink: 'https://www.goodreads.com/book/show/58463831-what-happened-to-janet-uzor',
  },
  {
    id: 'boys-will-be-boys',
    title: 'Boys Will Be Boys',
    subtitle: 'Some things get excused because they always have been.',
    synopsis: 'This story doesn\'t let anyone off that easy. Released March 16, 2026 — and already making people uncomfortable.',
    fullSynopsis: "They called it boys being boys. They always do. But some things, once done, cannot be undone — and this story refuses to let anyone pretend otherwise. Released March 16, 2026 — and already making people uncomfortable.",
    coverImage: 'https://picsum.photos/seed/thriller/600/900',
    pricePaperback: 3500,
    priceEbook: 1500,
    rating: 4.8,
    genre: ['Mystery', 'Thriller', 'Young Adult', 'Nigerian Fiction'],
    isNew: true,
    releaseDate: '2026-03-16',
    goodreadsLink: 'https://www.goodreads.com/book/show/12345678-boys-will-be-boys',
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Why I set my thrillers in Nigeria — and why that matters',
    excerpt: 'Exploring the rich landscape of Nigerian mystery and why local settings resonate so deeply.',
    content: '...',
    image: 'https://picsum.photos/seed/nigeria/800/400',
    category: 'Writing Life',
    date: '2026-04-10',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: "What happened when 'What Happened to Janet Uzor?' became a bestseller",
    excerpt: 'Reflecting on the journey from a debut novel to a national sensation.',
    content: '...',
    image: 'https://picsum.photos/seed/success/800/400',
    category: 'Book Talk',
    date: '2026-03-25',
    readTime: '7 min read'
  }
];

export const EVENTS: Event[] = [
  {
    id: '1',
    name: 'Boys Will Be Boys: Book Signing',
    date: '2026-05-15T14:00:00',
    location: 'Lagos, Nigeria',
    description: 'Join Miracle for an exclusive book signing and Q&A session.',
    isFree: true
  }
];

export const DELIVERY_ZONES = [
  { state: 'Lagos', fee: 800, time: '2-3 business days' },
  { state: 'Abuja', fee: 1500, time: '3-5 business days' },
  { state: 'Port Harcourt', fee: 1500, time: '3-5 business days' },
  { state: 'Other', fee: 2500, time: '5-7 business days' }
];
