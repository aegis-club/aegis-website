import { ALBUMS } from '../data/gallery';
import { CLUB, PAGES } from '../data/club';
import { EVENTS, isUpcoming } from '../data/events';
import { MEMBERS } from '../data/members';
import { captureFlag, FLAG_COUNT } from './flags';

export interface Suggestion {
  label: string;
  hint: string;
  to: string;
}

export interface ShellResult {
  lines?: string[];
  to?: string;
  clear?: boolean;
}

const HELP = [
  'ls              list the pages',
  'open <page>     go to a page, such as: open events',
  'whois <name>    find a member',
  'events          list every event',
  'join            how to reach us',
  'flag <flag>     submit a flag you found',
  'clear           clear the screen',
  'Or type any name, event, or page.',
];

const membersTo = (name: string) => `/members?q=${encodeURIComponent(name)}`;

const INDEX: Suggestion[] = [
  ...PAGES.map((page) => ({ label: page.label, hint: 'page', to: page.to })),
  ...EVENTS.map((event) => ({ label: event.title, hint: event.when, to: `/events/${event.slug}` })),
  ...ALBUMS.map((album) => ({ label: `${album.name} photos`, hint: 'gallery', to: `/gallery?event=${album.slug}` })),
  ...[...new Map(MEMBERS.map((m) => [m.name.toLowerCase(), m])).values()].map((m) => ({
    label: m.name,
    hint: m.team === 'Faculty' ? 'faculty' : `${m.team.toLowerCase()}, ${m.role.toLowerCase()}`,
    to: membersTo(m.name),
  })),
];

/** Rank matches: label prefix first, then word prefix, then anywhere. */
const search = (query: string, limit: number) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return INDEX.map((item) => {
    const label = item.label.toLowerCase();
    const rank = label.startsWith(q) ? 0 : label.includes(` ${q}`) ? 1 : label.includes(q) ? 2 : 3;
    return { item, rank };
  })
    .filter(({ rank }) => rank < 3)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, limit)
    .map(({ item }) => item);
};

const TARGETED = /^(?:open|cd|whois)\s+/i;

export const suggest = (input: string): Suggestion[] => search(input.replace(TARGETED, ''), 6);

export const run = async (input: string): Promise<ShellResult> => {
  const [command = '', ...rest] = input.trim().split(/\s+/);
  const arg = rest.join(' ');

  switch (command.toLowerCase()) {
    case '':
      return {};
    case 'help':
    case '?':
      return { lines: HELP };
    case 'clear':
      return { clear: true };
    case 'ls': {
      const pages = PAGES.map((page) => (page.to === '/' ? 'home' : page.to.slice(1)));
      return { lines: [(arg.startsWith('-') && arg.includes('a') ? ['.flag', ...pages] : pages).join('  ')] };
    }
    case 'cat':
      if (arg === '.flag') return { lines: ['nrtvf{qbgsvyrf_gryy_frpergf}', '# 13 steps forward, 13 steps back'] };
      return { lines: [arg ? `cat: ${arg}: no such file` : 'Name a file, such as: cat <file>'] };
    case 'whoami':
      return { lines: ['guest. Type join to change that.'] };
    case 'sudo':
      return { lines: ['guest is not in the sudoers file. Type join to fix that.'] };
    case 'events':
      if (arg) break;
      return { lines: EVENTS.map((e) => `${isUpcoming(e) ? '*' : ' '} ${e.title}, ${e.when}`) };
    case 'email':
      return { lines: [CLUB.email] };
    case 'flag': {
      if (!arg) return { lines: ['Paste the whole flag, such as: flag aegis{...}'] };
      const result = await captureFlag(arg);
      if (result.status === 'wrong') return { lines: ['Not a flag. Check the encoding and try again.'] };
      if (result.status === 'repeat') return { lines: [`You already have that one. ${result.total}/${FLAG_COUNT} captured.`] };
      if (result.total === FLAG_COUNT)
        return { lines: [`Flag captured. ${FLAG_COUNT}/${FLAG_COUNT}. You think like one of us. Type join.`] };
      return { lines: [`Flag captured. ${result.total}/${FLAG_COUNT}.`] };
    }
    case 'open':
    case 'cd':
      if (!arg || arg === '~' || arg === '..') return { to: '/' };
      return search(arg, 1)[0] ?? { lines: [`No page called "${arg}". Type ls to list the pages.`] };
    case 'whois':
      if (!arg) return { lines: ['Add a name, such as: whois keshav'] };
      return { to: membersTo(arg) };
  }

  return search(input, 1)[0] ?? { lines: [`Nothing matches "${input.trim()}". Type help to list the commands.`] };
};
