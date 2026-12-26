import { esc, image, link, paragraphs, enquiryForm } from './ui.mjs';

const text = (value) => esc(String(value ?? ''));
const split = (value) => String(value ?? '').split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
const excerpt = (value, length = 180) => {
  const plain = String(value ?? '').replace(/\s+/g, ' ').trim();
  return plain.length > length ? `${plain.slice(0, length).replace(/\s+\S*$/, '')}…` : plain;
};
const slug = (value) => String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (items) => `<ul class="detail-list">${items.map((item) => `<li>${text(item)}</li>`).join('')}</ul>`;
const phoneLink = (phone) => link(`tel:${String(phone).replace(/[^+\d]/g, '')}`, phone);
const emailLink = (email) => link(`mailto:${email}`, email);
const sourceLink = (url, label = 'Read the published source') => /^https?:\/\//.test(String(url ?? '')) ? link(url, label) : '';
const heading = (eyebrow, title, intro = '') => `<div class="page-section-head"><p class="eyebrow">${text(eyebrow)}</p><h2 class="display">${text(title)}</h2>${intro ? `<p class="lede">${text(intro)}</p>` : ''}</div>`;
const section = (body, attributes = '') => `<section class="section wrap"${attributes ? ` ${attributes}` : ''}>${body}</section>`;
const facts = (entries) => `<dl class="fact-row">${entries.map(([label, value]) => `<div><dt>${text(label)}</dt><dd>${text(value)}</dd></div>`).join('')}</dl>`;
const empty = '<p data-empty hidden role="status">No matches just yet. Try another search or choose a different category.</p>';
const search = (id, label, placeholder) => `<div class="search-field"><label for="${text(id)}">${text(label)}</label><input id="${text(id)}" type="search" data-search placeholder="${text(placeholder)}" autocomplete="off"></div>`;
const filters = (categories) => `<div class="filter-bar" aria-label="Filter by category"><button type="button" data-filter="all" aria-pressed="true">All</button>${categories.map((category) => `<button type="button" data-filter="${text(category)}" aria-pressed="false">${text(category)}</button>`).join('')}</div>`;
const itemAttributes = (category = '') => `data-search-item${category ? ` data-filter-item data-category="${text(category)}"` : ''}`;
const card = ({ href, title, eyebrow, key, copy = '', extra = '', label = 'Discover more', attributes = '', alt = '' }) => `<article class="image-card" ${attributes}><a class="card-media" href="${text(href)}" aria-label="${text(title)}">${image(key, alt || title)}</a><div class="card-copy"><p class="eyebrow">${text(eyebrow)}</p><h3>${link(href, title, '')}</h3>${copy ? `<p>${text(copy)}</p>` : ''}${extra}${link(href, label)}</div></article>`;
const roomImages = ['stay-bedroom-1', 'stay-bedroom-2', 'stay-balcony', 'stay-seating', 'stay-bedroom-2', 'stay-villa-balcony', 'stay-balcony', 'stay-villa-balcony'];
const diningImages = { dhani: 'dine-hall', somapuraa: 'dine-cocktails', 'sagar-bar': 'dine-poolside', 'panch-mahal': 'panch-wide' };
const roomCategory = (room) => /villa/i.test(room.name) ? 'Villas' : /suite/i.test(room.name) ? 'Suites' : 'Rooms';
const offerCategory = (offer) => /empress|affair|for-two/.test(offer.slug) ? 'For two' : /family|families/i.test(offer.description) ? 'Family escapes' : /day-use/.test(offer.slug) ? 'Daycation' : 'Plan & save';
const offerImage = (offer) => ({ 'For two': 'dine-romantic', 'Family escapes': 'estate-pool-day', Daycation: 'estate-wide', 'Plan & save': 'stay-bedroom-2' })[offerCategory(offer)];
const articleCategory = (article) => {
  const title = article.title.toLowerCase();
  if (/wedding|banquet|proposal|dealers|event/.test(title)) return 'Celebrations';
  if (/dining|culinary|gourmet|cake/.test(title)) return 'Dining';
  if (/spa|yoga|wellness/.test(title)) return 'Wellbeing';
  if (/temple|seashell|shores|charms|rajasthani|ritual/.test(title)) return 'Culture & coast';
  return 'Palace life';
};
const articleImage = (article) => ({ Celebrations: 'celeb-mandap', Dining: 'dine-table', Wellbeing: 'exp-yoga', 'Culture & coast': 'story-pavilion', 'Palace life': 'estate-wide' })[articleCategory(article)];
const experienceCategory = (name) => {
  if (/welcome|puppet|folk/i.test(name)) return 'Culture & connection';
  if (/dining/i.test(name)) return 'At the table';
  if (/yoga|spa|salon|fitness|^pool$/i.test(name)) return 'Rest & wellbeing';
  if (/parking|gift/i.test(name)) return 'Palace conveniences';
  return 'Play & discover';
};
const galleryPhotos = [
  ['hero-aerial', 'The palace from above', 'The palace'],
  ['estate-wide', 'A palace on the Bay of Bengal', 'The palace'],
  ['story-pavilion', 'Palace architecture and pavilion', 'The palace'],
  ['story-reception', 'A welcome at the palace', 'The palace'],
  ['estate-pool-day', 'The pool in daylight', 'The palace'],
  ['estate-pool-night', 'The palace pool after dark', 'The palace'],
  ['invite-dusk', 'The palace at dusk', 'The palace'],
  ['stay-bedroom-1', 'Palace accommodation photography — bedroom', 'Accommodations'],
  ['stay-bedroom-2', 'Palace accommodation photography — bedroom interiors', 'Accommodations'],
  ['stay-balcony', 'Palace accommodation photography — balcony', 'Accommodations'],
  ['stay-bath', 'Palace accommodation photography — bathroom', 'Accommodations'],
  ['stay-seating', 'Palace accommodation photography — seating area', 'Accommodations'],
  ['stay-stair', 'Palace accommodation photography — staircase', 'Accommodations'],
  ['stay-villa-balcony', 'Palace accommodation photography — villa balcony', 'Accommodations'],
  ['dine-hall', 'Dining at the palace', 'Dining'],
  ['dine-table', 'A table set for an occasion', 'Dining'],
  ['dine-cocktails', 'Cocktails at the palace', 'Dining'],
  ['dine-poolside', 'Dining by the pool', 'Dining'],
  ['dine-romantic', 'An intimate dining setting', 'Dining'],
  ['panch-wide', 'Panch Mahal by the sea', 'Dining'],
  ['panch-gazebo', 'The Panch Mahal gazebos', 'Dining'],
  ['panch-detail', 'Details of Panch Mahal', 'Dining'],
  ['panch-ledge', 'A waterside view of Panch Mahal', 'Dining'],
  ['exp-dance', 'Rajasthani folk performance', 'Experiences'],
  ['exp-hightea', 'Palace high tea', 'Experiences'],
  ['story-hightea', 'Time for tea at the palace', 'Experiences'],
  ['exp-puppet', 'The Rajasthani puppet show', 'Experiences'],
  ['exp-yoga', 'Yoga by the beach', 'Experiences'],
  ['exp-volleyball', 'A game of beach volleyball', 'Experiences'],
  ['celeb-ballroom', 'A palace ballroom setting', 'Celebrations'],
  ['celeb-banquet', 'A banquet at the palace', 'Celebrations'],
  ['celeb-mandap', 'A wedding mandap by the sea', 'Celebrations'],
  ['celeb-pathway', 'A celebration pathway', 'Celebrations'],
  ['celeb-stage', 'The stage is set', 'Celebrations'],
  ['celeb-stair', 'The grand staircase dressed for a celebration', 'Celebrations'],
];
const galleryItem = ([key, caption, category]) => `<figure class="image-card" data-filter-item data-category="${text(category)}"><button type="button" class="card-media" data-lightbox data-src="/media/${text(key)}-1600.webp" data-caption="${text(caption)}" aria-label="${text(`Enlarge: ${caption}`)}">${image(key, caption)}</button><figcaption class="card-copy"><p class="eyebrow">${text(category)}</p><p>${text(caption)}</p></figcaption></figure>`;

