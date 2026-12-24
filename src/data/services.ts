import type { Category } from './media';

// One page per service at /services/<slug>. `items` are the matching labels in serviceGroups (site.ts).
// Title and description are what Google shows: keep titles under about 60 characters and descriptions under about 155.

export type Service = {
  slug: string;
  name: string;
  items: string[];
  cat: Exclude<Category, 'all'>;
  title: string;
  description: string;
  /** Page heading; the part between asterisks is tinted. */
  h1: string;
  lead: string;
  short: string;
  includes: string[];
  sections: { h: string; p: string[] }[];
  faqs: { q: string; a: string }[];
  media: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: 'corporate-events',
    name: 'Corporate events',
    items: ['Corporate events'],
    cat: 'conf',
    title: 'Corporate Event Management Company in Delhi NCR | Ensembel',
    description: 'Corporate event management in Delhi NCR and across India: annual days, town halls, offsites and MICE events, planned and produced by one team since 2008.',
    h1: 'Corporate event management company in *Delhi NCR*',
    lead: 'Ensembel Events is a corporate event management company based in New Delhi. Since 2008 we have planned and produced annual meets, town halls, offsites and partner events for companies across India, with one team from the first brief to pack-up.',
    short: 'Annual days, town halls, offsites and MICE events.',
    includes: ['Annual days and annual meets', 'Town halls and leadership meets', 'Offsites, incentive trips and MICE events', 'Partner and employee appreciation events', 'Stage, sound, lighting and LED screens', 'Hosts, artists and entertainment'],
    sections: [
      { h: 'What a corporate event planner does for you', p: ['A corporate event has two jobs: say something the audience will remember, and run on time. We start with the first. Before we talk about stages or menus we ask what should be different the next morning, whether that is a sales team clear on its targets or partners who feel valued.', 'From there one team handles the venue, the stage design, the technical production, the show flow and the crew on the day, so you are not passing messages between separate vendors.'] },
      { h: 'What decides the budget', p: ['Guest count, venue and the number of days set most of the cost. Stage and LED size, artists and travel come next. If the budget is tight, a simpler stage with excellent sound serves the room better than a large set that nobody can hear.'] },
    ],
    faqs: [
      { q: 'How much does corporate event management cost in Delhi?', a: 'It depends on guest numbers, venue, production and entertainment, so there is no single rate. Share your date, city, guest count and a budget range, and we will plan to that figure and show where the money goes.' },
      { q: 'Do you manage corporate events in Gurugram and Noida?', a: 'Yes. Our office is in Chhatarpur, New Delhi, and we work across Delhi NCR, including Gurugram, Noida, Greater Noida and Faridabad, as well as the rest of India.' },
      { q: 'What is a MICE event?', a: 'MICE stands for meetings, incentives, conferences and exhibitions. It usually means a business event that includes travel, stay and a programme, such as a sales incentive trip or a multi-day conference.' },
    ],
    media: ['coke-gala', 'coke-tunnel', 'boardroom'],
    related: ['conferences-seminars', 'dealer-meets', 'theme-parties'],
  },
  {
    slug: 'conferences-seminars',
    name: 'Conferences & seminars',
    items: ['Conferences', 'Media conclaves'],
    cat: 'conf',
    title: 'Conference Organisers in Delhi | Seminars & Summits',
    description: 'Conference organisers in Delhi for summits, seminars and media conclaves. Venue, stage, speakers, registration and AV handled by one team across India.',
    h1: 'Conference and seminar *organisers in Delhi*',
    lead: 'We organise conferences, seminars, summits and media conclaves in Delhi and across India. Our work includes the Mint Fintech Summit 2016, a healthcare conclave and ShopClues Business Edge.',
    short: 'Summits, seminars and conclaves that run to time.',
    includes: ['Venue search and room layouts', 'Registration, badges and help desks', 'Speaker briefing and stage management', 'Panel, keynote and breakout set-ups', 'LED screens, sound and recording', 'Sponsor branding and stalls'],
    sections: [
      { h: 'Good conferences are won in the details', p: ['Delegates forgive a plain stage. They do not forgive a queue at registration, a microphone that fails or a session that runs forty minutes late. We plan those three first: enough check-in desks for the arrival rush, spare microphones on every panel, and a stage manager who owns the clock.', 'Speakers get a short brief, a slide check and a walk-through before the doors open, so the first time they see the stage is not in front of the audience.'] },
      { h: 'Choosing the right room layout', p: ['Theatre seating fits the most people and suits keynotes. Classroom seating works when delegates take notes. Round tables suit award dinners and networking but need far more floor space for the same number of guests. Decide the layout before you shortlist venues, because a hall listed for 500 in theatre style will not hold 500 at round tables.'] },
    ],
    faqs: [
      { q: 'How early should we book a conference organiser?', a: 'For a conference with outside speakers or sponsors, start about three months ahead. Smaller seminars can come together faster if the venue and speakers are already confirmed.' },
      { q: 'Can you organise a media conclave or summit for a publication?', a: 'Yes. Media groups are a core part of our work, including events for Mint, India Today Group and Network18.' },
      { q: 'What do you need from us to start planning?', a: 'The date or a date range, the city, the expected number of delegates, the number of sessions and a budget range. A draft agenda helps but is not essential.' },
    ],
    media: ['fintech-summit', 'healthcare-conclave', 'conference-stage'],
    related: ['corporate-events', 'award-shows', 'press-conferences'],
  },
  {
    slug: 'dealer-meets',
    name: 'Trade & dealer meets',
    items: ['Trade & dealer meets'],
    cat: 'conf',
    title: 'Dealer Meet Event Management in Delhi & India | Ensembel',
    description: 'Dealer meet event planners for trade, distributor and partner meets in Delhi NCR and across India: travel, stage, product displays, awards and dinner.',
    h1: 'Dealer meet *event management*',
    lead: 'We plan and produce dealer meets, distributor meets and channel partner events in Delhi NCR and across India, including the Aabhar partner appreciation event.',
    short: 'Dealer, distributor and channel partner events.',
    includes: ['Invitations and RSVP tracking', 'Travel, stay and local transfers', 'Product display and demo zones', 'Scheme and target presentations', 'Dealer awards and recognition', 'Gala dinner and entertainment'],
    sections: [
      { h: 'A dealer meet is a relationship event', p: ['Dealers often sell more than one brand. The meet is the day they decide how they feel about yours. That is why we put recognition at the centre: names pronounced properly, photographs with leadership, and awards that reward growth as well as size, so smaller dealers have a reason to compete next year.', 'Keep presentations short and in the language your dealers speak at work. Schemes land better when they are shown with one worked example than with a slide full of slabs.'] },
      { h: 'A running order that works', p: ['Let people arrive, register and see the products first. Put the business session before lunch while attention is high, leave the afternoon for demos and one-to-one time with your sales team, and finish with awards and dinner. Order booking desks do best right after the demos, not at the end of the night.'] },
    ],
    faqs: [
      { q: 'What is a dealer meet?', a: 'A dealer meet is an event where a company brings its dealers or distributors together to launch products, explain schemes, recognise top performers and strengthen the relationship.' },
      { q: 'Can you handle travel and hotels for dealers from different cities?', a: 'Yes. Tell us where your dealers are coming from and how many nights they will stay, and travel, rooms and transfers are planned along with the event.' },
      { q: 'What makes a good dealer meet gift?', a: 'Something useful that carries your brand quietly. We also offer corporate gifting, so gifts can be planned and packed as part of the event.' },
    ],
    media: ['aabhar-stage', 'vertiv-udaan', 'aabhar-letters'],
    related: ['corporate-gifting', 'product-launches', 'corporate-events'],
  },
  {
    slug: 'government-events',
    name: 'Government events',
    items: ['Government & institutional events'],
    cat: 'conf',
    title: 'Government Event Management Company in Delhi | Ensembel',
    description: 'Event management for government departments, PSUs and institutions in Delhi and across India: summits, inaugurations, exhibitions and public programmes.',
    h1: 'Government event management *company in Delhi*',
    lead: 'We plan and produce events for government departments, public sector bodies and institutions, from formal inaugurations and summits to public programmes, in Delhi and across India.',
    short: 'Inaugurations, summits and public programmes.',
    includes: ['Inaugurations and foundation ceremonies', 'Summits, workshops and seminars', 'Exhibitions and scheme showcases', 'Cultural and public programmes', 'Stage, hangars, sound and power', 'Seating plans and guest movement'],
    sections: [
      { h: 'Protocol comes first', p: ['Government events follow rules that corporate events do not: order of precedence on the dais, the lamp lighting and national anthem, separate movement for dignitaries, and security checks of the venue before anyone arrives. These shape the stage and the entry plan, so we settle them before the design starts.', 'Timings can change at short notice when a chief guest’s schedule moves. We build the programme in blocks that can be shortened or swapped without the audience noticing.'] },
      { h: 'Planning for the public', p: ['For open programmes, the crowd is the plan. Entry and exit routes, drinking water, shade, toilets, first aid and clear signs in Hindi and English matter more than the size of the screen.'] },
    ],
    faqs: [
      { q: 'What kinds of government events do you manage?', a: 'Inaugurations, summits, workshops, exhibitions, award functions, cultural programmes and public events for departments, public sector bodies and institutions.' },
      { q: 'Can you work outside Delhi?', a: 'Yes. We are based in New Delhi and deliver events across India.' },
      { q: 'How do we share a tender or scope of work?', a: 'Email the document to us or call, and we will review the scope, dates and eligibility conditions and tell you whether we are a fit.' },
    ],
    media: ['conference-hall', 'evening-tent', 'conference-stage'],
    related: ['conferences-seminars', 'concerts-festivals', 'press-conferences'],
  },
  {
    slug: 'corporate-gifting',
    name: 'Corporate gifting',
    items: ['Corporate gifting'],
    cat: 'conf',
    title: 'Corporate Gifting Company in Delhi NCR | Ensembel Events',
    description: 'Corporate gifting in Delhi NCR for events, dealer meets, employees and festivals. Gifts chosen, branded, packed and handed out as part of your event.',
    h1: 'Corporate gifting *in Delhi NCR*',
    lead: 'We source, brand and pack corporate gifts for events, dealer meets, employees and festivals. Because we also run the event, the gifts arrive at the right venue, in the right order, on the right day.',
    short: 'Branded gifts for events, teams and partners.',
    includes: ['Event and delegate kits', 'Dealer and partner gifts', 'Employee joining and milestone gifts', 'Diwali and festive hampers', 'Awards, trophies and mementos', 'Logo branding and packaging'],
    sections: [
      { h: 'Choose for the person, not the logo', p: ['The gifts people keep are the ones they would have bought themselves. A small, well-placed logo on something useful stays on a desk for years. A large logo on something ordinary goes in a drawer.', 'If guests are flying home, think about cabin baggage. Glass, liquids and heavy boxes are often left behind in hotel rooms.'] },
      { h: 'When to order', p: ['Branding and packing take longer than buying. Festive stock also runs short, so Diwali gifts are best finalised well before the season begins. Always approve a printed sample before the full quantity is made.'] },
    ],
    faqs: [
      { q: 'What information do you need for a gifting quote?', a: 'The quantity, the budget per gift, the occasion, the delivery date and city, and your logo file.' },
      { q: 'Can gifts be handed out at our event?', a: 'Yes. Gifts can be placed on seats, given at registration or handed over on stage, and we plan this into the event running order.' },
      { q: 'Do you only do gifting along with an event?', a: 'No. Tell us what you need, and we can discuss gifting on its own as well.' },
    ],
    media: ['art-awards-decor', 'brand-display', 'theme-entrance'],
    related: ['dealer-meets', 'corporate-events', 'award-shows'],
  },
  {
    slug: 'award-shows',
    name: 'Award shows',
    items: ['Award shows'],
    cat: 'awards',
    title: 'Award Show & Award Ceremony Organisers in Delhi | Ensembel',
    description: 'Award ceremony organisers in Delhi. We have worked on the India Today Art Awards and Droom Pre-owned Auto Awards: stage, show flow, hosts and trophies.',
    h1: 'Award show and *ceremony organisers*',
    lead: 'We plan and produce award shows, from corporate recognition nights to media awards. Our work includes the India Today Art Awards and the Droom Pre-owned Auto Awards.',
    short: 'Media awards and corporate recognition nights.',
    includes: ['Stage, set and entrance design', 'Show flow and scripting', 'Hosts, artists and live bands', 'Nominee films and winner graphics', 'Trophies and winner handling', 'Red carpet and media wall'],
    sections: [
      { h: 'Keeping an award night moving', p: ['The hardest part of an award show is the gap between a name being called and the winner reaching the microphone. Multiply that by thirty awards and an evening is lost. We seat winners by category near the stage, line up the next presenter early and play a short winner graphic during the walk.', 'We break long runs of awards with a performance or a film, and keep the biggest award for the end so the room stays full.'] },
      { h: 'Details guests notice', p: ['Names spelled correctly on screen and on the trophy. Photographs with the right background. A seat plan that puts nominees where the cameras can find them. We check these against one master list, so a late change is made once and carried everywhere.'] },
    ],
    faqs: [
      { q: 'How long should an award ceremony be?', a: 'About two to three hours including performances. If you have many categories, group some of them together or present them during dinner.' },
      { q: 'Do you arrange hosts and performers?', a: 'Yes. Tell us the audience, language and budget, and we suggest hosts, bands and other artists who suit the evening.' },
      { q: 'Which award shows have you worked on?', a: 'The India Today Art Awards and the Droom Pre-owned Auto Awards are two examples. You can see photographs on this page and in our gallery.' },
    ],
    media: ['awards-stage', 'droom-gateway', 'award-night'],
    related: ['conferences-seminars', 'press-conferences', 'corporate-events'],
  },
  {
    slug: 'press-conferences',
    name: 'Press conferences & meets',
    items: ['Press meets'],
    cat: 'awards',
    title: 'Press Conference & Press Meet Organisers in Delhi | Ensembel',
    description: 'Press conference and press meet management in Delhi NCR: venue, stage, sound, media desk, camera positions and branding, ready for the cameras on time.',
    h1: 'Press conference and *press meet organisers*',
    lead: 'We set up and run press conferences and press meets in Delhi NCR and across India. We have worked with news and media groups since 2008, so we plan the room around what reporters and camera crews need.',
    short: 'Media-ready rooms, sound and branding.',
    includes: ['Venue selection close to media offices', 'Backdrop and podium branding', 'Audio feed for cameras', 'Camera riser and lighting', 'Media registration desk', 'Live stream and recording'],
    sections: [
      { h: 'Set the room up for the camera', p: ['Most people will see your press conference on a phone, not in the room. The backdrop should repeat your logo at head height, so it appears in every close-up. Lighting should be even on every speaker, and camera crews need a raised platform with a clean audio feed, so nobody has to tape a microphone to the podium.'] },
      { h: 'Respect the deadline', p: ['Late morning suits most newsrooms, because it leaves time to file the story the same day. Start on time, keep statements short, leave room for questions, and have the press note and photographs ready to share as people leave.'] },
    ],
    faqs: [
      { q: 'How quickly can a press conference be arranged?', a: 'A simple press meet can be arranged in a few days if a suitable venue is free. Call us with the date and expected number of media guests, and we will tell you what is possible.' },
      { q: 'Do you invite journalists?', a: 'We run the event: the room, the production and the media desk. Invitations and media relations are normally led by your PR team or agency, and we work alongside them.' },
      { q: 'Can the press conference be streamed live?', a: 'Yes. A live stream or a recording can be added to the set-up. Let us know in advance, so that the venue’s internet connection can be tested.' },
    ],
    media: ['aajtak-sign', 'cybermedia', 'award-presenters'],
    related: ['product-launches', 'conferences-seminars', 'award-shows'],
  },
  {
    slug: 'product-launches',
    name: 'Product launches',
    items: ['Product launches'],
    cat: 'launch',
    title: 'Product Launch Event Company in Delhi | Ensembel Events',
    description: 'Product launch event management in Delhi NCR and across India: concept, reveal, stage, demo zones and media, planned around one moment people remember.',
    h1: 'Product launch *event company in Delhi*',
    lead: 'We plan and produce product launch events in Delhi NCR and across India for media, dealers and customers: the concept, the stage, the reveal and the hands-on time after it.',
    short: 'Concept, reveal, demo zones and media.',
    includes: ['Launch concept and theme', 'Reveal moment and stage effects', 'Product films and LED content', 'Demo and experience zones', 'Media and influencer area', 'Host, artists and show flow'],
    sections: [
      { h: 'Build the event around one moment', p: ['People will remember a single thing from your launch. Decide what it is before anything else. It might be the reveal, a live demonstration or a price on a screen. Everything before it should build towards it, and everything after should let people touch the product.', 'A reveal has to work the first time, so it needs a full rehearsal with the real product, the real lighting and the person who will be on stage.'] },
      { h: 'One launch, different audiences', p: ['Journalists want facts and pictures. Dealers want margins and delivery dates. Customers want to try it. If all three are invited, plan separate sessions or zones, so that each group leaves with what it came for.'] },
    ],
    faqs: [
      { q: 'How do you plan a product launch event?', a: 'Start with the audience and the one message they should leave with. Then fix the date and venue, design the reveal, plan demo zones and media needs, rehearse with the real product, and follow up with guests the next day.' },
      { q: 'How far ahead should we plan a product launch?', a: 'Six to eight weeks is comfortable for most launches. Custom sets, celebrity guests or launches in several cities need longer.' },
      { q: 'Can you launch a product in more than one city?', a: 'Yes. We can produce a main launch and take a smaller version on the road to dealers and customers in other cities.' },
    ],
    media: ['team-launch', 'droom-stage', 'track-day'],
    related: ['road-shows', 'brand-activations', 'press-conferences'],
  },
  {
    slug: 'road-shows',
    name: 'Road shows',
    items: ['Road shows'],
    cat: 'launch',
    title: 'Road Show Event Organisers in Delhi & India | Ensembel',
    description: 'Road show planning across Indian cities: routes, branded vehicles, promoters, permissions and daily reporting, run by one team based in New Delhi.',
    h1: 'Road show *planning and management*',
    lead: 'We plan and run promotional road shows that take a product, service or message from city to city, with one team responsible for the route, the vehicle, the crew and the reporting.',
    short: 'Multi-city routes, vehicles, crew and reporting.',
    includes: ['Route and location planning', 'Branded vehicles and set-ups', 'Promoters and hosts', 'Product demos and sampling', 'Help with local permissions', 'Daily photos and reports'],
    sections: [
      { h: 'The route is the strategy', p: ['A road show works when it stops where your customers already are at the time they are free: markets in the evening, business districts at lunch, campuses on weekdays. We plan the route around those hours first and the distance second.', 'We also leave slack in the plan. Traffic, rain and local events will cost you at least one stop in any long route, and a spare day saves the rest of the schedule.'] },
      { h: 'Measure every stop', p: ['Agree what counts before the first day: demos given, leads collected, samples handed out. With the same simple report from every stop, weak locations can be dropped and good ones repeated while the road show is still running.'] },
    ],
    faqs: [
      { q: 'What is a road show event?', a: 'A road show is a promotional event that travels. A branded vehicle or portable set-up visits several places so that people can see, try or learn about a product near where they live or work.' },
      { q: 'Do road shows need permission?', a: 'Usually, yes. Public places need approval from the local authority or traffic police, and markets, malls and housing societies need the owner’s consent. Rules differ by city, so allow time for this.' },
      { q: 'Can you run a road show outside Delhi?', a: 'Yes. We plan routes across India.' },
    ],
    media: ['track-day', 'brand-display', 'team-launch'],
    related: ['brand-activations', 'product-launches', 'dealer-meets'],
  },
  {
    slug: 'brand-activations',
    name: 'Retail & brand activations',
    items: ['Retail & branding'],
    cat: 'launch',
    title: 'Brand Activation Agency in Delhi NCR | Ensembel Events',
    description: 'Brand activation and retail branding in Delhi NCR and across India: mall activations, display zones, pop-ups and in-store experiences people stop for.',
    h1: 'Brand activation and *retail branding*',
    lead: 'We design and run brand activations, retail displays and pop-up experiences in Delhi NCR and across India, for brands that want people to try something instead of only seeing an advertisement.',
    short: 'Pop-ups, display zones and in-store experiences.',
    includes: ['Mall and market activations', 'Product display and demo zones', 'Pop-up stalls and kiosks', 'In-store branding', 'Games, contests and photo points', 'Promoters and lead capture'],
    sections: [
      { h: 'Three seconds, then thirty', p: ['Someone walking past gives you about three seconds. The design has to say what is happening from a distance, without a crowd in front of it to explain. If they stop, the next thirty seconds should put something in their hands: a product, a game, a sample.', 'Ask for contact details only after they have enjoyed it, and keep the form to a name and a number.'] },
      { h: 'Pick the place before the idea', p: ['A mall atrium, a metro station and an office lobby have different rules on height, sound and power. We check the space first, so that the idea you approve is the one that gets built.'] },
    ],
    faqs: [
      { q: 'What is brand activation?', a: 'Brand activation is an event or experience that gets people to interact with a brand directly, such as trying a product at a pop-up, playing a branded game or visiting a display zone.' },
      { q: 'What is the difference between a brand activation and a road show?', a: 'An activation usually stays in one place, such as a mall or store, while a road show moves between places. Many campaigns use both.' },
      { q: 'How do you measure a brand activation?', a: 'By the actions you care about: demos, samples, sign-ups or sales on the day, compared with the number of people who passed by.' },
    ],
    media: ['brand-display', 'coke-tunnel', 'aabhar-letters'],
    related: ['road-shows', 'product-launches', 'gaming-events'],
  },
  {
    slug: 'concerts-festivals',
    name: 'Concerts & festivals',
    items: ['Concerts & festivals'],
    cat: 'live',
    title: 'Concert & Festival Organisers in Delhi, India | Ensembel',
    description: 'Concert and festival organisers from New Delhi. We managed the four-day Almora Festival 2019 with 100+ artists: stage, sound, lights, artists and crowd.',
    h1: 'Concert and *festival organisers*',
    lead: 'We plan and produce live concerts and festivals across India. In 2019 we managed the second edition of the Almora Festival, a four-day event in Uttarakhand with more than 100 artists.',
    short: 'Live stages, artists and multi-day festivals.',
    includes: ['Stage, truss and barricading', 'Concert sound and lighting', 'Artist booking and hospitality', 'Power supply and backup', 'Crowd flow, security and first aid', 'Help with licences and permissions'],
    sections: [
      { h: 'Almora Festival 2019', p: ['National and international artists performed over four days in the hills of Uttarakhand. We managed the complete event. A festival like that is decided by logistics: getting equipment to a hill town, keeping many acts on schedule, and changing the stage quickly between very different performances.'] },
      { h: 'Safety, sound and licences', p: ['Outdoor events in India cannot normally use loudspeakers after 10 pm, so the headline act has to be planned backwards from that time. Live and recorded music usually needs a licence from the rights bodies, and local police, fire and municipal approvals take time. We start this paperwork early, because a missing approval can stop a show that is otherwise ready.'] },
    ],
    faqs: [
      { q: 'What permissions does a concert in Delhi need?', a: 'Typically police, fire and municipal approvals, a sound permission and music licences, along with the venue’s own consent. The exact list depends on the venue, the crowd size and whether tickets are sold.' },
      { q: 'Can you book artists for our event?', a: 'Yes. Share the audience, date, city and budget, and we will suggest artists and handle their technical and hospitality needs.' },
      { q: 'What is the largest festival you have managed?', a: 'The Almora Festival 2019 ran for four days and featured more than 100 artists.' },
    ],
    media: ['concert', 'droom-crowd', 'droom-stage'],
    related: ['theme-parties', 'award-shows', 'gaming-events'],
  },
  {
    slug: 'theme-parties',
    name: 'Theme parties',
    items: ['Theme parties'],
    cat: 'live',
    title: 'Corporate & Theme Party Planners in Delhi | Ensembel Events',
    description: 'Corporate and theme party planners in Delhi NCR: décor, music, hosts, games and food for office parties, New Year, Diwali and milestone celebrations.',
    h1: 'Corporate and *theme party planners*',
    lead: 'We plan corporate and theme parties in Delhi NCR and across India, from Diwali and New Year celebrations to company milestones, with the décor, music, hosts and food working to one idea.',
    short: 'Office parties, festive nights and milestones.',
    includes: ['Theme and décor design', 'Entrance and photo points', 'DJs, bands and hosts', 'Games and team activities', 'Food and beverage planning', 'Lighting and dance floor'],
    sections: [
      { h: 'Pick a theme people can join in', p: ['The best themes are easy to dress for. If a guest has to buy a costume, half the room will arrive in office clothes. Colours, a decade or a festival give everyone a way in, and the décor can do the rest.', 'Put the effort where guests spend time: the entrance, the bar or food counters, and one good place to take photographs.'] },
      { h: 'Get the first half hour right', p: ['Office parties start slowly because teams stand with the people they already know. Music at a level that allows talking, food ready from the first minute and one light activity near the entrance bring people together before the dance floor opens.'] },
    ],
    faqs: [
      { q: 'What are good themes for a corporate party?', a: 'Retro decades, Bollywood, a colour theme, a carnival or a festival such as Diwali all work well, because guests can take part without buying a costume.' },
      { q: 'Can you organise a party at our office?', a: 'Yes. Tell us the space, the number of guests and any building rules on sound, food and timings.' },
      { q: 'When should we book a year-end or Diwali party?', a: 'As early as you can. Venues, artists and decorators in Delhi are busiest from October to January, so two months ahead gives you a much better choice.' },
    ],
    media: ['theme-entrance', 'coke-gala', 'evening-tent'],
    related: ['corporate-events', 'concerts-festivals', 'corporate-gifting'],
  },
  {
    slug: 'gaming-events',
    name: 'Gaming & esports events',
    items: ['Gaming competitions'],
    cat: 'live',
    title: 'Gaming & Esports Event Management in Delhi | Ensembel',
    description: 'Gaming and esports event management in Delhi NCR and across India: tournament format, player stations, network, big screens, hosts and prize ceremony.',
    h1: 'Gaming and *esports event management*',
    lead: 'We plan gaming competitions and esports events for brands, campuses and companies: the format, the stage, the player stations, the network and the audience experience.',
    short: 'Tournaments, player stations and live screens.',
    includes: ['Tournament format and schedule', 'Player stations and network', 'Big screens and match display', 'Hosts and commentators', 'Referees and score tracking', 'Prize ceremony and branding'],
    sections: [
      { h: 'Two audiences in one room', p: ['Players need low-latency internet, equal equipment and quiet. Spectators need a big screen, a commentator who can explain the match, and a reason to stay between rounds. An event that serves only one of them feels empty or unfair.', 'We plan wired connections with a backup line, and test every station with the actual game before registration opens.'] },
      { h: 'Formats that fit your time', p: ['Single elimination is quick and dramatic, but half the players leave after one match. Round robin gives everybody more play but takes much longer. For a one-day brand event, short group rounds followed by a knockout final are usually the best balance.'] },
    ],
    faqs: [
      { q: 'What does an esports event need?', a: 'A clear format and rules, identical player stations, a stable wired connection with backup, a big screen for the audience, referees, and a host or commentator.' },
      { q: 'Can a gaming contest be part of a corporate event?', a: 'Yes. A small tournament works well at an annual day, a campus event or a product launch, and needs less space than a full stage show.' },
      { q: 'Which games can be used?', a: 'Any title that suits your audience and age group. Some publishers have rules for public or sponsored tournaments, so check these before you announce the game.' },
    ],
    media: ['droom-crowd', 'droom-stage', 'brand-display'],
    related: ['brand-activations', 'theme-parties', 'concerts-festivals'],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<string, Service>;
const byItem = new Map(services.flatMap((s) => s.items.map((i) => [i, `/services/${s.slug}`] as const)));
export const serviceHref = (item: string) => byItem.get(item) ?? '/services';
