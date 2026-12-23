// The journal. Each post is plain data, rendered by pages/Journal.jsx.
// body blocks: a string is a paragraph ([text](/link) works), or { ul }, { table }, { photos }, { note }, { tool }.
const STAR = ['The Star: special marriage licence explainer, July 2026', 'https://the-star.co.ke/news/2026-07-09-explainer-wedding-outside-a-church-heres-the-licence-youll-need'];
const LAW = ['State Law Office: registration of marriage by notice', 'https://statelaw.go.ke/services-to-the-public/getting-married-in-kenya/registration-of-marriage-by-notice/'];
const SPECIAL = ['State Law Office: registration of marriage by special licence', 'https://www.statelaw.go.ke/services-to-the-public/getting-married-in-kenya/registration-of-marriage-by-special-license/'];
const NOISE = ['Kenyans.co.ke: Nairobi event fees under the 2026 Finance Act, August 2026', 'https://www.kenyans.co.ke/news/126435-nairobi-sets-new-fees-weddings-and-road-shows-under-2026-finance-act'];
const CLIMATE = ['Weather Atlas: Nairobi monthly averages', 'https://www.weather-atlas.com/en/kenya/nairobi-climate'];

export const topics = ['Weddings', 'Traditions', 'Tents & decor', 'Corporate', 'Celebrations'];
export const posts = [
  {
    slug: 'wedding-budget-kenya', topic: 'Weddings', date: '2026-12-23', cover: 'reception-wide',
    title: 'How much does a wedding cost in Kenya?', metaTitle: 'Wedding budget in Kenya: how to split it',
    desc: 'There’s no honest average for a Kenyan wedding. Set your own total, see how to split it, and find out which costs grow with every guest you add.',
    short: 'It costs what your guest list costs. Published “averages” run from tens of thousands of shillings to several million, so they won’t help you. Set a total you can pay without borrowing, divide it by the number of guests, and see whether that figure can feed and seat one person.',
    body: [
      { h: 'Start with the total, not the wish list', b: [
        'Most budgets go wrong in the first week. A couple prices the dress, the venue and the flowers, adds them up and gets a fright. Then they cut whatever is easiest to cut, which is rarely what matters least.',
        'Go the other way. Agree on the total first, with everyone who’s contributing in the room. Ask each person for an amount and a date, because a pledge that arrives a week after the wedding can’t pay a caterer.',
        'Then split it. Move the sliders below to see our suggested starting point. It isn’t a quote, and no two weddings land on it exactly, but it shows quickly when one thing is eating the rest.',
        { tool: 'budget' },
      ] },
      { h: 'The costs that grow with every guest', b: [
        'Some things cost the same for 50 people or 300: the photographer, the rings, the cake-cutting song. Others multiply.',
        { table: { head: ['Grows with each guest', 'Stays roughly the same'], rows: [['Food, drinks and service staff', 'Photography and film'], ['Chairs, tables and linen', 'Outfits and rings'], ['Tent and floor size', 'Officiant and licence'], ['Table flowers', 'Ceremony backdrop'], ['Toilets, parking and water', 'Music and MC']] } },
        'This is why the guest list is the real budget. Taking ten people off saves a whole table, with its food, chairs, flowers and a slice of tent. Choosing a cheaper napkin saves almost nothing.',
        { photos: ['green-napkins'] },
      ] },
      { h: 'What people forget', b: [
        { ul: ['Meals for the crew, band, drivers and photographers', 'Overtime, when the speeches run long', 'Transport and set-up, usually quoted separately from hire', 'A generator and its fuel', 'Government fees. A wedding in a garden or hotel needs [a special licence](/journal/garden-wedding-licence-kenya)', 'A county noise permit, if there’ll be amplified music', 'The ruracio, which often comes out of the same pocket'] },
        'Keep about 8 to 10 percent of the total aside and don’t tell anyone it’s there. Something will need it.',
      ] },
      { h: 'If the total won’t stretch', b: [
        'Cut in this order: guests, then days, then hours, then extras. Fewer guests reduces nearly every line. One day in place of two saves a second round of transport, set-up and meals. A lunch that ends at five needs less lighting, less music and less drink than a dinner that ends at midnight.',
        'Leave the food and the chairs alone for as long as you can. Guests forgive a plain backdrop. They remember being hungry.',
        'If the family’s offering help, ask for something specific. “Could you cover the tent?” is easier to say yes to than “could you contribute?”, and you’ll know that line is settled.',
      ] },
      { h: 'Where to spend and where to save', b: [
        'Spend on what guests touch, eat and sit on. They’ll be in that chair for four hours. Good light also pays for itself, because it’s in every photograph.',
        'Save by using things twice. Ceremony flowers can move to the top table. The same draping and chairs can serve the traditional day and the white wedding if they’re close together. A Friday or Sunday may cost less than a Saturday, so always ask.',
        'And get every quote itemised. “Decor: one lot” tells you nothing. You want to see the number of chairs, the tent size, the hours covered and what happens if it rains.',
      ] },
    ],
    faqs: [['How much should we set aside for catering?', 'Catering is usually the largest single cost. Around 28 to 30 percent of the total is a sensible starting point, and it moves directly with your guest count.'], ['Is a small wedding always cheaper?', 'Per person, often not, because fixed costs are shared by fewer people. In total, almost always, since food, seating and tent size all shrink.']],
    sources: [['The Standard: what goes into a Kenyan wedding budget', 'https://www.standardmedia.co.ke/evewoman/article/2001277232/why-the-average-wedding-in-kenya-costs-3-5-million-and-could-go-higher'], STAR, NOISE],
    service: '/weddings', next: ['best-month-for-a-wedding-in-nairobi', 'garden-wedding-venues-nairobi', 'garden-wedding-licence-kenya'],
  },
  {
    slug: 'ruracio-checklist', topic: 'Traditions', date: '2026-12-23', cover: 'seats3',
    title: 'The ruracio checklist', metaTitle: 'Ruracio checklist: what to plan and when',
    desc: 'A ruracio checklist you can tick off and send to the family on WhatsApp: elders, seating, food, decor, outfits and what to have ready on the day.',
    short: 'Agree on the date and the spokesperson first. Then settle numbers, seating, food and shade. Everything else, the outfits, the decor and the photographer, is easier once both families know who’s coming and who’s speaking.',
    body: [
      { h: 'Tick it off', b: [
        'Tap each line as you go. Your ticks stay on this phone or computer, and the button at the end puts the list into a WhatsApp message for the family group.',
        { tool: 'ruracio' },
      ] },
      { h: 'Let the elders set the order', b: [
        'We can tell you how to seat 150 people. We can’t tell you how your family does its ruracio, and nor can the internet. Even published guides disagree on the number of stages and what they’re called.',
        'So before you book anything, sit down with an elder from each side. Ask who speaks, what’s carried in and by whom, when the visitors are received, when people eat and which parts shouldn’t be filmed. Write it down and send it to both families, so there’s one version.',
        'If the wider picture is new to you, start with our [plain guide to ruracio, ngurario, ayie and koito](/journal/traditional-weddings-in-kenya).',
      ] },
      { h: 'Seating is a message', b: [
        'At a ruracio, where people sit says something. A common arrangement has the two families facing each other with a clear space between them, elders at the front in the best chairs, and the spokespeople able to hear one another without shouting.',
        'Leave a wide path from the gate. The arrival of the visiting family, often singing, is one of the best moments of the day, and it shouldn’t squeeze between a tent rope and a water tank.',
        { photos: ['garden-under-canopy', 'seats4'] },
        'Put the kitchen and washing-up downwind and out of sight. Put the shade over the elders first, then everybody else.',
      ] },
      { h: 'Feeding everyone', b: [
        'Talks take as long as they take. Choose food that’s happy to wait: stews, pilau, mukimo and meat that can rest. Offer tea and something small on arrival, because some guests will have left home before dawn.',
        'Serve the elders and visitors first, and at their seats if you can. Put a second serving point away from the main one when there are more than about 100 guests, or the queue becomes the event.',
        'Keep a few plates back for the drivers, the cooks and the relatives who arrive at three.',
      ] },
      { h: 'Agree on the camera rules', b: [
        'Some families are glad to have the whole day filmed. Others want the negotiation kept private. Ask before the photographer arrives, give them a list of the moments that matter, and name one relative who can point out who’s who.',
      ] },
      { h: 'Decor that suits the day', b: [
        'You don’t need much. Pick one strong colour and carry it through the flowers, napkins and cloth, then let the outfits do the rest. Baskets, gourds, wood and woven mats look right because they belong there.',
        'If the couple are wearing kitenge with a busy pattern, keep the backdrop plain. A plain cloth behind a patterned outfit photographs well. Pattern on pattern doesn’t.',
      ] },
    ],
    faqs: [['How many people come to a ruracio?', 'It’s for the two families to agree. Ask each side for a firm number two weeks before, then cater for a few more, because relatives bring relatives.'], ['Does a ruracio have to be at the bride’s home?', 'It’s usually held at her family’s home. Some families choose a garden or venue when space is short. Ask her parents first, since they’re the hosts.']],
    sources: [['Kenyans.co.ke: the steps of ruracio', 'https://www.kenyans.co.ke/news/68388-ruracio-steps-complete-guide-kikuyu-dowry-processes'], ['Pulse Kenya: stages of a Kikuyu traditional marriage', 'https://www.pulse.co.ke/articles/lifestyle/relationships-and-weddings/5-stages-of-a-kikuyu-traditional-marriage-2025040212152332379']],
    service: '/weddings', next: ['traditional-weddings-in-kenya', 'wedding-colours-kenya', 'wedding-budget-kenya'],
  },
  {
    slug: 'traditional-weddings-in-kenya', topic: 'Traditions', date: '2026-12-23', cover: 'tent4',
    title: 'Ruracio, ngurario, ayie, koito: what’s the difference?', metaTitle: 'Ruracio vs ngurario, ayie and koito explained',
    desc: 'What happens at a Kikuyu ruracio and ngurario, a Luo ayie and a Kalenjin koito, who attends, and what each one means for planning the day.',
    short: 'Ruracio is the Kikuyu dowry negotiation. Ngurario is the ceremony that completes the marriage. Ayie is the Luo ceremony where the bride’s mother gives her consent. Koito is the Kalenjin negotiation that joins two families, followed by blessings.',
    body: [
      { h: 'At a glance', b: [
        { table: { head: ['Ceremony', 'Community', 'What it’s for'], rows: [['Kuhanda ithigi', 'Kikuyu', 'A branch is planted to show the bride is spoken for'], ['Ruracio', 'Kikuyu', 'The families negotiate and begin paying the dowry'], ['Ngurario', 'Kikuyu', 'The marriage is completed and celebrated'], ['Ayie', 'Luo', 'The bride’s mother accepts. The word means “I agree”'], ['Koito', 'Kalenjin', 'The families negotiate, agree and are joined']] } },
        { note: 'Customs differ between families, clans and counties, and the published accounts don’t all agree. Treat this as background, and your elders as the authority.' },
      ] },
      { h: 'Kikuyu: ruracio and ngurario', b: [
        'It usually begins with kumenya mucii, “knowing the home”, when the groom’s side visits to introduce themselves. Kuhanda ithigi follows. A branch is planted at the bride’s homestead, and some accounts add a young sheep and goat. Some families do both on one day.',
        'Then comes ruracio. Spokespeople and elders negotiate, traditionally in livestock and now often in cash. It can be paid over time. The bride is asked for her consent before gifts are accepted, and there’s a meal afterwards.',
        'Ngurario is the finish. A goat is slaughtered, meat is shared between the families in a set way, and the couple are recognised as married. That’s the difference in one line: **ruracio is the agreement, ngurario is the completion.** Many families now hold them close together, or stop at ruracio.',
      ] },
      { h: 'Luo: ayie', b: [
        'Ayie is generally described as the first of two stages. It’s held at the home of the bride’s parents, and it’s often the first time the groom formally meets them. A gift goes to her mother, whose acceptance gives the ceremony its name.',
        'The bride serves the groom food in front of everyone, usually with kuon (ugali), chicken and beef. The cattle for her father, called keny, come later, on another day.',
        'For planning, that means a home, a good kitchen and a guest list decided by custom. In some families, who attends is quite specific, so ask before you send invitations.',
      ] },
      { h: 'Kalenjin: koito', b: [
        'The families first check they can marry at all, sharing clan names and totems to be sure the couple aren’t related. Then the elders negotiate. The couple don’t do the talking.',
        'Once there’s agreement, elders from both sides give blessings. You may see segutyet, a plait of sacred grass, anointed with butter, and korosek leaves waved around the couple. Practice varies among the Nandi, Kipsigis, Tugen, Keiyo, Marakwet and others.',
        { photos: ['tent11'] },
      ] },
      { h: 'What they have in common when you’re hosting', b: [
        { ul: ['Elders come first: the best seats, the most shade and the first plate', 'Speeches need a microphone that works and a quiet generator', 'Talks run over. Plan food that can wait', 'Leave one open space for singing, dancing and arrivals', 'Agree with the family which moments aren’t for cameras'] },
        'Two communities marrying each other? Give each ceremony its own proper time instead of blending them into one. People travel to see their own done right. Our [ruracio checklist](/journal/ruracio-checklist) works for most of these days, whatever you call them.',
      ] },
    ],
    faqs: [['What is the difference between ruracio and ngurario?', 'Ruracio is the negotiation and payment of dowry between two Kikuyu families. Ngurario is the later ceremony that marks the marriage as complete.'], ['Is a customary marriage legal in Kenya?', 'Yes. The Marriage Act 2014 recognises customary marriage, and it should be registered. Ask the Registrar of Marriages about the current process.'], ['Can we do a traditional and a white wedding in one weekend?', 'Yes, and it can save on hire and travel. Check the pace with the elders first, and leave time for people to rest.']],
    sources: [['Pulse Kenya: stages of a Kikuyu traditional marriage', 'https://www.pulse.co.ke/articles/lifestyle/relationships-and-weddings/5-stages-of-a-kikuyu-traditional-marriage-2025040212152332379'], ['Kenyans.co.ke: the steps of ruracio', 'https://www.kenyans.co.ke/news/68388-ruracio-steps-complete-guide-kikuyu-dowry-processes'], ['Wikipedia: Ayie', 'https://en.wikipedia.org/wiki/Ayie'], ['K24: three steps in a Kalenjin koito', 'https://k24.digital/lifestyle/love-and-relationships/inside-3-important-steps-in-a-traditional-kalenjin-koito-ceremony']],
    service: '/weddings', next: ['ruracio-checklist', 'garden-wedding-licence-kenya', 'wedding-colours-kenya'],
  },
  {
    slug: 'garden-wedding-licence-kenya', topic: 'Weddings', date: '2026-12-23', cover: 'petal-line',
    title: 'Marrying in a garden, hotel or on the beach? You need a licence', metaTitle: 'Garden wedding licence in Kenya: cost and steps',
    desc: 'Weddings outside a registered place of worship or the Registrar’s office need a special licence. The fees, the documents and when to apply.',
    short: 'If the legal ceremony happens in a garden, hotel, home or on a beach, plan on a special marriage licence. For Christian and Hindu weddings outside a licensed place of worship, the State Law Office lists a fee of Kshs 14,200. You apply on eCitizen and then attend an interview. Start at least a month before.',
    body: [
      { h: 'Which weddings need it', b: [
        { table: { head: ['Where or who', 'Special licence?'], rows: [['Garden, hotel, resort, home, beach or rooftop', 'Yes'], ['One or both of you are foreign nationals', 'Yes'], ['You can’t give 21 days’ notice', 'Yes, if the Registrar accepts your reason'], ['Registrar’s office, after 21 days’ notice', 'No'], ['Registered place of worship', 'Not for the venue. Ask your minister what they need']] } },
        'It surprises people that a pastor in a hotel garden isn’t enough. The venue is what triggers the licence, not who leads the service.',
      ] },
      { h: 'What it costs', b: [
        { table: { head: ['Route', 'Fee listed by the State Law Office'], rows: [['Special licence, wedding outside a licensed place of worship', 'Kshs 14,200'], ['Special licence, wedding inside a licensed place of worship', 'Kshs 7,200'], ['Ordinary notice, Christian or Hindu', 'Kshs 600, then Kshs 3,300'], ['Ordinary notice, civil', 'Kshs 600, then Kshs 800, or Kshs 7,200 outside a licensed place']] } },
        'The two special licence fees above are for Christian and Hindu weddings. A July 2026 newspaper guide put the government total for an outside venue at between Sh14,400 and Sh21,400, so allow for the higher figure. Affidavits are extra. Fees change, and the amount eCitizen shows you is the one that counts.',
      ] },
      { h: 'What to have ready', b: [
        { ul: ['Copies of both national IDs or passports', 'Copies of both birth certificates, with names in the same order as on the IDs', 'One coloured passport photo each', 'Sworn affidavits of marital status', 'If divorced, the decree absolute. If widowed, the death certificate', 'For a religious wedding, a copy of the minister’s licence and the serial number of the marriage book', 'ID copies for two witnesses', 'If one of you is a foreign national, a certificate of no impediment and proof of legal status in Kenya'] },
        'Check the names first. If your birth certificate says one thing and your ID another, sort it out before you apply. Both of you must be 18 or older and have been in Kenya for at least seven days before applying.',
        'Ask your minister early whether they’re licensed to conduct marriages. Not every pastor is, and you’ll need that document to apply.',
      ] },
      { h: 'How to apply, step by step', b: [
        '**1. Apply on eCitizen.** Applications have been online only since January 2026. Find the Office of the Attorney General, choose Registration of Marriages and upload your documents.',
        '**2. Go to the interview.** Book an appointment on the platform. You both appear before the Registrar with your original documents.',
        '**3. Pay.** The licence fee is paid after the interview, not before.',
        '**4. Receive the licence.** For Christian and Hindu weddings it’s issued within three days of approval. The Registrar has discretion, so approval isn’t automatic.',
        { note: 'Watch the date if it’s a civil wedding. Under a special licence, it has to be held within 14 days of approval. Apply too early and the approval could run out before the day.' },
      ] },
      { h: 'If you have more time', b: [
        'The ordinary route is a written notice of at least 21 days, with the marriage held within 90 days of that notice. It’s open to Kenyan nationals and registered refugees living here. The notice page also lists a civil fee for weddings outside a licensed place, so if you’re planning well ahead, ask the Registrar which route suits your venue.',
        'Plenty of couples sign at the Registrar’s office quietly in the week, then hold the big garden ceremony on Saturday. If you do that, tell whoever is leading the ceremony, so the wording is right.',
        { photos: ['ceremony-aisle'] },
      ] },
    ],
    faqs: [['Do we need a special licence for a garden wedding in Kenya?', 'In most cases, yes. The State Law Office says a special licence applies when a civil, Christian or Hindu marriage takes place outside a gazetted location, and gives garden weddings and hotels as examples.'], ['Can two foreigners get married in Kenya?', 'A special licence is required when one or both partners are foreign. There have been reports of tighter rules for two non-resident foreigners, so confirm your case with the Registrar before you book flights.'], ['Can Nova apply for us?', 'The application is personal, so you sign in and submit it. We’ll put the dates in your plan and remind you what’s due.']],
    sources: [SPECIAL, LAW, STAR], caution: 'This is general information, not legal advice. Confirm fees and rules with the Registrar of Marriages.',
    service: '/weddings', next: ['garden-wedding-venues-nairobi', 'wedding-budget-kenya', 'traditional-weddings-in-kenya'],
  },
  {
    slug: 'best-month-for-a-wedding-in-nairobi', topic: 'Weddings', date: '2026-12-23', cover: 'tent12',
    title: 'The best month to get married in Nairobi', metaTitle: 'Best month for a wedding in Nairobi, by rainfall',
    desc: 'Nairobi’s rain and temperatures month by month, what each one means for an outdoor wedding, and how to plan for a wet season without worrying.',
    short: 'January, February, July, August and September are the driest months in Nairobi, each averaging around 30 mm of rain. January and February are warm. July and August are cool and often grey. April is the wettest, with about 125 mm.',
    body: [
      { h: 'Month by month', b: ['Tap a month to see what it’s usually like and what we’d plan for.', { tool: 'rain' }] },
      { h: 'Dry isn’t the same as sunny', b: [
        'July is one of the driest months and also the coolest, with nights near 13°C and plenty of flat grey sky. That light is lovely for photographs, because nobody squints. It’s less lovely for bare shoulders at nine in the evening. Hire heaters and tell guests to bring a shawl.',
        'January and February give you blue sky and warm evenings. They’re also hard on lawns and flowers. Ask the venue if they water the grass, and keep cut flowers in the shade until the last hour.',
      ] },
      { h: 'If your date is in the rains', b: [
        'Plenty of good weddings happen in April and November. Rain often comes in the afternoon or overnight and leaves a clean, green garden behind. What spoils a day is having no plan.',
        { ul: ['Hold the ceremony earlier, before the afternoon clouds build', 'Choose ground that slopes gently and drains', 'Put a floor under the tent, not only a carpet', 'Cover the walk from the cars to the ceremony, and from there to dinner', 'Agree on one time, and one person, to make the call to move indoors'] },
        { photos: ['reception-stage', 'tent3'] },
      ] },
      { h: 'A simple rain plan', b: [
        'Make the decision before you need it. On the Monday, look at the forecast and warn your suppliers. Two days before, check again and confirm the layout. On the morning, one person decides by an agreed hour, and everyone works to that plan.',
        'Tell guests what to wear on their feet. A line on the invitation saying the ceremony’s on grass saves a lot of good shoes.',
        'Order umbrellas in one plain colour. If it rains, they look planned. If it’s sunny, they’re shade.',
      ] },
      { h: 'What time should the ceremony start?', b: [
        'Nairobi sits close to the equator, so sunset comes at around half past six all year. For soft light in the couple’s photographs, you want the hour before that. A ceremony at three, photographs at five and dinner at seven works in most months.',
        'In the wet months, bring it all forward. A late-morning ceremony gives you a better chance of a dry aisle.',
      ] },
      { h: 'Rain isn’t the only thing on the calendar', b: [
        'December weekends fill early, with family home for the holidays. August and other school holidays suit guests with children. The end of the month is when many people have been paid, which matters if you’re counting on contributions.',
        'Outside Nairobi the pattern shifts. The coast has its own seasons, and the Mara and the lakes can be wet when the city is dry. Check the place, not just the month. And if your heart is set on one Saturday, book it, then plan for its weather.',
      ] },
    ],
    faqs: [['What is the driest month in Nairobi?', 'On average January, at around 28 mm of rain, with September, July, February and August close behind.'], ['When are the long and short rains?', 'The long rains usually fall between March and May. The short rains usually come between October and December.'], ['How far ahead should we book?', 'Six to twelve months ahead gives you the most choice, especially for Saturdays in December, January and August.']],
    sources: [CLIMATE, ['Kenya Meteorological Department: forecasts', 'https://meteo.go.ke/']], caution: 'Averages describe many years, not your Saturday. Check the Kenya Met forecast in the final week.',
    service: '/weddings', next: ['garden-wedding-venues-nairobi', 'tent-size-for-100-guests', 'wedding-budget-kenya'],
  },
  {
    slug: 'tent-size-for-100-guests', topic: 'Tents & decor', date: '2026-12-23', cover: 'tent-aerial-close',
    title: 'What size tent do you need for 100 guests?', metaTitle: 'Tent size for 100 guests, in metres',
    desc: 'About 150 square metres for a seated dinner for 100, or 190 with a dance floor. Sizes for 50 to 300 guests, plus a calculator.',
    short: 'For 100 guests at round tables, allow about 150 m², such as 10 by 15 metres. Add a dance floor and it’s closer to 190 m². With a stage and buffet too, plan on around 230 m². In rows of chairs, the same 100 people fit in about 90 m².',
    body: [
      { h: 'Sizes at a glance', b: [
        { table: { head: ['Guests', 'Standing', 'Rows of chairs', 'Seated dinner', 'Dinner and dancing', 'Dinner, dancing, stage and buffet'], rows: [['50', '40 m²', '50 m²', '80 m²', '100 m²', '140 m²'], ['100', '80 m²', '90 m²', '150 m²', '190 m²', '230 m²'], ['150', '120 m²', '140 m²', '230 m²', '280 m²', '330 m²'], ['200', '160 m²', '180 m²', '300 m²', '370 m²', '430 m²'], ['300', '240 m²', '270 m²', '450 m²', '560 m²', '630 m²']] } },
        'These are rounded planning figures: 1.5 m² a person at round tables, 0.9 in rows and 0.8 standing. Hire companies use slightly different numbers, and some allow a full square metre for each standing guest. Your site will have the final say.',
      ] },
      { h: 'Work out yours', b: [{ tool: 'size' }] },
      { h: 'Why the number on the quote can mislead', b: [
        'A tent sold as “for 100” often means 100 people on chairs, packed in. Ask two questions: seated how, and with what else inside? A bar, a cake table, a DJ and a couple’s table can easily take the space of thirty guests.',
        'Width matters too. In a long, narrow tent, the back tables watch the speeches from another county. For dinners we like a shape no longer than about two and a half times its width.',
        { photos: ['stage10'] },
      ] },
      { h: 'Which kind of tent?', b: [
        '**Frame marquee.** Straight sides and no poles in the middle, so every metre is usable. It’s the easiest shape for dinners and stages.',
        '**Clear roof.** Beautiful at night and under trees. By day it heats up, so plan fans, open sides or a lined section over the tables.',
        '**Open canopy or pergola.** Shade and drapes without walls. It’s lovely for a lunch or a ruracio in a dry month, but it won’t stop sideways rain.',
        'If you’re unsure between two sizes, take the larger one and dress it well. An empty corner can hold a lounge. A full one can’t hold anything.',
      ] },
      { h: 'Measure the site in five minutes', b: [
        'Most adults take steps of roughly three-quarters of a metre. Walk the length, multiply by 0.75, and do the same for the width. That’s near enough to know whether a 10 by 15 will fit. Then send us a few photos from each corner, and we’ll measure it properly before anything’s confirmed.',
      ] },
      { h: 'Leave room outside as well', b: [
        'The tent isn’t the footprint. Ropes, pegs or weights, the generator, the catering tent and a path for the truck all need ground. As a rule of thumb, look for a flat area with at least three clear metres on every side.',
        'Look up before you look down. Branches and power lines rule out more spots than slopes do.',
      ] },
    ],
    faqs: [['How many round tables for 100 guests?', 'Ten tables of ten, or twelve to thirteen tables of eight. Eight is more comfortable and easier to talk across.'], ['How big should the dance floor be for 100 guests?', 'About 35 square metres is generous. Not everyone dances at once, however good the DJ is.'], ['Do we need a floor?', 'On firm, dry, level grass you can often do without. In the rains, on a slope or for heels and dancing, a floor is worth the money.']],
    sources: [['Gala Tent: marquee capacity guide', 'https://www.galatent.co.uk/marquees/marquee-capacity-guide'], ['GL events: marquee size guide', 'https://www.glevents.co.uk/articles-guides/marquee-size-guide']],
    service: '/tents-and-decor', next: ['garden-wedding-venues-nairobi', 'best-month-for-a-wedding-in-nairobi', 'conference-planning-checklist-kenya'],
  },
  {
    slug: 'garden-wedding-venues-nairobi', topic: 'Weddings', date: '2026-12-23', cover: 'ceremony-hedge',
    title: 'How to choose a garden wedding venue in Nairobi', metaTitle: 'Garden wedding venues in Nairobi: what to ask',
    desc: 'Visiting garden venues in Nairobi, Karen or Tigoni? The questions to ask, what to look for on the ground and the permit fees people miss.',
    short: 'Visit at the hour you’ll marry, on a weekend, and ideally after rain. Check four things before you look at the view: drainage, power, toilets and how late music can play. Then ask what the hire fee leaves out.',
    body: [
      { h: 'Why there’s no top ten here', b: [
        'Lists of venues go out of date fast, and prices faster. A garden that’s perfect for 60 is miserable for 250. So here’s how we look at a place instead, whether it’s in Karen, Tigoni, Limuru, Kiambu Road or your aunt’s compound.',
      ] },
      { h: 'Your visit, in order', b: ['Tick these off on your phone as you walk around, then send the list to whoever couldn’t come.', { tool: 'venue' }] },
      { h: 'Read the ground', b: [
        'Walk the lawn in the shoes you’ll wear. Soft patches and a low corner mean water sits there. Look for tyre marks, which tell you where trucks have been getting stuck.',
        'Then find the sun. Stand where the couple would stand, at the right hour, and see who’s squinting. It’s easy to turn a ceremony round on paper and very hard on the day.',
        { photos: ['field-topdown', 'arbour-roses'] },
      ] },
      { h: 'Noise, neighbours and permits', b: [
        'Ask what time amplified music has to stop, and who has actually enforced it. In Nairobi, the county’s 2026 Finance Act is reported to set a noise permit of Ksh10,000 for a garden wedding and Ksh20,000 for a wedding in a residential area. Penalties for ignoring the rules can be several times the fee.',
        'Some venues include the permit and some don’t mention it. Ask to see it. The county can confirm which category yours falls under.',
        'The wedding itself also needs paperwork. A garden isn’t a registered place of worship, so you’ll need [a special marriage licence](/journal/garden-wedding-licence-kenya).',
      ] },
      { h: 'Think like a guest', b: [
        'Arrive the way they will. Is the turning easy to miss? Would a driver find it in the dark? If the last kilometre is murram, what does it do in the rain? Karen on a Saturday afternoon isn’t the same drive as Karen on a Tuesday morning.',
        'Then walk from the parking to the ceremony with your grandmother in mind. If it’s long, steep or soft underfoot, you’ll want a drop-off point, a firm path and a chair halfway.',
      ] },
      { h: 'Compare the full price', b: [
        'One garden charges little and includes nothing. Another looks expensive but comes with chairs, a generator and a rain plan. Before you compare, add these to each:',
        { ul: ['Tent, floor, tables and chairs', 'Power for lights, music and the caterers', 'Toilets, if there aren’t enough', 'Security and parking staff', 'Fees for bringing your own caterer or decorator', 'Extra hours for setting up the day before'] },
      ] },
    ],
    faqs: [['How many guests fit in a garden venue?', 'Ask for the seated number with a tent up, not the standing number for an empty lawn. Our [tent size guide](/journal/tent-size-for-100-guests) helps you check it.'], ['Can we use our own decorator?', 'Many gardens allow it, sometimes for a fee. Get it in writing, along with the time your suppliers can come in.'], ['Is a family compound a good idea?', 'It can be the best of all. Budget for power, water, toilets, parking and a floor, and talk to the neighbours early.']],
    sources: [NOISE, STAR], caution: 'Fees are as reported in 2026. Confirm them with Nairobi City County before you budget.',
    service: '/weddings', next: ['garden-wedding-licence-kenya', 'tent-size-for-100-guests', 'best-month-for-a-wedding-in-nairobi'],
  },
  {
    slug: 'wedding-colours-kenya', topic: 'Tents & decor', date: '2026-12-23', cover: 'seats11',
    title: 'Wedding colours that work in Kenyan light', metaTitle: 'Wedding colours in Kenya: palettes that work',
    desc: 'Five wedding colour palettes from events we’ve set up in Kenya, why each one works outdoors, and how to test yours before you buy anything.',
    short: 'Choose one main colour, one supporting colour and one natural material. Our midday sun washes out pale tones and red soil warms everything, so pick shades a little deeper than the ones you like on screen.',
    body: [
      { h: 'Five palettes from our own events', b: [
        '**White, forest green and wood.** For a wedding in a clearing, the trees already supplied the colour. White chairs and roses, green napkins, woven mats. It’s calm, and it’s hard to get wrong in a garden.',
        { photos: ['green-napkins', 'top-table'] },
        '**Burnt orange, gold and stone.** One hot colour carried from the flowers to the plates, against an old stone wall. It suits red soil and late-afternoon light.',
        { photos: ['seats4'] },
        '**Navy and orange.** They’re opposites on the colour wheel, so each makes the other look brighter. Navy linen also forgives a spilled drink.',
        '**White, blush and soft green.** Long borders of flowers down a grass aisle, with everything else kept white. It’s best under shade, because bright sun turns blush into beige.',
        { photos: ['stage11'] },
        '**Pastel pink, blue, yellow and mint.** The exception to every rule here, because it lives indoors. Under steady hall lighting, soft colours keep their shape. We used it for [a child’s birthday](/journal/kids-birthday-party-nairobi).',
      ] },
      { h: 'Why your phone lies to you', b: [
        'Most pictures you save were taken in softer light, a long way from the equator. Around midday here, the sun is nearly overhead. Pastels fade, white glares and shiny fabrics flash in photographs.',
        'So test it. Take your fabric, a napkin and a flower to the venue at the hour of the ceremony, and photograph them on the grass. Ten minutes will tell you more than a month of scrolling.',
      ] },
      { h: 'Build it in three', b: [
        { ul: ['**Main colour, about 60 percent.** Linen, drapes, the backdrop. Usually the quietest one', '**Second colour, about 30 percent.** Flowers, napkins, bridesmaids', '**Accent, about 10 percent.** Candles, ribbon, stationery, the groom’s tie'] },
        'Then add a material instead of a fourth colour. Wood, basket, clay and brass bring warmth without competing. They’re easy to find here, and they don’t date.',
      ] },
      { h: 'Flowers that last the afternoon', b: [
        'Kenya grows roses for the world, so they’re a sensible place to start. Ask your florist what’s good that week instead of asking for one exact bloom. You’ll get fresher flowers, and often more of them.',
        'Heat is the enemy. Roses and carnations hold up well, while hydrangeas and other soft, thirsty flowers droop quickly without water. Greenery fills space beautifully and copes with the sun.',
        'Give flowers a second job. The ceremony arrangements can go on to the top table, and small jars can go home with your aunties.',
      ] },
      { h: 'Let evening change it', b: [
        'Colours shift once the sun goes. Warm bulbs turn white linen to cream, make orange glow and push navy towards black. If your dinner runs past half past six, look at your samples under a warm lamp too.',
      ] },
      { h: 'When there are two ceremonies', b: [
        'Let the traditional day be the loud one. Kitenge, beadwork and shuka reds need a plain setting. Then carry a single colour from it into the white wedding, perhaps in the napkins or the flowers. The two days will feel related without matching.',
        'Ask both mothers what they’re planning to wear before you print anything. It’s a small question that prevents a large problem.',
      ] },
    ],
    faqs: [['How many colours should a wedding have?', 'Two or three, plus a natural material such as wood or basket. More than that is hard to hold together across flowers, linen and outfits.'], ['Which colours look best in photographs outdoors?', 'Mid to deep tones: forest green, navy, rust, burgundy, mustard. Very pale colours lose detail in strong sun.']],
    sources: [], service: '/tents-and-decor', next: ['ruracio-checklist', 'wedding-budget-kenya', 'garden-wedding-venues-nairobi'],
  },
  {
    slug: 'conference-planning-checklist-kenya', topic: 'Corporate', date: '2026-12-23', cover: 'IUCN4',
    title: 'The conference planning checklist', metaTitle: 'Conference planning checklist for Kenya',
    desc: 'A working conference checklist for Kenya: purpose, venue, permits, speakers, visiting guests and the run-through. Tick it off and share it.',
    short: 'Decide what should be different when people leave. Then fix the date, the numbers and one person who can say yes. Give a conference of a few hundred people three to six months, and never skip the technical run-through.',
    body: [
      { h: 'Your checklist', b: ['Tick items as you go. The list stays on this device, and you can send it to your team on WhatsApp.', { tool: 'conference' }] },
      { h: 'One decision-maker', b: [
        'Committees are good at ideas and slow at approvals. Before anything else, name the person who can approve a cost or a design within a day. If a backdrop needs six signatures, it’ll be printed the night before, with a mistake in it.',
      ] },
      { h: 'Match the room to the work', b: [
        { table: { head: ['What people will do', 'Layout', 'Space for 200'], rows: [['Listen to speakers', 'Theatre rows', 'About 180 m²'], ['Discuss and take notes', 'Round tables', 'About 300 m²'], ['Mingle and see exhibits', 'Standing', 'About 160 m², plus stands']] } },
        'Add the stage, screens, cameras and interpreters’ booths on top. If there are breakout sessions, put them within two minutes’ walk of the main hall, or people will drift to the car park.',
        { photos: ['stage2', 'IUCN5'] },
      ] },
      { h: 'Registration sets the mood', b: [
        'The first queue is your first impression. Allow one desk for roughly every fifty people arriving in the same half hour, split by surname, with a separate desk for problems. Print spare badges. Someone’s name will be spelled wrong, and fixing it in a minute is excellent hospitality.',
      ] },
      { h: 'Write the running order for the crew', b: [
        'Guests need a programme. The crew needs something else: a single page with minute-by-minute cues, who’s on stage, which microphone, which slide and who’s waiting in the wings. Send it to every supplier, with one phone number at the top.',
        'Build in slack. If four speakers each run five minutes over, lunch is twenty minutes late and the kitchen is the first to suffer. Give the chairperson a visible timer and your permission to use it.',
      ] },
      { h: 'Plan for the power cut', b: [
        'Ask the venue how long the generator takes to start, and which sockets it feeds. The projector, sound desk and streaming laptop should be on battery backup, so a short cut doesn’t restart everything.',
        'Have a second internet connection from a different provider. Test both while the hall’s busy, not while it’s empty.',
      ] },
      { h: 'The hour that saves the day', b: [
        'Hold a technical run-through in the real room, with the real slides on the real screens. Check that videos have sound, clickers reach the stage and the lectern microphone suits the shortest and tallest speakers. If it’s being streamed, watch it on a phone outside the building.',
        'Hosting delegates from abroad? Build the transfers from the flight list, not the programme. Our [corporate team](/corporate-events#hosting) can meet them at the airport and look after the rest of the stay.',
      ] },
    ],
    faqs: [['How far ahead should we plan a conference in Kenya?', 'Three to six months for a few hundred delegates. Allow longer if you’re inviting international speakers, who may need visas or travel approvals.'], ['Do we need permits?', 'A private meeting in a hotel usually needs little from you. Outdoor or public events can need county permits, music licences and police notice. Ask your venue what it already holds.'], ['How long should sessions be?', 'Forty-five minutes, with a real break every ninety. Tea is where half the useful conversations happen.']],
    sources: [], service: '/corporate-events', next: ['tent-size-for-100-guests', 'best-month-for-a-wedding-in-nairobi', 'kids-birthday-party-nairobi'],
  },
  {
    slug: 'kids-birthday-party-nairobi', topic: 'Celebrations', date: '2026-12-23', cover: 'stage8',
    title: 'Planning a child’s birthday party in Nairobi', metaTitle: 'Kids’ birthday party in Nairobi: a simple plan',
    desc: 'How long a children’s party should last, a running order that works, ideas by age, and how to keep the parents happy in Nairobi weather.',
    short: 'Keep it to two hours for under-fives and three for older children. Start mid-morning, feed them early, cut the cake before anyone’s tired and plan one main activity, not five.',
    body: [
      { h: 'A running order that works', b: [
        { table: { head: ['Time', 'What happens'], rows: [['10:30', 'Arrive, free play, water and fruit'], ['11:00', 'The main activity or entertainer'], ['11:40', 'Food, sitting down'], ['12:05', 'Cake, candles, singing'], ['12:15', 'Free play while parents eat'], ['12:30', 'Party bags and goodbye']] } },
        'Morning suits small children, who are fresh, and Nairobi, where rain is more likely later in the day during the wet months. For older ones, push everything back and add an hour.',
      ] },
      { h: 'Ideas by age', b: [
        { ul: ['**One.** It’s really for the grown-ups. A shady mat, a small cake to destroy and a wall of photos from the first year', '**Two to four.** Things to climb into. A castle, a tent, a cardboard car. Bubbles beat most entertainers', '**Five to seven.** A treasure hunt, face painting, a magician. They’ll follow rules, briefly', '**Eight to eleven.** Making something: pizza, slime, a football match with a real trophy', '**Twelve and up.** Ask them. Then provide food, music and distance'] },
        { photos: ['stage9'] },
      ] },
      { h: 'Think at their height', b: [
        'Get down on your knees and look at the room. That’s the view. Tables should be low enough for elbows, and the best decoration should start at the floor. We build sets with a door, because children don’t look at a backdrop. They go through it.',
        'Leave the middle empty. They’re going to run, and it’s better if they run there.',
      ] },
      { h: 'Keep it safe and easy', b: [
        { ul: ['Ask about allergies on the invitation', 'Peg or weigh down everything that can blow over', 'Keep water, the braai and the gate out of reach, with one adult on each', 'Swap small balloons for large ones with under-threes, and clear up burst pieces', 'Ask before you post photos of other people’s children'] },
        'And feed the parents. A chair, some shade and a proper samosa will be remembered longer than the balloons.',
      ] },
      { h: 'Food they’ll actually eat', b: [
        'Small and familiar wins: mini chapatis, samosas, sausages, fruit on a stick, chips if you must. Put it at their height, on plates they can carry. Save the spicy things for the adults’ table.',
        'Serve the cake in small pieces. Half of it is going on the grass anyway.',
      ] },
      { h: 'One theme, three places', b: [
        'You don’t need the theme on every napkin. Put it in three places and do them properly: the entrance, the cake table and the thing they take home. The child sees it on arrival, in the photographs and in the car.',
        'Ask the child, too. A four-year-old’s idea of a castle is more interesting than ours.',
      ] },
      { h: 'Home or venue?', b: [
        'Home is cheaper and calmer for the child. A venue saves your carpet and your evening. If you’re at home, hire the parts that hurt: tables, shade, the set and someone to clear it all away. That’s most of what we do for [celebrations](/celebrations).',
      ] },
    ],
    faqs: [['How many children should we invite?', 'An old rule is the child’s age plus one, which keeps it calm for little ones. If you’re inviting the whole class, book help.'], ['How far ahead should we plan?', 'Four to six weeks is comfortable for a themed party with custom pieces.'], ['What if it rains?', 'Have a canopy or a cleared room ready, and one quiet activity in a box. Children mind rain far less than parents do.']],
    sources: [], service: '/celebrations', next: ['tent-size-for-100-guests', 'best-month-for-a-wedding-in-nairobi', 'wedding-colours-kenya'],
  },
];

