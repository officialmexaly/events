export type EventCategory =
'Music' |
'Technology' |
'Food & Drink' |
'Arts' |
'Wellness' |
'Business';
export type TicketTier = {
  id: string;
  name: string;
  description: string;
  price: number;
  remaining: number;
};

export type Event = {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  location: string;
  venue: string;
  image: string;
  imageAlt: string;
  accent: string;
  attendees: number;
  description: string;
  tiers: TicketTier[];
};

const locations = [
['Lagos', 'The Art House, Ikoyi'],
['Abuja', 'The Pavilion, Wuse II'],
['Port Harcourt', 'Aztech Arcum'],
['Ibadan', 'Mauve 21'],
['Benin City', 'Victor Uwaifo Creative Hub'],
['Enugu', 'The Base Landmark'],
['Kano', 'Ado Bayero Mall'],
['Kaduna', 'Arewa House'],
['Jos', 'Hill Station Hotel'],
['Uyo', 'Ibom Hall'],
['Calabar', 'Marina Resort'],
['Ilorin', 'Kwara Hotel'],
['Akure', 'The Dome'],
['Owerri', 'Imo Concorde'],
['Warri', 'The Event Centre'],
['Abeokuta', 'June 12 Cultural Centre'],
['Onitsha', 'The Odyssey'],
['Asaba', 'Grand Hotel Conference Hall'],
['Ado-Ekiti', 'The Glass House'],
['Makurdi', 'Riverfront Pavilion'],
['Maiduguri', 'Civic Centre'],
['Sokoto', 'Sultan Palace Gardens'],
['Yola', 'Riverside Park'],
['Minna', 'City Gate Centre'],
['Bauchi', 'Wikki Hall'],
['Gombe', 'Savannah Hub'],
['Zaria', 'Ahmadu Bello Conference Centre'],
['Ikeja', 'The Secretariat Hall'],
['Lekki', 'The Boardwalk'],
['Epe', 'Lagoon View Park'],
['Badagry', 'Heritage Waterfront'],
['Ilesa', 'The Grove'],
['Nsukka', 'University Arts Centre'],
['Awka', 'Capital Arena'],
['Yenagoa', 'Creekside Pavilion']] as
const;

