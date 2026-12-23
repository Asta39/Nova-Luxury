// The written half of each service page. Edit freely: plain text, one string per paragraph.
export const guides = {
  '/weddings': {
    title: 'What a wedding here really takes.',
    lead: 'Most couples are planning their first one. Here’s what we’d tell a friend.',
    articles: [
      { h: 'Two families, more than one ceremony', p: [
        'In Kenya a wedding is often a season, not a day. There’s the family introduction, the dowry ceremony, the church, mosque, temple or garden, and the party that follows.',
        'Every community has its own names and its own order. A Kikuyu family may be preparing a ruracio and an ngurario, a Luo family an ayie and a nyombo, a Kalenjin family a koito. Even within one community, two families will do it differently. So we start by listening to the elders, write down what happens when and who speaks, and only then talk about tents and flowers.',
        'If you’re having both the traditional and the white wedding, plan them together. The same draping, chairs and crew can often serve twice, and guests who travel only need to do it once.',
      ], photos: ['seats3', 'garden-under-canopy'] },
      { h: 'Plan for rain. Then hope.', p: [
        'The long rains usually fall between March and May, and the short rains between October and December. January, February and the middle of the year are drier, which is also why those Saturdays go first.',
        'You can still marry outdoors in April. It means choosing ground that drains, putting a floor under the tent, keeping a covered path between ceremony and dinner, and having a set time on the day when we decide whether to move. We agree that time with you in advance, so nobody is debating it with wet shoes.',
      ], photos: ['reception-wide'] },
      { h: 'Where to have it', p: [
        'Gardens in and around Nairobi are the easiest for guests and suppliers. The lakes give you water and acacias within a drive. The coast, the Mara and Mount Kenya turn the wedding into a trip.',
        'A family compound costs nothing to hire and means the most, but it needs everything brought in: power, water, toilets, parking and a floor. We’ll visit and tell you honestly what that adds, because a “free” venue isn’t always the cheaper one.',
      ], photos: ['tent12', 'seats10'] },
      { h: 'Spending it well', p: [
        'Guest count decides almost everything else. Each table you add needs chairs, linen, flowers, food and more tent, so settle the list before you fall in love with a centrepiece.',
        'After that, put the money where people spend the time. They’ll look at the ceremony for an hour and sit at the table for four. Good chairs, good light and food that arrives hot are remembered long after the backdrop.',
      ], photos: ['green-napkins', 'cake'] },
    ],
    when: { title: 'From yes to the last dance.', items: [
      ['Six to twelve months before', 'Date, guest list, venue and budget. We hold the date, walk the site with you and draw the first concept.'],
      ['Four to six months', 'Caterer, photographer, music and flowers are booked. Families agree the order of the traditional ceremony.'],
      ['Two to three months', 'Colours, table settings and layout are settled. Invitations go out. Travel and rooms are arranged for guests coming from far.'],
      ['The last month', 'Final numbers, seating, the running order and a rain plan. Every supplier gets the same schedule.'],
      ['The days before', 'Tents and floors go up first, then drapes, power and lights, then tables. Flowers come last, so they’re fresh.'],
      ['The day', 'We’re there before the first guest and after the last one. You don’t carry a phone.'],
    ] },
    faqs: [
      ['What happens if it rains?', 'We plan a covered version of the day from the start: tent, floor and dry paths. On the day we make the call at a time agreed with you.'],
      ['Can you work with suppliers we’ve already chosen?', 'Yes. Send us their contacts and we’ll fold them into the schedule and the site plan.'],
      ['Do you plan weddings of all faiths?', 'Yes. We’ll sit with your priest, pastor, imam, pandit or elders early on, so the set-up respects how the ceremony has to run.'],
    ],
  },
  '/corporate-events': {
    title: 'Getting a room full of people to agree on something.',
    lead: 'That’s usually the real brief. The stage, the screens and the lunch are there to help it happen.',
    articles: [
      { h: 'Start with what should be different afterwards', p: [
        'Before we talk about venues, we ask one question: what should people know, sign, buy or believe when they walk out?',
        'The answer changes the room. If delegates need to argue something through, they need round tables, not rows. If a minister is making an announcement, the cameras need a clean line to the stage and a backdrop that reads on television. If it’s a thank-you to staff, the speeches should be short and the food should be good.',
      ], photos: ['IUCN2', 'stage2'] },
      { h: 'A venue where there isn’t one', p: [
        'Some events belong in a hotel ballroom. Others belong where the work happens, on a site, a reserve or open ground.',
        'We’ve put up full venues on bare grassland: marquee, floor, stage, seating and power, with a red carpet running out into the grass. It takes longer than booking a ballroom and needs an early site visit, but nobody forgets where they were.',
      ], photos: ['tent9'] },
      { h: 'Sound, screens and people who aren’t in the room', p: [
        'Most events now have two audiences. We can set up the sound, LED screens, recording and live streaming, and link rooms in different places when a programme runs in more than one.',
        'We ask for presentations before the day and test them on the actual screens. It’s a dull hour that saves an embarrassing one.',
      ], photos: ['IUCN4', 'IUCN5'] },
      { id: 'hosting', h: 'Hosting guests from abroad', p: [
        'If your guests are flying in, their event begins at the airport. We meet them at arrivals, drive them to a room that’s ready and look after transport and security for the length of the stay.',
        'Send us the flight list and we’ll build the transfers around it, late landings included. Each guest gets one itinerary and one number to call.',
        'When the programme ends, we can take the group on to a safari in the Maasai Mara, a few days at the coast or an evening out in Nairobi, and then back to the airport in good time.',
      ], photos: ['savannah-interior'] },
    ],
    when: { title: 'From brief to debrief.', items: [
      ['First week', 'You send the brief: purpose, date, numbers, budget range. We come back with questions, then a proposal.'],
      ['Planning', 'Venue or site confirmed, layout drawn, 3D render for larger rooms. Your brand team approves the stage, signage and print.'],
      ['Build-up', 'Registration, speakers, travel and hotels. Suppliers work from one schedule, and so do you.'],
      ['Set-up', 'Structure, power and stage first. Then a technical run-through with your slides on the real screens.'],
      ['Event day', 'We run the programme and look after your guests. You have one person to call.'],
      ['Afterwards', 'We clear the site, then sit down with you to go through what worked, what didn’t and what to change next time.'],
    ] },
    faqs: [
      ['Can you run an event in more than one place at once?', 'Yes. We can set up several rooms or towns and link them with a live stream, working from one running order.'],
      ['Do you handle permits?', 'Larger public events can need county permits, music licences and notice to the police. We’ll tell you early which ones apply to yours and help you get them.'],
      ['Do you report back after the event?', 'Yes. We hold a closing meeting to review the day and gather feedback for the next one.'],
    ],
  },
  '/celebrations': {
    title: 'It’s about one person. Start there.',
    lead: 'The best parties aren’t the biggest. They’re the ones where the guest of honour looks round and thinks, you noticed.',
    articles: [
      { h: 'Skip the theme. Tell us a story.', p: [
        'A theme from a catalogue looks like a catalogue. So we ask what they collect, what they sing in the car, what they were like at twelve.',
        'One detail is usually enough. A grandfather’s sixtieth can be built around the tea he grew. A first birthday can be a wall with one photo for every month. Once we have that, the colours and the cake more or less choose themselves.',
      ], photos: ['stage8'] },
      { h: 'For children', p: [
        'Children remember what they could climb into, eat and take home. We build sets they can walk through and put tables at their height, then leave a clear space in the middle, because they will run.',
        'Two hours is plenty for under-fives. Older ones can manage three. We’ll plan food early, cake before anyone is tired, and somewhere with shade and a chair for the parents.',
      ], photos: ['stage9'] },
      { h: 'For the big numbers', p: [
        'Fiftieths, sixtieths, silver anniversaries, graduations and retirements bring four generations into one tent. Grandparents need shade, a firm chair and music low enough to talk over. Teenagers need somewhere that isn’t next to them.',
        'We leave room in the programme for people to speak, and we ask them beforehand, so the best stories aren’t told in the car park afterwards.',
      ], photos: ['seats8', 'tent6'] },
      { h: 'At home', p: [
        'Your own garden is a lovely place for a party and a tiring place to host one. We’ll measure up, bring in what’s missing and deal with the setting up, the clearing away and the rubbish.',
        'By the next morning it should look as if nothing happened, except for the photographs.',
      ], photos: ['tent4'] },
    ],
    when: { title: 'Four to six weeks, start to finish.', items: [
      ['Week one', 'We talk about the person, the numbers and the place. You get an idea and a price.'],
      ['Week two', 'We visit, measure and agree the layout. Custom pieces go into the workshop.'],
      ['Weeks three and four', 'Food, cake, music and entertainers are booked. You send the invitations, or we do.'],
      ['The day before', 'Anything heavy goes up quietly: tents, power, sets.'],
      ['The day', 'We finish the styling, run the timings and stay until it’s cleared away.'],
    ] },
    faqs: [
      ['What ages do you plan for?', 'All of them. We’ve set up for first birthdays, and we’re just as happy planning a ninetieth.'],
      ['Can you arrange entertainers for children?', 'Yes. Mascots, clowns, face painters and games can be booked to suit the age group.'],
      ['Can you include family traditions?', 'Please bring them. Recipes, songs, prayers and blessings from elders can all be given a proper place in the programme.'],
    ],
  },
  '/tents-and-decor': {
    title: 'Choosing a tent without guessing.',
    lead: 'It’s the biggest thing you’ll hire and the hardest to picture. A few things worth knowing first.',
    articles: [
      { h: 'Which kind', p: [
        'A lined marquee is a room: walls, a ceiling, control over the light. Choose it for dinners, conferences and any month when it might rain.',
        'A clear roof keeps the sky and the trees. It’s beautiful in the evening and warm at midday, so it suits late-afternoon starts. A timber canopy gives shade and a frame for flowers, with no walls between your guests and the garden. It’s for dry days.',
      ], photos: ['tent3', 'stage10'] },
      { h: 'The ground matters more than the tent', p: [
        'Before we quote, we like to walk the site. We’re looking at the slope, where water goes, what’s buried, how a truck gets in and where the power comes from.',
        'Soft lawn may need boards. Paving can’t take pegs, so the frame has to be weighted. None of this is a problem in week one. All of it is a problem on the morning.',
      ], photos: ['tent11'] },
      { h: 'What turns it into a room', p: [
        'Drapes first, because the ceiling is what everyone sees when they walk in. Then the floor, then light at three heights: overhead, on the tables and at the edges.',
        'Flowers go where people look: the entrance, the top table and the middle of each table, kept low or high so guests can see each other across it.',
      ], photos: ['tent8', 'savannah-chairs'] },
      { h: 'Hiring only part of it', p: [
        'You can take the whole set-up, or just the chairs. Plenty of planners and families come to us for structure and styling and run the rest themselves.',
        'Tell us what you have and who else is on site. We’ll agree who goes in when, so the caterer isn’t laying tables under a ceiling that’s still being hung.',
      ], photos: ['seats5', 'tent1'] },
    ],
    when: { title: 'How the build runs.', items: [
      ['Site visit', 'We measure, check access and power, and mark where everything goes.'],
      ['Layout and quote', 'You get a floor plan and a list of what’s included, item by item.'],
      ['Structure', 'Frame, roof, walls and floor. Larger marquees go up at least a day ahead.'],
      ['Dressing', 'Drapes, power, lights, tables, chairs, linen, then flowers.'],
      ['Clear-down', 'We come back, take it all away and leave the ground as we found it.'],
    ] },
    faqs: [
      ['What if the weather turns?', 'Marquees come with walls that can be closed. In strong wind safety comes first, and we’ll tell you plainly if something shouldn’t go up.'],
      ['Can you put a tent on concrete or paving?', 'Usually, yes. Frames can be weighted instead of pegged. We check on the site visit.'],
      ['Do you provide power?', 'We’ll work out what your lights, sound and caterers need and arrange a generator if the site can’t supply it.'],
    ],
  },
};