function offerBody(offer) {
  const parts = split(offer.description);
  let mode = '';
  let pending = [];
  let result = '';
  const flush = () => { if (pending.length) { result += list(pending); pending = []; } };
  for (const part of parts) {
    if (/^(available in:|inclusions:|inclusions & cancellation)$/i.test(part)) {
      flush();
      mode = part;
      result += `<h2>${text(part.replace(/:$/, ''))}</h2>`;
    } else if (mode) {
      pending.push(part);
    } else {
      result += paragraphs([part]);
    }
  }
  flush();
  return result;
}

function articleBody(article) {
  return article.paragraphs.map((part) => {
    const isHeading = part.length < 110 && !/[.!;]$/.test(part.trim()) && !/^(https?:|www\.)/.test(part);
    return isHeading ? `<h2>${text(part)}</h2>` : paragraphs([part]);
  }).join('');
}

const policyNotes = {
  'Booking Terms': 'The wording below describes a booking made directly with the hotel. Browsing this website or preparing an enquiry does not make a booking or take payment.',
  'Cancellation Rules': 'Unconfirmed seven-day schedule from the published source. This differs from the 72-hour group schedule and individual offer terms. The seven-day boundary overlaps in the source. Do not use this schedule to calculate your cancellation charge without written confirmation.',
  '1. General Hotel Policies': 'Group-wide guidance, not a room-category guarantee. Visitor access conflicts with the palace FAQ; the generic three-person occupancy does not match all eight room categories. Child-age rules can differ from package terms. Confirm visitor permissions, occupancy, child charges and applicable cash limits with reservations.',
  '2. Reservation & Guarantee Policies': 'The group source lists smoking/non-smoking as a possible request, but the palace FAQ says all rooms are non-smoking. Do not assume a smoking room can be reserved.',
  '3. Cancellation & No-Show Policy': 'Unconfirmed group schedule. This differs from the separate seven-day schedule and package-specific cancellation and no-show terms. The source does not specify a 24–48-hour cancellation band. Ask reservations for the exact rules applying to your booking.',
  '4. Arrival & Departure Policy': 'These are published group charge bands. Confirm the charge and availability for your actual arrival or departure time, including times not covered below; individual offers may specify different benefits.',
  '5. Payment & Billing Policy': 'Published hotel payment guidance only; this site does not process payments. The group source describes both per-stay and annual cash limits, different wording at the ₹50,000 PAN threshold, and exceptions for approved corporate credit. Ask the hotel Accounts team which rules apply before arranging payment.',
  '7. Cancellation & No-Show Policy': 'The source labels this section “Cancellation & No-Show Policy”, but its text concerns guest conduct. It is retained here under Guest conduct rather than treated as another cancellation schedule.',
  '10. Kids Club, Children & Family Policy': 'Group-wide Kids Club guidance lists ages 3–12, while the palace activities catalogue groups children’s activities as ages 1–7. These are not the same admission promise. Confirm the available programme, supervision, age eligibility and any charges for your child.',
  '14. Photography, Videography & Promotional Media Consent': 'The palace FAQ says professional cameras and DSLRs are not permitted; this group policy discusses prior written approval for professional shoots. Do not assume a camera or shoot is allowed. Obtain a property-specific answer before bringing equipment.',
  '21. Accessibility Policy': 'This is group-wide accessibility guidance. Confirm the exact accessible room, route, bathroom features and support you need at Kaldan before making a reservation.',
};

