/**
 * Sample content used when API_BASE_URL is not set (local dev / preview without backend).
 * All stories are fictional placeholders.
 */
import type { Article, BookingPackage, Category, Slot } from './types';

export const categories: Category[] = [
  { slug: 'gujarat', name: 'ગુજરાત', nameEn: 'Gujarat' },
  { slug: 'national', name: 'દેશ', nameEn: 'National' },
  { slug: 'business', name: 'વ્યાપાર', nameEn: 'Business' },
  { slug: 'sports', name: 'રમતગમત', nameEn: 'Sports' },
  { slug: 'entertainment', name: 'મનોરંજન', nameEn: 'Entertainment' },
  { slug: 'education', name: 'શિક્ષણ', nameEn: 'Education' }, // intentionally empty → empty state
];

const daysAgo = (d: number, h = 9) => {
  const t = new Date();
  t.setUTCDate(t.getUTCDate() - d);
  t.setUTCHours(h, 0, 0, 0);
  return t.toISOString();
};

export const articles: Article[] = [
  {
    slug: 'ahmedabad-riverfront-cycle-track-opens',
    title: 'અમદાવાદમાં રિવરફ્રન્ટ પર નવો સાયકલ ટ્રેક ખુલ્લો મુકાયો',
    summary: 'સાબરમતી કિનારે આઠ કિલોમીટર લાંબો સમર્પિત સાયકલ ટ્રેક સવારે છ વાગ્યાથી નાગરિકો માટે ઉપલબ્ધ રહેશે.',
    body: [
      'શહેરમાં સ્વસ્થ જીવનશૈલીને પ્રોત્સાહન આપવા માટે રિવરફ્રન્ટ પર આઠ કિલોમીટર લાંબો સમર્પિત સાયકલ ટ્રેક શરૂ કરવામાં આવ્યો છે.',
      'ટ્રેક પર દર બે કિલોમીટરે પીવાના પાણી અને આરામની વ્યવસ્થા કરવામાં આવી છે. સવારે છથી રાત્રે દસ વાગ્યા સુધી ટ્રેકનો ઉપયોગ કરી શકાશે.',
      'સ્થાનિક સાયકલિંગ ક્લબોએ આ પહેલને આવકારી છે અને દર રવિવારે સમૂહ સવારીનું આયોજન કરવાની જાહેરાત કરી છે.',
    ],
    category: 'gujarat',
    author: 'સમાચાર ડેસ્ક',
    publishedAt: daysAgo(0, 4),
    tags: ['અમદાવાદ', 'શહેર'],
  },
  {
    slug: 'surat-diamond-exports-festive-demand',
    title: 'તહેવારોની માંગથી સુરતના હીરા ઉદ્યોગમાં તેજીનો માહોલ',
    summary: 'નિકાસકારો કહે છે કે નવા ઓર્ડરના કારણે કારખાનાઓમાં વધારાની પાળી શરૂ કરવામાં આવી છે.',
    body: [
      'તહેવારોની સિઝનમાં વિદેશી બજારોમાંથી માંગ વધતાં સુરતના હીરા કારખાનાઓમાં કામકાજ ઝડપી બન્યું છે.',
      'ઉદ્યોગ સંગઠનના જણાવ્યા અનુસાર ઘણા એકમોએ વધારાની પાળી શરૂ કરી છે, જેનાથી કારીગરોને પણ ફાયદો થયો છે.',
    ],
    category: 'business',
    author: 'વ્યાપાર સંવાદદાતા',
    publishedAt: daysAgo(0, 6),
    tags: ['સુરત', 'હીરા'],
  },
  {
    slug: 'vadodara-heritage-walk-weekend',
    title: 'વડોદરામાં આ સપ્તાહાંતે હેરિટેજ વૉકનું આયોજન',
    summary: 'શહેરની ઐતિહાસિક ઇમારતોની વાર્તાઓ સાથે બે કલાકની વિનામૂલ્ય પદયાત્રા.',
    body: [
      'શહેરના ઐતિહાસિક વારસાથી યુવાનોને પરિચિત કરાવવા માટે સ્વયંસેવક સંસ્થા દ્વારા હેરિટેજ વૉકનું આયોજન કરવામાં આવ્યું છે.',
      'ભાગ લેવા ઇચ્છુક નાગરિકોએ અગાઉથી નોંધણી કરાવવી જરૂરી છે. વૉક સવારે સાત વાગ્યે શરૂ થશે.',
    ],
    category: 'gujarat',
    author: 'વડોદરા બ્યુરો',
    publishedAt: daysAgo(1),
  },
  {
    slug: 'rajkot-under-19-cricket-final',
    title: 'અંડર-19 ક્રિકેટ ફાઇનલમાં રાજકોટની ટીમનો રોમાંચક વિજય',
    summary: 'છેલ્લા ઓવરમાં બાર રનની જરૂર હતી ત્યારે ટીમે બે બોલ બાકી રાખીને મેચ જીતી લીધી.',
    body: [
      'જિલ્લા સ્તરની અંડર-19 ટુર્નામેન્ટની ફાઇનલમાં રાજકોટની ટીમે છેલ્લા ઓવરમાં રોમાંચક જીત મેળવી.',
      'ટીમના કોચે ખેલાડીઓના સંયમની પ્રશંસા કરી અને આગામી રાજ્ય સ્તરની સ્પર્ધા માટે તૈયારી શરૂ કરવાની વાત કરી.',
    ],
    category: 'sports',
    author: 'રમતગમત ડેસ્ક',
    publishedAt: daysAgo(1, 14),
    tags: ['ક્રિકેટ', 'રાજકોટ'],
  },
  {
    slug: 'monsoon-preparedness-review-meeting',
    title: 'આગામી ચોમાસા પહેલાં તૈયારીઓ માટે સમીક્ષા બેઠક',
    summary: 'રાજ્યોને જળનિકાલ અને આપત્તિ વ્યવસ્થાપન યોજનાઓ સમયસર પૂર્ણ કરવા સૂચના.',
    body: [
      'આગામી ચોમાસાને ધ્યાનમાં રાખીને રાષ્ટ્રીય સ્તરે સમીક્ષા બેઠક યોજાઈ, જેમાં જળનિકાલ અને આપત્તિ વ્યવસ્થાપન પર ચર્ચા થઈ.',
      'અધિકારીઓએ જણાવ્યું કે સંવેદનશીલ વિસ્તારોની યાદી અગાઉથી તૈયાર કરવામાં આવશે.',
    ],
    category: 'national',
    author: 'રાષ્ટ્રીય ડેસ્ક',
    publishedAt: daysAgo(2),
  },
  {
    slug: 'gujarati-film-festival-announced',
    title: 'ગુજરાતી ફિલ્મ મહોત્સવની તારીખો જાહેર, પંદર ફિલ્મો પ્રદર્શિત થશે',
    summary: 'ત્રણ દિવસના મહોત્સવમાં નવા દિગ્દર્શકોની ટૂંકી ફિલ્મો માટે અલગ વિભાગ રહેશે.',
    body: [
      'પ્રાદેશિક સિનેમાને પ્રોત્સાહન આપવા માટે ત્રણ દિવસના ગુજરાતી ફિલ્મ મહોત્સવનું આયોજન કરવામાં આવ્યું છે.',
      'આયોજકોના જણાવ્યા અનુસાર નવા દિગ્દર્શકોની ટૂંકી ફિલ્મો માટે અલગ સ્ક્રીનિંગ રાખવામાં આવશે.',
    ],
    category: 'entertainment',
    author: 'મનોરંજન ડેસ્ક',
    publishedAt: daysAgo(2, 12),
  },
  {
    slug: 'msme-digital-payments-adoption',
    title: 'નાના વેપારીઓમાં ડિજિટલ પેમેન્ટનો ઉપયોગ વધ્યો',
    summary: 'સર્વે મુજબ શહેરી વિસ્તારોના મોટાભાગના નાના દુકાનદારો હવે QR કોડથી ચુકવણી સ્વીકારે છે.',
    body: [
      'એક સર્વે અનુસાર શહેરી વિસ્તારોમાં નાના વેપારીઓમાં ડિજિટલ પેમેન્ટનો ઉપયોગ ઝડપથી વધ્યો છે.',
      'વેપારીઓનું કહેવું છે કે છૂટા પૈસાની સમસ્યા ઘટી છે અને હિસાબ રાખવો સરળ બન્યો છે.',
    ],
    category: 'business',
    author: 'વ્યાપાર સંવાદદાતા',
    publishedAt: daysAgo(3),
  },
  {
    slug: 'kabaddi-league-gujarat-team-camp',
    title: 'કબડ્ડી લીગ પહેલાં ગુજરાતની ટીમનો તાલીમ કેમ્પ શરૂ',
    summary: 'ત્રણ અઠવાડિયાના કેમ્પમાં ફિટનેસ અને રણનીતિ પર ખાસ ધ્યાન આપવામાં આવશે.',
    body: [
      'આગામી કબડ્ડી લીગ માટે ગુજરાતની ટીમનો ત્રણ અઠવાડિયાનો તાલીમ કેમ્પ શરૂ થયો છે.',
      'કોચિંગ સ્ટાફે જણાવ્યું કે યુવા ખેલાડીઓને આ વખતે વધુ તક આપવામાં આવશે.',
    ],
    category: 'sports',
    author: 'રમતગમત ડેસ્ક',
    publishedAt: daysAgo(4),
  },
];