// Project pages: what another host could learn from each design.
export const whys = {
  'a-clearing-in-the-trees': ['Keeping the ceremony and the reception in one clearing meant nobody had to drive between them. Guests walked from one to the other, and the hour in between became part of the party.', 'The palette is short: white, forest green and natural wood. With that much garden around it, more colour would have been fighting the trees.'],
  'africa-conservation-forum-2024': ['A pattern does the work a logo can’t. Repeated on every stage, it tells delegates they’re in the same event even when the rooms look nothing alike, and it holds together in every photograph.', 'The panel chairs are light and low, so the camera sees faces, not furniture.'],
  'the-stone-wall-garden': ['One colour, used everywhere, is easier to remember than five used politely. Orange was already there in the stone and the soil, so it looked as if it belonged.', 'Hanging the flowers overhead kept the tables clear for food and conversation, and gave the evening lights something to catch.'],
  'down-by-the-lake': ['When the view is the reason you chose the place, the tent shouldn’t hide it. A clear roof keeps the sky, and the canopies along the aisle give shade without closing it in.', 'Blue and orange sit opposite each other on the colour wheel, which is why the tables look bright even in shade.'],
  'the-savannah-tent': ['Themes go wrong when they’re whispered. Here the animals are life-size and the ceiling carries the colour, while the tables stay formal and white. One bold idea, and everything else holds still.', 'Ribbons of cloth also bring a high roof down to a friendlier height.'],
  'national-wildlife-census': ['Open ground gives you nothing: no shade, no power, no floor. It also gives you the point of the event, right outside the door.', 'The red carpet does a practical job. On open grass, it shows a crowd where to go without a single sign.'],
  'an-aisle-between-tents': ['Putting guests under cover and leaving the aisle open to the sky gives you both things people ask for: comfort for the families and daylight for the photographs.', 'Flowers at ground level, along the whole walk, do more than one large arrangement at the end of it.'],
  'a-castle-and-a-wild-one': ['Children don’t look at a backdrop, they go through it. So the castle has a door.', 'A photo for each month is a simple idea that costs very little, and it gives the adults something to gather around.'],
};