export function getPages(content) {
  const pages = [];
  const { rooms, dining, experiences, activities, venues, offers, articles, about, juju, faqs, policies, contact, location, gallery } = content;
  const add = (path, title, description, eyebrow, headline, heroImage, body) => pages.push({ path, title, description, eyebrow, headline, image: heroImage, body });
  const enquiry = (title = 'Make room for something memorable', intro = 'Tell our reservations team about your dates, guests and wishes. They can confirm the details for your visit.') => section(`${heading('Your palace escape', title, intro)}<p>${link('/contact-us/', 'Enquire about your visit', 'button')} ${phoneLink(contact.reservationsPhone)}</p>`);
  const accommodationCard = (room, index) => card({ href: `/accommodations/${room.slug}/`, title: room.name, eyebrow: roomCategory(room), key: roomImages[index % roomImages.length], alt: 'Palace accommodation photography; room category not verified', copy: excerpt(room.description), extra: `${facts([['Area', room.area], ['Occupancy', `${room.occupancy} guests`]])}<p>Palace accommodation photography</p>`, label: 'Explore this accommodation', attributes: itemAttributes(roomCategory(room)) });
  const diningCard = (venue) => card({ href: `/dining/${venue.slug}/`, title: venue.name, eyebrow: 'At the palace table', key: diningImages[venue.slug] || 'dine-table', alt: 'Dining photography from the palace collection', copy: venue.description, label: 'Hours & details' });
  const offerCard = (offer) => card({ href: `/offers/${offer.slug}/`, title: offer.title, eyebrow: offerCategory(offer), key: offerImage(offer), alt: 'Palace photography illustrating a stay offer', copy: split(offer.description)[0], label: 'View inclusions & terms', attributes: itemAttributes(offerCategory(offer)) });
  const journalCard = (article) => {
    const available = Array.isArray(article.paragraphs) && article.paragraphs.some((part) => part.trim());
    return card({ href: available ? `/blogs/${article.slug}/` : article.source, title: article.title, eyebrow: available ? articleCategory(article) : 'External source article', key: articleImage(article), alt: 'Palace collection photography accompanying the journal', copy: article.summary, extra: available ? '' : '<p>The full article is not available in this edition. This link opens the original hotel website.</p>', label: available ? 'Read the story' : 'Read on the original website (external)', attributes: itemAttributes(articleCategory(article)) });
  };

  add('/about-us/', 'About Kaldan Samudhra Palace', 'Discover the story, Rajasthani architecture and heartfelt hospitality of Kaldan Samudhra Palace in Mahabalipuram.', 'The immortal palace', 'A royal spirit. A coastal soul.', 'story-pavilion',
    section(`<div class="editorial-grid"><div>${heading('Our story', 'Born of craft. Built for connection.')}${paragraphs(about.paragraphs.slice(0, 2))}</div><figure>${image('story-reception', 'The palace reception and architectural detail')}<figcaption>Rajasthani inspiration on the shores of Mahabalipuram.</figcaption></figure></div>${facts([['The estate', '10 acres'], ['Opened', '9 December 2021'], ['Our promise', 'Service from the heart']])}`) +
    section(`${heading('Our promise', 'Service from the heart')}<div class="prose">${paragraphs(about.paragraphs.slice(2, 3))}${link('/about-juju/', 'Meet the spirit of JUJU')}</div>`) +
    section(`${heading('The people & the group', 'The vision behind the palace', 'Learn about the leadership and the wider Accord Group, as described in the hotel’s published story.')}<div class="faq-list">${about.paragraphs.slice(3).map((part) => { const separator = part.indexOf(':'); return `<details><summary>${text(separator > -1 ? part.slice(0, separator) : 'The Accord story')}</summary><div class="prose">${paragraphs([separator > -1 ? part.slice(separator + 1).trim() : part])}</div></details>`; }).join('')}</div>`) + enquiry());

  add('/accommodations/', 'Rooms, Suites & Villas', 'Explore all eight accommodation categories at Kaldan Samudhra Palace, with room areas, occupancy and amenities.', 'Stay at the palace', 'Your own little kingdom.', 'stay-bedroom-2',
    section(`${heading('Eight ways to stay', 'From a room for two to a villa for nine.', 'Compare the space and amenities that suit your stay. Photographs are from the palace accommodation collection and are not verified depictions of individual room categories.')}${search('room-search', 'Find your accommodation', 'Search rooms, suites or villas')}${filters(['Rooms', 'Suites', 'Villas'])}<div class="card-grid">${rooms.map(accommodationCard).join('')}</div>${empty}`, 'data-search-scope data-filter-scope') +
    section(`${heading('Before you arrive', 'A few thoughtful details.')}<div class="info-grid"><div class="info-card"><h3>Arrival & departure</h3><p>Check-in is at 3:00 PM; check-out is at 12:00 PM. Early arrival and late departure require confirmation and may be chargeable.</p></div><div class="info-card"><h3>Your travelling party</h3><p>Category occupancies are listed above. Confirm the permitted adult/child mix, extra beds, cots and any additional charges with reservations; group policy and individual packages use different age rules.</p></div><div class="info-card"><h3>Plan with confidence</h3><p>All rooms are non-smoking. Let the team know about accessibility needs and essential room features before you book.</p>${link('/faqs/', 'Read guest questions')} ${link('/terms-conditions/', 'Explore stay policies')}</div></div>`) + enquiry());

  rooms.forEach((room, index) => {
    const category = roomCategory(room);
    const caution = room.slug === 'premium-palace-suite' ? '<p><strong>A detail to confirm:</strong> the published description specifies a 49-inch television, while the amenity list specifies 52 inches. Please ask reservations to confirm the current specification.</p>' : /executive-villa/.test(room.slug) ? '<p><strong>A detail to confirm:</strong> the description refers to a Jacuzzi, while the amenity list specifies a bathtub. Confirm the bathing features, floor and view of your allocated villa with reservations.</p>' : '';
    add(`/accommodations/${room.slug}/`, room.name, `${room.name} at Kaldan Samudhra Palace: ${room.area}, listed occupancy ${room.occupancy}. View the complete amenity list and enquire.`, category, room.name, roomImages[index % roomImages.length],
      section(`${facts([['Room area', room.area], ['Listed occupancy', `${room.occupancy} guests`], ['Collection', category]])}<div class="editorial-grid"><div class="prose">${paragraphs([room.description])}${caution}<p>Listed occupancy is category-specific. Please confirm your party’s adult/child mix, bedding, charges and any essential room requirements before reserving.</p>${link(`/contact-us/?room=${encodeURIComponent(room.name)}`, 'Enquire about this accommodation', 'button')}</div><figure>${image(roomImages[index % roomImages.length], 'Palace accommodation photography; not a verified photograph of this room category')}<figcaption>Palace accommodation photography. These images illustrate the palace collection, not a verified view of this specific room category.</figcaption></figure></div>`) +
      section(`${heading('Considered comforts', 'Your complete amenity list', 'Amenities below are listed for this category in the hotel’s published accommodation information.')}${list(room.amenities)}<p>${sourceLink(room.source, 'View published accommodation information')}</p>`) +
      section(`${heading('Continue your stay', 'A little more to look forward to.')}<div class="info-grid"><div class="info-card"><h3>At the table</h3><p>Explore all-day dining, the bars and Panch Mahal.</p>${link('/dining/', 'Discover dining')}</div><div class="info-card"><h3>Palace rituals</h3><p>From a Rajasthani welcome to sunrise yoga and high tea.</p>${link('/experiences/', 'Explore experiences')}</div><div class="info-card"><h3>Compare your options</h3><p>See room areas, occupancies and the other palace categories.</p>${link('/accommodations/', 'All accommodations')}</div></div>`) + enquiry('Let us help you choose your stay'));
  });

  add('/dining/', 'Dining at Kaldan Samudhra Palace', 'Discover Dhani, Somapuraa, Sagar Bar and Panch Mahal, with published dining hours and details.', 'A taste of the palace', 'Every table tells a story.', 'dine-hall',
    section(`${heading('Four distinctive settings', 'From the world’s flavours to India’s royal kitchens.', 'Find a convivial meal, a quiet drink or a table by the water. Please reconfirm opening hours, menus, reservations and current prices before your visit.')}<div class="card-grid">${dining.map(diningCard).join('')}</div>`) +
    section(`<div class="editorial-grid"><figure>${image('dine-romantic', 'An intimate dining setting at the palace')}</figure><div>${heading('Just for you', 'An occasion of your own.')}<p>The palace’s unique dining experiences offer intimate settings at the Taj Deck, Gazebo and Beach Deck. The published experience rate starts at ₹16,000++ for one occasion; the current menu, taxes, capacity and price must be reconfirmed.</p><p>The Royal Affair package asks for dinner reservations at least 24 hours ahead. Ask the team which advance notice applies to your chosen experience.</p>${link('/experiences/', 'Explore unique dining')} ${link('/contact-us/', 'Enquire about a table', 'button outline')}</div></div>`) +
    section(`${heading('Good to know', 'Before you take your seat.')}<div class="prose"><p>Dhani’s published FAQ asks guests to pre-book. Tell the dining team about allergies and dietary requirements in advance; the FAQ lists vegetarian, vegan and Jain-friendly dishes.</p><p>A dining reservation does not include access to the swimming pool or beach. Confirm any separately booked day-use package directly with the hotel.</p>${link('/faqs/', 'Dining & access questions')}</div>`));

  dining.forEach((venue) => {
    const isPanch = venue.slug === 'panch-mahal';
    add(`/dining/${venue.slug}/`, venue.name, excerpt(venue.description, 155), 'Dining at the palace', venue.name, diningImages[venue.slug] || 'dine-hall',
      section(`<div class="editorial-grid"><div class="prose">${paragraphs([venue.description])}${isPanch ? '<p><strong>Please confirm before visiting:</strong> the published material describes Panch Mahal as forthcoming and mentions a soft opening from 2 October without a year. Current operating status, service hours, menu and prices are not confirmed in that material.</p>' : '<p>Hours and rates below are published guidance, not a live menu or table-availability check. Please reconfirm current prices, taxes and opening hours with the hotel.</p>'}${link('/contact-us/', 'Enquire about dining', 'button')}</div><figure>${image(diningImages[venue.slug] || 'dine-table', 'Dining photography from the palace collection')}<figcaption>Dining at Kaldan Samudhra Palace.</figcaption></figure></div>`) +
      section(`${heading(isPanch ? 'The published concept' : 'Plan your meal', isPanch ? 'Five royal cuisines. One seaside setting.' : 'Hours, flavours & service.')}<div class="prose">${paragraphs(venue.details)}${sourceLink(venue.source, 'Read the restaurant’s published information')}</div>`) +
      section(`${heading('More at the palace', 'A table for every mood.')}<div class="card-grid three">${dining.filter((other) => other.slug !== venue.slug).map(diningCard).join('')}</div>`) + enquiry('Shall we set the scene?', 'Contact the team to discuss your date, party size, dietary needs and preferred dining setting.'));
  });

  add('/experiences/', 'Palace Experiences', 'Explore 18 palace experiences, from Rajasthani culture and high tea to yoga, spa, swimming and recreation.', 'The art of being here', 'Let the day unfold.', 'exp-dance',
    section(`<div class="editorial-grid"><figure>${image('exp-hightea', 'Palace high tea')}</figure><div>${heading('A rhythm of your own', 'A little culture. A little calm.')}<p>A traditional welcome, a sunrise by the sea, an evening of Rajasthani folk dance: discover the rituals and recreations that shape a palace stay.</p>${facts([['High tea', '5:00 PM–6:00 PM'], ['Pool', '7:00 AM–8:00 PM'], ['Spa & salon', '10:00 AM–8:00 PM']])}<p>Published schedules and charges are a guide. Confirm the programme, age restrictions, reservations, taxes and any package inclusions with the team.</p></div></div>`) +
    section(`${heading('Find your moment', 'Experiences for every pace.')}${search('experience-search', 'Search experiences', 'Try yoga, high tea or kayaking')}${filters([...new Set(experiences.map((experience) => experienceCategory(experience.name)))])}<div class="info-grid">${experiences.map((experience) => `<article class="info-card" id="experience-${text(slug(experience.name))}" ${itemAttributes(experienceCategory(experience.name))}><p class="eyebrow">${text(experienceCategory(experience.name))}</p><h3>${text(experience.name)}</h3>${paragraphs([experience.description])}${experience.details.length ? list(experience.details) : ''}${experience.details.some((detail) => /₹/.test(detail)) ? '<p>Published rate; current pricing, taxes and availability to be reconfirmed.</p>' : ''}</article>`).join('')}</div>${empty}`, 'data-search-scope data-filter-scope') +
    section(`${heading('A few practical things', 'Enjoy the palace thoughtfully.')}<div class="prose"><p>Swimwear is mandatory in the pool; cotton clothing is not permitted. Children must be supervised. Follow staff instructions and coastal safety notices; a beach visit is not an assurance of safe sea swimming.</p><p>Published spa guidance sets a minimum treatment age of 16, with parental consent below 18. Mention health conditions and allergies when enquiring. General group policies and the daily palace programme should be reconfirmed.</p>${link('/activities/', 'See all 34 recreation activities')} ${link('/terms-conditions/', 'Read facility policies')}</div>`) + enquiry('Find your favourite palace moment'));

  add('/activities/', 'Activities for Families & Guests', 'Browse all 34 published children’s and adult recreation activities at Kaldan Samudhra Palace.', 'Time well spent', 'Play a little. Stay a little longer.', 'exp-volleyball',
    section(`${heading('For the young & young at heart', 'Make space for a little play.', 'Browse the palace’s published recreation catalogue. The children’s activity grouping is labelled ages 1–7; this is not a guarantee of supervised Kids Club admission. Confirm the programme, age eligibility, supervision, timings and any charges with the hotel.')}${search('activity-search', 'Find an activity', 'Search games or recreation')}${filters([...new Set(activities.map((activity) => activity.category))])}<div class="info-grid">${activities.map((activity) => `<article class="info-card" ${itemAttributes(activity.category)}><p class="eyebrow">${text(activity.category)}</p><h3>${text(activity.name)}</h3>${activity.description ? paragraphs([activity.description]) : ''}</article>`).join('')}</div>${empty}`, 'data-search-scope data-filter-scope') +
    section(`<div class="editorial-grid"><figure>${image('exp-puppet', 'Rajasthani puppet show at the palace')}</figure><div>${heading('Beyond the games', 'A palace full of possibilities.')}<p>Discover the puppet show, hobby studio, karaoke, air hockey, billiards, shooting arena and more in the experience collection, including published rates where provided.</p><p>The group Kids Club policy lists ages 3–12 with registration and supervision requirements. Ask the team which facilities and arrangements apply to your family at Kaldan.</p>${link('/experiences/', 'Explore palace experiences')} ${link('/terms-conditions/', 'Children & family policies')}</div></div>`) + enquiry('A stay for the whole family'));

  const venueCards = (collection) => collection.map((venue) => `<article class="info-card" id="venue-${text(slug(venue.name))}"><p class="eyebrow">${venue.capacities.length ? 'Published venue specifications' : 'Celebration setting'}</p><h3>${text(venue.name)}</h3>${paragraphs([venue.description])}${venue.area ? facts([['Published area', venue.area]]) : ''}${venue.capacities.length ? `<details><summary>View all seating capacities</summary>${list(venue.capacities)}</details>` : '<p>Area and guest capacity are not published for this setting. Please ask the events team to confirm suitability for your plans.</p>'}</article>`).join('');
  const capacityNote = '<p>Capacities vary by layout, stage and event requirements. Published imperial and metric areas are reproduced as supplied; some conversions do not agree. Please request a current floor plan and confirmed dimensions, permitted capacity and layout before contracting.</p>';
  add('/kaldan-weddings/', 'Weddings at Kaldan Samudhra Palace', 'Explore beachfront wedding settings, Sundarabagh Lawn, Royal Darbara, celebration villas and palace venue capacities.', 'Your forever, royally', 'A love story. A palace. The sea.', 'celeb-mandap',
    section(`<div class="editorial-grid"><div>${heading('A setting worthy of your story', 'From the first look to the final dance.')}<p>An ocean-facing lawn, a grand ballroom, a poolside pavilion and villas created for the wedding party: bring your celebrations together in a palace on the Bay of Bengal.</p>${facts([['Sundarabagh', 'Up to 3,000 guests'], ['Royal Darbara', 'Up to 1,000 guests'], ['Villa collection', 'Yuvaraaj & Yuvaraani']])}${link('/contact-us/', 'Begin your wedding enquiry', 'button')}</div><figure>${image('celeb-stair', 'Grand staircase dressed for a palace celebration')}</figure></div>`) +
    section(`${heading('Places for your moments', 'Explore the wedding settings.', 'From Haldi and Mehendi to a seaside ceremony and a grand reception, find a setting to discuss with the events team.')}${capacityNote}<div class="info-grid">${venueCards(venues)}</div>`) +
    section(`${heading('Bring it all together', 'Plan the complete celebration.')}<div class="info-grid"><div class="info-card"><h3>Stay close to your guests</h3><p>Explore all eight accommodation categories. The Luxury Villa category includes three-bedroom villas with a private pool and listed occupancy of nine.</p>${link('/accommodations/luxury-villa/', 'Discover the Luxury Villa')}</div><div class="info-card"><h3>A menu for the occasion</h3><p>Discuss your cuisine preferences, dietary requirements and dining settings with the team.</p>${link('/dining/', 'Explore palace dining')}</div><div class="info-card"><h3>Make an informed plan</h3><p>Share your dates, event sequence, guest count, room requirements and preferred seating. Request a written quotation, vendor permissions, weather contingency and cancellation terms.</p>${link('/events-conferences/', 'Compare meeting & banquet spaces')}</div></div>`) + enquiry('Begin your forever by the sea', 'Our team can help you discuss dates, spaces and the details of your celebration. An enquiry is not a venue reservation.'));

  add('/events-conferences/', 'Meetings, Conferences & Events', 'Compare Kaldan’s ballroom, meeting and outdoor event spaces, with published areas and complete seating capacities.', 'Meet with distinction', 'A grand setting for your next chapter.', 'celeb-ballroom',
    section(`${heading('From a boardroom to a ballroom', 'Bring people together, beautifully.', 'Plan a focused meeting, a conference or a celebration with space to suit the occasion.')}${facts([['Gaja boardroom', '16 guests'], ['Diwan 1 & Diwan 2', '100 guests each'], ['Royal Darbara', '1,000 theatre-style']])}<p>Royal Darbara can be divided into Mewar, Marwar and Shekhawati. Its published pre-function area is 2,564 sq. ft.; each Diwan description lists a 1,932 sq. ft. pre-function area.</p>${capacityNote}<div class="info-grid">${venueCards(venues.filter((venue) => venue.capacities.length))}</div>`) +
    section(`<div class="editorial-grid"><figure>${image('celeb-banquet', 'A palace banquet setting')}</figure><div>${heading('The details that matter', 'Build your brief with us.')}<p>Tell the team your preferred dates, delegate count, seating layout, stage needs and accommodation requirements. Confirm the audio-visual setup, connectivity, accessibility, menus and event-specific arrangements before finalising.</p><p>Gaja’s description lists audio-visual technology, air-conditioning and Wi-Fi. Equipment and service inclusions for other spaces should be specified in your quotation.</p>${link('/contact-us/', 'Enquire about an event', 'button')} ${link('/kaldan-weddings/', 'Explore all celebration settings')}</div></div>`) + enquiry('Let’s plan a gathering to remember'));

  // Summer packages stay readable at their own address but are not promoted out of season.
  const promoted = offers.filter((offer) => !/summer/i.test(offer.title));
  add('/offers/', 'Palace Offers & Packages', 'Explore published stay offers and packages, with inclusions and conditions to reconfirm with reservations.', 'An invitation to escape', 'More reasons to make it a palace stay.', 'invite-dusk',
    section(`${heading('Find your invitation', 'A stay with something extra.', 'These are published offers, not a live rate or availability feed. Seasonal validity, current pricing, taxes, included benefits and cancellation terms must be reconfirmed with reservations before booking.')}${search('offer-search', 'Find an offer', 'Search family, romance or day use')}${filters([...new Set(promoted.map(offerCategory))])}<div class="card-grid">${promoted.map(offerCard).join('')}</div>${empty}`, 'data-search-scope data-filter-scope') + enquiry('Find the offer that fits your plans'));

  offers.forEach((offer) => {
    const familyNote = offer.slug === 'summer-crown-escape' ? '<p><strong>Please clarify this package:</strong> the source includes both late check-out until 1 PM and a separate two-hour early/late benefit subject to availability. Its family-of-four inclusion and under-10 child rule must be checked against the selected room category and general child policy.</p>' : '';
    add(`/offers/${offer.slug}/`, offer.title, excerpt(split(offer.description)[0], 155), 'A palace invitation', offer.title, offerImage(offer),
      section(`${heading('Before you plan', 'An invitation, subject to confirmation.')}<div class="prose"><p>Seasonal offers and current pricing must be reconfirmed with our reservations team. This page preserves the published package details; it does not confirm live availability, a current discount or a booking. Ask for the valid stay dates, eligible category, taxes, final inclusions and applicable cancellation terms in writing.</p>${familyNote}${offer.slug === 'day-use-package' ? '<p>The source says “valid from 2 March 2026” but does not give an end date. The minibar and high tea are separately chargeable as listed below. Ask the team to confirm the day-use hours and access included in your booking.</p>' : ''}${link('/contact-us/', 'Enquire about this offer', 'button')}</div>`) +
      section(`<div class="prose">${heading('Published package details', 'What’s included, and what to know.')}${offerBody(offer)}<p>${sourceLink(offer.source, 'View the original offer')}</p><p>Where these terms differ from the general policy page, do not assume either schedule applies: request the conditions for your specific reservation.</p>${link('/terms-conditions/', 'Read the policy reference')}</div>`) +
      section(`${heading('Make it your own', 'Find your palace accommodation.')}<p>Compare all eight room, suite and villa categories, including their published areas, occupancies and amenities.</p>${link('/accommodations/', 'Explore the accommodation collection', 'button outline')} ${link('/offers/', 'See all palace offers')}`) + enquiry('Shall we help you plan this escape?'));
  });

  add('/blogs/', 'The Palace Journal', 'Read palace stories, travel inspiration, dining features and celebration ideas from Kaldan Samudhra Palace.', 'The palace journal', 'Stories from the shore.', 'story-pavilion',
    section(`${heading('Places, people & palace life', 'A little inspiration for your next chapter.', 'Explore the hotel’s published journal. Some stories describe past events, seasonal offers or services; reconfirm current details when planning your visit.')}${search('journal-search', 'Search the journal', 'Search weddings, dining or Mahabalipuram')}${filters([...new Set(articles.map(articleCategory))])}<div class="card-grid three">${articles.map(journalCard).join('')}</div>${empty}`, 'data-search-scope data-filter-scope'));
  articles.filter((article) => Array.isArray(article.paragraphs) && article.paragraphs.some((part) => part.trim())).forEach((article) => {
    const related = articles.filter((other) => other.slug !== article.slug && other.paragraphs?.length && articleCategory(other) === articleCategory(article)).slice(0, 3);
    add(`/blogs/${article.slug}/`, article.title, excerpt(article.paragraphs[0], 155), `The palace journal · ${articleCategory(article)}`, article.title, articleImage(article),
      section(`<article class="prose"><p class="eyebrow">From the hotel’s published journal</p><p>Journal features may refer to past events, seasonal packages or earlier service information. Confirm current facilities, rates and arrangements directly with the hotel.</p>${articleBody(article)}<p>${sourceLink(article.source, 'Read the original published story')}</p>${link('/blogs/', 'Back to the palace journal')}</article>`) +
      (related.length ? section(`${heading('Keep exploring', 'More from the palace journal.')}<div class="card-grid three">${related.map(journalCard).join('')}</div>`) : '') + enquiry());
  });

  add('/gallery/', 'Palace Gallery', 'Explore photographs, films and the original virtual tour of Kaldan Samudhra Palace.', 'A palace in pictures', 'Consider this your first look.', 'estate-wide',
    section(`${heading('The art of the palace', 'A glimpse of what awaits.', 'Explore the architecture, accommodation collection, dining, cultural experiences and celebration settings.') }<div class="card-grid">${card({ href: '/gallery/images/', title: 'The photograph collection', eyebrow: 'Still moments', key: 'story-pavilion', copy: 'Look closer at the spaces and details of palace life.', label: 'Explore photographs' })}${card({ href: '/gallery/videos/', title: 'The palace in motion', eyebrow: 'Films', key: 'panch-wide', copy: 'See the palace, Sagar Bar and Panch Mahal in films you can play at your own pace.', label: 'Watch the films' })}</div>`) +
    section(`${heading('From the collection', 'Moments worth lingering over.')}<div class="card-grid three">${[galleryPhotos[1], galleryPhotos[7], galleryPhotos[14], galleryPhotos[19], galleryPhotos[23], galleryPhotos[31]].map(galleryItem).join('')}</div><p>Accommodation photographs illustrate the palace collection and are not verified images of individual room categories.</p>`) +
    section(`${heading('Look around', 'A different perspective.')}<p>Explore the hotel’s original 360-degree experience on its source website.</p>${sourceLink(gallery.tourUrl, 'Open the original virtual tour (external)')}`));

  add('/gallery/images/', 'Palace Photograph Collection', 'Browse palace, accommodation, dining, experience and celebration photographs from Kaldan Samudhra Palace.', 'The photograph collection', 'Every detail, a discovery.', 'story-pavilion',
    section(`${heading('Take a closer look', 'Find your favourite view.', 'Choose a collection and select a photograph to enlarge it. Accommodation images are palace photography, not verified depictions of particular room categories.')}${filters([...new Set(galleryPhotos.map((photo) => photo[2]))])}<div class="card-grid three">${galleryPhotos.map(galleryItem).join('')}</div>${empty}<p>${link('/gallery/videos/', 'See the palace in motion')} ${link('/gallery/', 'Back to the gallery')}</p>`, 'data-filter-scope'));

  const films = [
    { title: 'A palace by the sea', source: 'palace-film.mp4', poster: 'hero-aerial', description: 'A visual introduction to the estate and its coastal setting.' },
    { title: 'Sagar Bar', source: 'dine-sagar.mp4', poster: 'dine-poolside', description: 'A closer look at the poolside dining setting.' },
    { title: 'Panch Mahal', source: 'panch.mp4', poster: 'panch-wide', description: 'The seaside gazebos and the setting of Panch Mahal. Confirm current operating details before visiting.' },
  ];
  add('/gallery/videos/', 'Palace Films', 'Watch films of the palace, Sagar Bar and Panch Mahal with native playback controls.', 'The palace in motion', 'Let the pictures take you there.', 'panch-wide',
    section(`${heading('A moving portrait', 'Press play, and escape for a moment.', 'Films play only when you choose. Use each player’s controls to pause, adjust sound or enter full screen.')}<div class="card-grid">${films.map((film) => `<figure class="image-card"><video controls playsinline preload="none" poster="/media/${text(film.poster)}-1600.webp" aria-label="${text(film.title)}"><source src="/media/${text(film.source)}" type="video/mp4"><p>Your browser does not support this player. ${link(`/media/${film.source}`, 'Open the video file')}</p></video><figcaption class="card-copy"><h3>${text(film.title)}</h3><p>${text(film.description)}</p></figcaption></figure>`).join('')}</div><p>${link('/gallery/images/', 'Explore the photograph collection')} ${link('/gallery/', 'Back to the gallery')}</p>`));

  add('/location/', 'Location & Directions', 'Find Kaldan Samudhra Palace on East Coast Road, Devaneri, Mahabalipuram, and discover nearby travel hubs and attractions.', 'On the Bay of Bengal', 'A little closer to getting away.', 'estate-wide',
    section(`<div class="editorial-grid"><div>${heading('Find your way to the palace', 'Mahabalipuram, by the sea.')}<address>${text(contact.address)}</address>${paragraphs(location.paragraphs.slice(0, 1))}<p>${sourceLink(location.directionsUrl, 'Open directions in Google Maps (external)')}</p>${facts([['Nearest airport', 'Chennai International Airport'], ['Published distance', 'Approximately 55 km']])}<p>Airport distance is approximate. Allow for traffic and reconfirm the route and transfer arrangements with the hotel.</p></div><figure>${image('hero-aerial', 'An aerial view of the palace estate on the coast')}</figure></div>`) +
    section(`${heading('The journey & the destination', 'Arrive with ease. Explore at leisure.')}<div class="prose">${paragraphs(location.paragraphs.slice(1))}<h3>Transfers & parking</h3><p>Airport transfers can be arranged on request at an additional charge. Confirm pickup details, pricing and availability in advance. The palace lists complimentary valet parking and an EV charging station; ask about charging arrangements before you travel.</p><h3>Access that works for you</h3><p>Tell the team about mobility, vehicle or luggage needs when arranging your arrival. Confirm property-specific accessible routes and room features before booking.</p>${phoneLink(contact.reservationsPhone)} ${link('/contact-us/', 'Plan your arrival with us')}</div>`) + enquiry('We’ll help you find your way'));

  add('/contact-us/', 'Contact & Enquiries', 'Contact Kaldan Samudhra Palace reservations, the hotel or regional sales offices to plan a stay, dining experience or event.', 'Let the story begin', 'Tell us what brings you here.', 'invite-dusk',
    section(`${heading('We would love to hear from you', 'A personal beginning to your palace stay.', 'Discuss your preferred dates, travelling party, dining plans or celebration with the hotel team. An enquiry does not confirm a reservation or live availability.')}<div class="info-grid"><div class="info-card"><p class="eyebrow">Plan your stay</p><h3>Reservations</h3><p>${phoneLink(contact.reservationsPhone)}</p><p>${emailLink(contact.email)}</p></div><div class="info-card"><p class="eyebrow">At the palace</p><h3>Hotel reception</h3><p>${phoneLink(contact.hotelPhone)}</p><p>For property information and assistance relating to your visit.</p></div><div class="info-card"><p class="eyebrow">Find us</p><h3>Mahabalipuram</h3><address>${text(contact.address)}</address><p>${sourceLink(location.mapUrl, 'View our location on Google Maps (external)')}</p>${link('/location/', 'Arrival & local information')}</div></div>`) +
    section(`${heading('Your plans, your pace', 'Prepare your enquiry.', 'For a stay, include dates and the number and ages of guests. For an event, include your occasion, guest count and preferred setting. Please do not include payment-card details or identity documents.')}${enquiryForm(contact)}`) +
    section(`${heading('Closer to you', 'Regional sales offices.')}<div class="info-grid">${contact.sales.map((office) => `<div class="info-card"><h3>${text(office.office)}</h3><p>${phoneLink(office.phone)}</p><p>${emailLink(office.email)}</p></div>`).join('')}</div>`) +
    section(`<div class="prose"><h2>A little help before you enquire</h2><p>Our guest questions and policy reference cover arrival, dining access, families, recreation and booking conditions. Where published information differs, the hotel should confirm the term that applies to your reservation.</p>${link('/faqs/', 'Read frequently asked questions')} ${link('/terms-conditions/', 'Read policy information')}</div>`));

  const faqCategory = (index) => index < 12 ? 'Arrival & essentials' : index < 18 ? 'Rooms & comfort' : index < 25 ? 'Dining & drinks' : index < 30 ? 'Experiences & events' : 'Booking & house rules';
  const faqAnswer = (faq, index) => {
    if (index === 2) return `<p>Hotel reception: ${phoneLink(contact.hotelPhone)}. For reservations: ${phoneLink(contact.reservationsPhone)}.</p>`;
    if (index === 6) return '<p>The palace FAQ directs visitors to the lobby and restaurants and says they are not allowed in guest rooms. The group policy separately describes room visits at the hotel’s discretion until 9 PM. Please confirm the current palace visitor policy with the team before inviting anyone to your room.</p>';
    if (index === 14) return `${paragraphs([faq.answer])}<p>This answer refers to the Luxury Villas, not to every accommodation category. Please confirm the view of your chosen room.</p>${link('/accommodations/', 'Compare accommodation categories')}`;
    if (index === 17) return `${paragraphs([faq.answer])}<p>Confirm permitted occupancy, your children’s ages and the applicable extra-bed or cot charge for your chosen category.</p>`;
    if (index === 18) return `${paragraphs([faq.answer])}<p>The dining collection also includes Somapuraa, Sagar Bar and Panch Mahal. Panch Mahal’s current operating status and hours should be reconfirmed.</p>${link('/dining/', 'Explore all dining settings')}`;
    // Source FAQ 20 answers a different question (in-room dining, not extra bedding).
    if (index === 19) return '<p>Please confirm this detail with our reservations team.</p>';
    if (index === 25) return '<p>Yes. The experience collection lists Sagar Pool with published hours of 7:00 AM–8:00 PM. Swimwear is mandatory; children must be supervised. Confirm current access and operating arrangements with the hotel.</p>' + link('/experiences/#experience-pool', 'See the pool experience');
    if (index === 27) return `${paragraphs([faq.answer])}<p>Activities, external tours and water-based experiences may need advance arrangement; confirm the current programme, provider, conditions and charges. Follow staff and coastal safety advice.</p>${link('/activities/', 'Browse the recreation catalogue')}`;
    if (index === 30) return `${paragraphs([faq.answer])}<p>The published source includes different seven-day and 72-hour schedules, different no-show penalties and offer-specific rules. Obtain the cancellation conditions for your particular reservation in writing.</p>${link('/terms-conditions/', 'Read the policy reference')}`;
    if (index === 31) return `${paragraphs([faq.answer])}<p>A separately booked Day Use Package lists pool access; do not assume a dining booking includes it or that the package includes beach access. Confirm any package entitlement directly.</p>`;
    if (index === 35) return '<p>The palace FAQ says professional cameras and DSLRs are not permitted. The group photography policy separately describes written approval for professional or commercial shoots. Please confirm the property-specific rule and obtain any required permission before bringing equipment.</p>' + link('/terms-conditions/', 'Read photography guidance');
    return paragraphs([faq.answer]);
  };
  add('/faqs/', 'Frequently Asked Questions', 'Answers to 36 guest questions about arrival, rooms, dining, activities and policies at Kaldan Samudhra Palace.', 'A little clarity', 'Before you make yourself at home.', 'story-reception',
    section(`${heading('Your questions, considered', 'Good to know before you go.', 'Browse the palace’s published guest questions. Where property FAQs and group policies differ, we explain the uncertainty and ask you to confirm with the hotel rather than promise an unverified arrangement.')}${search('faq-search', 'Search guest questions', 'Try check-in, children or dining')}${filters([...new Set(faqs.map((faq, index) => faqCategory(index)))])}<div class="faq-list">${faqs.map((faq, index) => `<details id="faq-${index + 1}" ${itemAttributes(faqCategory(index))}><summary>${text(faq.question)}</summary><div class="prose"><p class="eyebrow">${text(faqCategory(index))}</p>${faqAnswer(faq, index)}</div></details>`).join('')}</div>${empty}`, 'data-search-scope data-filter-scope') + enquiry('Still have a question?', 'For a detail specific to your stay, dining plans or celebration, please contact our reservations team.'));

  add('/terms-conditions/', 'Terms, Policies & Guest Information', 'Review the full published hotel policy reference, including important differences requiring reservation-specific confirmation.', 'Plan with confidence', 'The details behind your stay.', 'story-pavilion',
    section(`${heading('A transparent policy reference', 'Know what applies to your booking.', 'The supplied hotel material combines palace FAQs, offer terms and policies common to the Accord group. Not every facility or term applies to every property or reservation. Published wording is retained below as a reference, not a confirmation of your booking conditions.')}<div class="prose"><p>Ask reservations for the terms applying to your dates, rate plan, room category and guest party in writing. An enquiry through this website does not make a booking, process payment or guarantee an arrangement.</p><p>${phoneLink(contact.reservationsPhone)} ${emailLink(contact.email)}</p></div><div class="info-grid"><div class="info-card"><h3>Cancellation & no-show</h3><p>A seven-day schedule, a separate 72-hour schedule and package-specific terms coexist. They disagree on charges, include an overlapping seven-day boundary and leave a 24–48-hour gap in the group schedule. Neither schedule should be assumed to apply without confirmation.</p></div><div class="info-card"><h3>Guests, children & access</h3><p>The palace FAQ and group policy differ on visitors in rooms. Generic three-person occupancy and child-age guidance do not match all category occupancies or family packages. Confirm your exact party, bedding, access and child charges.</p></div><div class="info-card"><h3>Cameras & permissions</h3><p>The palace FAQ prohibits DSLRs and professional cameras; group policy describes advance written permission for professional shoots. Confirm the palace rule before bringing equipment or commissioning a shoot.</p></div></div>`) +
    section(`${heading('Published policy library', 'Read the details by topic.', 'The original policy wording appears inside each section. Notes call out known ambiguities; policies describing payments, privacy or services are the hotel’s published statements, not a description of a payment or data-processing service provided by this page.')}${search('policy-search', 'Search policies', 'Try cancellation, privacy, accessibility or pool')}<div class="faq-list">${policies.map((policy, index) => `<details id="policy-${index + 1}" data-search-item><summary>${text(policy.title === '7. Cancellation & No-Show Policy' ? '7. Guest conduct' : policy.title)}</summary><div class="prose">${policyNotes[policy.title] ? `<p><strong>Context to confirm:</strong> ${text(policyNotes[policy.title])}</p>` : ''}<p class="eyebrow">Published source wording — confirm applicability with the hotel</p><blockquote>${paragraphs(policy.paragraphs)}</blockquote></div></details>`).join('')}</div>${empty}<p>${link('/faqs/', 'Read palace-specific guest questions')} ${link('/offers/', 'Review offer-specific inclusions')}</p>`, 'data-search-scope') + enquiry('A clear answer before you commit', 'Please ask the reservations team to resolve any difference in published policies before confirming or cancelling your booking.'));

  add('/about-juju/', 'JUJU — Guest Experience Ambassadors', 'Discover JUJU, the guest experience ambassador programme inspired by Accord’s promise of Service from the Heart.', 'Service from the heart', 'Meet the spirit of JUJU.', 'story-reception',
    section(`<div class="editorial-grid"><div>${heading('What we can? We will!', 'The people who make a palace feel like home.')}${paragraphs(juju.paragraphs.slice(0, 2))}</div><figure>${image('story-hightea', 'Hospitality and high tea at the palace')}<figcaption>A glimpse of palace hospitality; not a portrait of a specific JUJU ambassador.</figcaption></figure></div>`) +
    section(`<div class="prose">${heading('Care, enthusiasm & heartfelt service', 'More than a welcome.')}${paragraphs(juju.paragraphs.slice(2))}${link('/about-us/', 'Read the story of the palace')}</div>`) + enquiry());

  return pages;
}