export const packages: BookingPackage[] = [
  {
    id: 'display-ad',
    name: 'Display advertisement',
    nameGu: 'ડિસ્પ્લે જાહેરાત',
    description: 'Banner placement on the homepage and article pages for one day.',
    priceFrom: 4999,
    unit: 'per day',
  },
  {
    id: 'sponsored-story',
    name: 'Sponsored story',
    nameGu: 'પ્રાયોજિત લેખ',
    description: 'A labelled feature written with our desk and promoted on social media.',
    priceFrom: 14999,
    unit: 'per story',
  },
  {
    id: 'classified',
    name: 'Classified listing',
    nameGu: 'વર્ગીકૃત જાહેરાત',
    description: 'Text listing in classifieds: jobs, property, matrimonial, notices.',
    priceFrom: 799,
    unit: 'per listing',
  },
  {
    id: 'event-coverage',
    name: 'Event coverage request',
    nameGu: 'કાર્યક્રમ કવરેજ',
    description: 'Ask our reporters to cover your event. Subject to editorial approval.',
    priceFrom: 0,
    unit: 'enquiry',
  },
];

const SLOT_TEMPLATE = [
  { id: 'am', label: 'Morning (9:00 – 12:00)' },
  { id: 'pm', label: 'Afternoon (12:00 – 16:00)' },
  { id: 'eve', label: 'Evening (16:00 – 20:00)' },
];

/** Deterministic sample availability: Sundays are closed; one slot is booked on some days. */
export function mockSlots(packageId: string, date: string): Slot[] {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.getUTCDay() === 0) return [];
  const seed = d.getUTCDate() + packageId.length;
  return SLOT_TEMPLATE.map((s, i) => ({ ...s, available: (seed + i) % 4 !== 0 }));
}
