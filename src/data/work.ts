import sentra from '@/assets/portfolio/sentra-overview.webp';
import vieraAmber from '@/assets/work/full-viera-amber.webp';
import veridia from '@/assets/work/full-veridia.webp';
import mnh from '@/assets/work/full-mh-eyewear.webp';
import fitness from '@/assets/work/full-fitness-religion.webp';
import yali from '@/assets/work/full-yali-summit.webp';
import maseto from '@/assets/work/full-maseto-agency.webp';
import redPlanet from '@/assets/work/full-red-planet-global.webp';
import innerspace from '@/assets/work/full-innerspace-interior-design.webp';
import discovery from '@/assets/work/full-the-discovery-church.webp';
import soteria from '@/assets/work/full-soteria.webp';
import creditrade from '@/assets/ventures/creditrade-preview.webp';
import fitnessFilm from '@/assets/work/film/fitness-religion.mp4';
import fitnessPoster from '@/assets/work/film/fitness-religion.webp';
import vieraFilm from '@/assets/work/film/viera-amber.mp4';
import vieraPoster from '@/assets/work/film/viera-amber.webp';

export type Need = 'ai' | 'commerce' | 'booking' | 'registration' | 'brand' | 'community';

/** What a visitor may be looking for, in the order offered on the Work page. */
export const NEEDS: { id: Need; label: string }[] = [
  { id: 'ai', label: 'AI in the product' },
  { id: 'commerce', label: 'Selling online' },
  { id: 'booking', label: 'Bookings' },
  { id: 'registration', label: 'Registration and events' },
  { id: 'brand', label: 'Company website' },
  { id: 'community', label: 'Community' },
];

export interface WorkItem {
  id: string;
  name: string;
  kind: string;
  /** What the build proves, strongest first. Orders the filtered results. */
  needs: Need[];
  image: string;
  url?: string;
  caseStudy?: string;
}

export interface CaseItem extends WorkItem {
  /** One line for the home page. */
  line: string;
  problem: string;
  built: string[];
  now: string;
  film?: { src: string; poster: string; caption: string; ratio: string };
}