const categoryDetails: Record<
  EventCategory,
  {
    titles: string[];
    images: string[];
    alt: string;
    accent: string;
    price: number;
  }> =
{
  Music: {
    titles: [
    'Sunset Sessions',
    'After Hours',
    'Rhythm Assembly',
    'Sound City Live',
    'Golden Hour'],

    images: [
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=85'],

    alt: 'Crowd enjoying a live music performance',
    accent: 'bg-emerald-600',
    price: 7500
  },
  Technology: {
    titles: [
    'Product Lab',
    'Future Forum',
    'Design Systems Summit',
    'Build Week',
    'The Operator Room'],

    images: [
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85'],

    alt: 'Audience at a technology conference',
    accent: 'bg-violet-600',
    price: 15000
  },
  'Food & Drink': {
    titles: [
    'Market After Dark',
    'Table Talk',
    'The Tasting Room',
    'Supper Club',
    'Flavour Festival'],

    images: [
    'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85'],

    alt: 'Friends sharing dishes at a communal table',
    accent: 'bg-rose-600',
    price: 10000
  },
  Arts: {
    titles: [
    'Creative Week',
    'Open Studio',
    'The Makers Table',
    'Culture Assembly',
    'Art After Five'],

    images: [
    'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=85'],

    alt: 'Visitors experiencing a contemporary art installation',
    accent: 'bg-orange-500',
    price: 8500
  },
  Wellness: {
    titles: [
    'Morning Reset',
    'Wellness Social',
    'Move & Breathe',
    'Sunday Stillness',
    'The Reset Club'],

    images: [
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=85'],

    alt: 'People taking part in a calm outdoor wellness session',
    accent: 'bg-sky-600',
    price: 6000
  },
  Business: {
    titles: [
    "Founders' Circle",
    'Market Makers',
    'Lead Well',
    'Capital & Culture',
    'The Growth Room'],

    images: [
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=85'],

    alt: 'Professionals collaborating around a meeting table',
    accent: 'bg-amber-600',
    price: 18000
  }
};

const categories = Object.keys(categoryDetails) as EventCategory[];
const dates = [
'Sat, Aug 24',
'Thu, Sep 12',
'Sun, Sep 15',
'Fri, Sep 20',
'Sat, Oct 05',
'Sun, Oct 13',
'Thu, Nov 07',
'Sat, Nov 23',
'Fri, Dec 06'];

const times = [
'9:00 AM',
'10:00 AM',
'2:00 PM',
'4:00 PM',
'6:00 PM',
'7:30 PM'];


function createEvent(index: number): Event {
  const category = categories[index % categories.length];
  const detail = categoryDetails[category];
  const [location, venue] = locations[index % locations.length];
  const title =
  `${detail.titles[Math.floor(index / locations.length) % detail.titles.length]} ${index > 5 ? `${2025 + Math.floor(index / 180)}` : ''}`.trim();
  const price = detail.price + index % 4 * 1500;
  const remaining = 20 + index * 17 % 240;

  return {
    id: `event-${String(index + 1).padStart(3, '0')}`,
    title,
    category,
    date: dates[index % dates.length],
    time: times[index % times.length],
    location,
    venue,
    image: detail.images[index % detail.images.length],
    imageAlt: detail.alt,
    accent: detail.accent,
    attendees: 120 + index * 73 % 2900,
    description: `A curated ${category.toLowerCase()} gathering in ${location}, bringing together people who want to share ideas, energy, and memorable experiences.`,
    tiers: [
    {
      id: 'standard',
      name: 'Standard',
      description: 'General admission entry',
      price,
      remaining
    },
    {
      id: 'priority',
      name: 'Priority',
      description: 'Priority entry + welcome drink',
      price: price + 8500,
      remaining: Math.max(8, Math.floor(remaining / 3))
    },
    {
      id: 'group',
      name: 'Group of 4',
      description: 'Four general admission tickets',
      price: price * 4 - 2500,
      remaining: Math.max(5, Math.floor(remaining / 6))
    }]

  };
}

const curatedEvents: Event[] = [
{
  ...createEvent(0),
  id: 'lagos-creative-week',
  title: 'Lagos Creative Week',
  category: 'Arts',
  date: 'Sat, Aug 24',
  time: '10:00 AM',
  location: 'Lagos',
  venue: 'The Art House, Ikoyi',
  image:
  'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=85',
  imageAlt: 'Visitors viewing a colorful art installation',
  description:
  "A full day of ideas, design, music, and the people reshaping Africa's creative culture.",
  tiers: [
  {
    id: 'early',
    name: 'Early access',
    description: 'Entry before 10:30 AM',
    price: 8500,
    remaining: 32
  },
  {
    id: 'standard',
    name: 'Standard',
    description: 'All-day festival entry',
    price: 12000,
    remaining: 160
  },
  {
    id: 'studio',
    name: 'Studio pass',
    description: 'Entry + maker lounge access',
    price: 25000,
    remaining: 18
  }]

},
{
  ...createEvent(1),
  id: 'product-lab-2025',
  title: "Product Lab '25",
  category: 'Technology',
  date: 'Thu, Sep 12',
  time: '9:00 AM',
  location: 'Lagos',
  venue: 'Civic Centre, Victoria Island'
},
{
  ...createEvent(2),
  id: 'sunday-sounds',
  title: 'Sunday Sounds',
  category: 'Music',
  date: 'Sun, Sep 15',
  time: '4:00 PM',
  location: 'Lagos',
  venue: 'Muri Okunola Park'
},
{
  ...createEvent(3),
  id: 'market-after-dark',
  title: 'Market After Dark',
  category: 'Food & Drink',
  date: 'Fri, Sep 20',
  time: '6:00 PM',
  location: 'Abuja',
  venue: 'The Pavilion, Wuse II'
}];


export const events: Event[] = [
...curatedEvents,
...Array.from({ length: 1196 }, (_, index) => createEvent(index + 4))];


export const eventLocations = [
...new Set(events.map((event) => event.location))].
sort();

export function formatNaira(amount: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(amount);
}