export const lists = {
  ruracio: { name: 'Ruracio checklist', groups: [
    ['Two months before', ['Date agreed by both families', 'Spokesperson chosen on each side', 'Order of the day written down with the elders', 'Budget and contributions settled']],
    ['One month before', ['Guest numbers from both sides', 'Tent or canopy, tables and chairs booked', 'Caterer or cooking team confirmed', 'Photographer and sound booked', 'Outfits for the couple and maids fitted', 'Colours and decor chosen']],
    ['The week before', ['Gifts and livestock arranged as agreed', 'Final numbers to the caterer', 'Parking and directions shared', 'Water, toilets and power checked', 'Cash ready for small payments']],
    ['On the day', ['Shade and best seats for the elders', 'Clear path for the visitors’ arrival', 'Microphone tested', 'Someone at the gate to welcome guests', 'Food held back for late arrivals', 'Someone in charge of clearing up']],
  ] },
  venue: { name: 'Garden venue checklist', groups: [
    ['The ground', ['Drains well after rain', 'Flat enough for tables', 'Room for a tent and three metres around it', 'Shade at the ceremony hour', 'No low branches or power lines']],
    ['The basics', ['Enough toilets for our number', 'Power for music, lights and kitchen', 'Backup generator', 'Water on site', 'Parking for everyone', 'A truck can get in']],
    ['The rules', ['Time music must stop', 'Who gets the noise permit', 'Our own caterer and decorator allowed', 'Set-up the day before allowed', 'Only one wedding that day']],
    ['The contract', ['Everything included is listed', 'Rain plan in writing', 'Deposit and refund terms', 'Price for extra hours', 'Name and number of the person on duty']],
  ] },
  conference: { name: 'Conference checklist', groups: [
    ['Three to six months before', ['Purpose in one sentence', 'Date checked against holidays and rival events', 'Budget approved', 'One decision-maker named', 'Venue visited and held', 'Keynote speakers invited']],
    ['Two months before', ['Programme drafted', 'Registration open', 'Stage, screens and sound booked', 'Branding approved', 'Hotels and transfers for visitors', 'Permits checked with the venue']],
    ['Two weeks before', ['Final numbers and dietary needs', 'Slides collected', 'Badges and signs printed', 'Running order sent to every supplier', 'Interpreters and stream confirmed']],
    ['The day before', ['Technical run-through with real slides', 'Microphones and clickers tested', 'Registration desk set', 'Power backup tested', 'Emergency exits clear']],
    ['Afterwards', ['Thank-you and slides sent', 'Feedback collected within two days', 'Costs closed against budget', 'Debrief held']],
  ] },
};

export const postBySlug = (s) => posts.find((p) => p.slug === s);
export const postPath = (p) => `/journal/${p.slug}`;
export const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
const words = (b) => (typeof b === 'string' ? b : [b.note, ...(b.ul || []), ...(b.table ? [b.table.head, ...b.table.rows].flat() : [])].filter(Boolean).join(' '));
export const wordCount = (p) => plain([p.short, ...p.body.flatMap((s) => [s.h, ...s.b.map(words)]), ...p.faqs.flat()].join(' ')).split(/\s+/).length;
export const minutes = (p) => Math.max(2, Math.round(wordCount(p) / 220));
export const nice = (d) => { const [y, m, n] = d.split('-').map(Number); return `${n} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`; };