/** Full cases. The client facts match Digital Creatives Hub's own Our Work page. */
export const cases: CaseItem[] = [
  {
    id: 'sentra', name: 'Sentra', kind: 'Customer feedback', needs: ['ai'], image: sentra, caseStudy: '/portfolio/sentra',
    line: 'Reads customer emails and shows the problems that keep coming back.',
    problem: 'Customer complaints sit in an inbox, so nobody sees the pattern until it has already cost money.',
    built: ['Email reading with AI', 'Problem alerts', 'Dashboard with the original messages'],
    now: 'A working prototype and capstone project, shown with sample data.',
  },
  {
    id: 'viera-amber', name: 'Viera Amber', kind: 'Creative company', needs: ['brand', 'commerce'], image: vieraAmber, url: 'https://vieraamber.com',
    line: 'Four businesses on one platform, with one identity and one shop.',
    problem: 'Four businesses that would normally need four websites, and would drift apart soon after launch.',
    built: ['One shared identity', 'Links between all four brands', 'One shop system'],
    now: 'Four brands running on one platform instead of four.',
    film: { src: vieraFilm, poster: vieraPoster, ratio: '4 / 3', caption: "A clip from Time Will Tell, Viera Amber's own film, which the site showcases." },
  },
  {
    id: 'mnh-eyewear', name: 'M&H Eyewear', kind: 'Online store', needs: ['commerce', 'ai', 'booking'], image: mnh, url: 'https://www.mandheyewear.com/', caseStudy: '/ventures/mnh-eyewear',
    line: 'Lets shoppers see the frames on their own face before they buy.',
    problem: 'Designer frames sell on fit, and fit is the one thing you cannot ship before the sale.',
    built: ['AI virtual try-on', 'Style quiz', 'Clinic booking'],
    now: 'A live store where trying on, choosing and booking happen in one place.',
  },
  {
    id: 'fitness-religion', name: 'The Fitness Religion', kind: 'Events platform', needs: ['registration', 'community'], image: fitness, url: 'https://www.thefitnessreligioncompany.com.ng/',
    line: 'Runs registration, leaderboards and sponsors for a citywide fitness challenge.',
    problem: 'Bringing communities together around one goal, without a separate system for each city.',
    built: ['Registration', 'Live leaderboards', 'Sponsor pages'],
    now: 'It powered the 2004 M00VE Challenge and is built to grow to more cities.',
    film: { src: fitnessFilm, poster: fitnessPoster, ratio: '16 / 9', caption: 'A clip from the event film my company produced for the 2004 M00VE Challenge.' },
  },
  {
    id: 'veridia', name: 'VeriDIA', kind: 'Health product', needs: ['ai'], image: veridia, url: 'https://getveridia.app/', caseStudy: '/ventures/veridia',
    line: 'Turns lab results into plain English, with Nigerian food plans people can follow.',
    problem: 'People get their lab results and cannot tell what they mean or what to do next.',
    built: ['Plain-English results', 'Nigerian food plans', 'Checks against trusted health sources'],
    now: 'A live product I designed and built on my own.',
  },
  {
    id: 'yali-summit', name: 'YALI Nigeria Summit', kind: 'National event', needs: ['registration', 'community'], image: yali, url: 'https://summit-connect-flow.vercel.app/',
    line: 'One place for five kinds of attendee to register, and for sponsors to join.',
    problem: 'One national summit, five kinds of attendee and sponsors to win, with free places for some and tickets for the rest.',
    built: ['Five ways to register', 'Sponsor levels', 'Full-day programme'],
    now: 'Five registration routes, five sponsor levels and 22 sessions on one platform.',
  },
  {
    id: 'maseto-agency', name: 'Maseto Agency', kind: 'Creative agency', needs: ['brand', 'booking'], image: maseto, url: 'https://www.masetoagency.com/',
    line: 'Gives artists and brands their own way in, then a free call.',
    problem: 'Artists want their songs heard and brands want the right creators, so one general pitch would miss both.',
    built: ['Separate artist and brand pages', 'Portfolio', 'Call requests that open in WhatsApp'],
    now: 'A live site where artists and brands each get their own offer and a direct way to book.',
  },
  {
    id: 'red-planet', name: 'Red Planet Global', kind: 'Trade and consulting', needs: ['brand'], image: redPlanet, url: 'https://redplanetglobal.net/',
    line: 'Four industries under one company, each easy to find.',
    problem: 'Healthcare, agriculture, mining and construction under one name, without the company looking scattered.',
    built: ['Four sector pages', 'One clear company story', 'A contact route for each sector'],
    now: 'Every buyer reaches their own sector from one site.',
  },
  {
    id: 'innerspace', name: 'Innerspace', kind: 'Interior design', needs: ['booking', 'brand'], image: innerspace, url: 'https://innerspace-innovations.lovable.app/',
    line: 'Takes a visitor from looking at rooms to booking a design session.',
    problem: 'Interior design is bought on trust, before the client can stand in the room they are paying for.',
    built: ['Portfolio', 'Design assessment', 'Consultation booking'],
    now: 'Visitors can take the assessment and book without a phone call.',
  },
  {
    id: 'the-discovery', name: 'The Discovery', kind: 'Church community', needs: ['community'], image: discovery, url: 'https://www.thediscoverylagos.org/',
    line: 'Welcomes first-time visitors before it asks anything of them.',
    problem: 'Someone who finds a church online has no idea where they fit.',
    built: ['Guided welcome', 'Sermon archive', 'Events and community'],
    now: 'A live home for the church, with a clear first step for new people.',
  },
];

/** Smaller builds and concepts, shown as a list. */
export const more: WorkItem[] = [
  { id: 'soteria', name: 'Soteria Eye Clinic', kind: 'Healthcare', needs: ['booking'], image: soteria, url: 'https://soteriaeyeclinic.lovable.app/' },
  { id: 'creditrade', name: 'CrediTrade', kind: 'Concept, not built yet', needs: [], image: creditrade, caseStudy: '/ventures/creditrade' },
];

/** Builds that match a need, strongest match first. "all" keeps the chosen order. */
export function forNeed<T extends WorkItem>(items: T[], need: Need | 'all'): T[] {
  if (need === 'all') return items;
  return items.filter((p) => p.needs.includes(need)).sort((a, b) => a.needs.indexOf(need) - b.needs.indexOf(need));
}
