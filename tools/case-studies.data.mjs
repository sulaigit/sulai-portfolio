// Content for the four case-study pages, taken from the Figma "Case study" decks.
// Each section mirrors one slide template. Markup in strings: *word* = red, **word** = bold.
// Phone images live in assets/work/<slug>/: hero.jpg and NN-i.jpg (slide NN, phone i).
//
// Section layouts:  (default) stacked, left-aligned  |  split: text left, numbered boxes right
//                   calls: centred title, decision cards  |  center: centred title
// Blocks: p, bullets (red-star list, cols), boxes (numbered boxes), cells (numbered grid, cols),
//         steps (equal boxes joined by arrows), bar (flow in a dark bar), callout (red rule, chip),
//         results (red-rule stat boxes), tested (two titled boxes), compare (from -> to),
//         cards (decision cards; stack = full-width rows), label.

export const studies = [
  {
    slug: 'platinum-heart',
    num: '01',
    title: 'PLATINUM *HEART*',
    plain: 'Platinum Heart',
    sub: 'Creating a 24-hour unlimited-learning reward that let FREE users experience the core value of PRO users.',
    metrics: [
      ['84.4%', 'Platinum Heart utilization'],
      ['+3.6 pp', 'Directional lift in lesson completion'],
      ['+0.8 pp', 'Directional lift in trial-start rate'],
      ['+5 pp', 'Directional lift in trial to paid'],
    ],
    sections: [
      {
        layout: 'split', eyebrow: 'Challenges', title: '*What* I\u2019m trying to *solve*',
        left: [
          { p: 'Free users couldn\u2019t experience the value of unlimited learning before being asked to pay.' },
          { callout: 'How might we let users experience the value of Pro before asking them to upgrade?', chip: 'Design question' },
        ],
        right: [{ boxes: ['*32%* hit a learning limit during an active session.', 'Only *15%* returned on the same day.', 'Unlimited learning remained an abstract subscription benefit.', 'We were asking users to convert before demonstrating the value.'] }],
      },
      {
        eyebrow: 'Product strategy: Platinum Heart', title: 'Users who completed *10+ lessons* in a day were *30% more likely* to start a trial or subscribe', big: true,
        blocks: [
          { steps: ['More learning', 'Better understanding of value', 'Higher conversion intent'], label: 'Therefore' },
          { steps: ['Reward progress', 'Unlock unlimited learning', 'Experience Pro value'], label: 'This led to the strategy' },
        ],
      },
      {
        eyebrow: 'Insight & strategy', title: 'Introduce the solution *Platinum Heart*', narrow: true,
        blocks: [
          { p: 'A 24-hour unlimited-learning reward that users could:' },
          { bullets: ['Earn through meaningful progress', 'Purchase using Coins'], cols: 1 },
          { callout: 'Instead of treating Platinum Heart as a promotional offer, I designed it as a meaningful reward. The conversion opportunity came after users had experienced the value.', chip: 'The strategic decision' },
          { bar: ['Earn', 'Activate', 'Learn without limits', 'Return', 'Experience expires', 'Upgrade'], label: 'Core experience flow', red: true },
        ],
      },
      {
        layout: 'calls', eyebrow: 'Key design decision', title: '*4 calls* that shaped it',
        blocks: [{ cards: [
          { t: 'Reward, not promotion', b: ['Designed Platinum Heart as a meaningful reward. Value first, conversion later.'] },
          { t: 'Product state, not a screen', b: ['Maintained a consistent active state across Live Activity and Widgets.'] },
          { t: 'Urgency with empathy', b: ['Countdown visibility increases as expiration nears.', 'More time = less urgency, less time = more urgency.'] },
          { t: 'System thinking', b: ['Handled overlapping rewards, expiration, offline, and other edge cases.'] },
        ], tags: true }],
      },
      {
        eyebrow: 'Validation & iteration', title: '*25* participants tested',
        blocks: [
          { p: '~ 18 of 25 understood the benefit and its duration without assistance.' },
          { tested: [
            { h: 'What tested', items: ['Do users understand the benefit?', 'Do they understand it\u2019s temporary?', 'Do they know when the timer starts?', 'Can they understand expiration?', 'Is the active state noticeable but not distracting?'] },
            { h: 'What changed', items: ['Simplified activation copy', 'Refined the exit reminder to feel like a nudge, not a threat.', 'Improved completion state'] },
          ] },
        ],
      },
    ],
    flows: [
      { title: 'Reward *unlocked* flow', slide: 7, caps: ['Streak milestone', 'New reward unlocked', 'Platinum Heart unlocked', 'Active on lessons'] },
      { title: 'Exit mid \u2013 *Platinum Heart*', slide: 8, caps: ['Learn tab \u00b7 hours left', 'Learn tab \u00b7 minutes left', 'Push notification', 'Back in the lesson'] },
      { title: 'Completion *state*', slide: 9, caps: ['At least 1 lesson done (after 24 hrs)', 'No lesson done (after 24 hrs)'] },
      { title: 'Buy *Platinum Heart* flow', slide: 10, caps: ['Coins page', 'Power-ups', 'Get Platinum Heart', 'Platinum Heart unlocked'] },
      { title: '*Widget* nudge', slide: 11, caps: ['Platinum Heart active \u00b7 large', 'Platinum Heart active \u00b7 small'] },
      { title: '*Live activity* nudge', slide: 12, caps: ['Dynamic Island', 'Dynamic Island \u00b7 expanded', 'Activity timer \u00b7 nudge', 'Once the timer runs out'] },
    ],
    outcome: {
      lead: 'Platinum Heart proved that the fastest path to conversion is *demonstrated value* and that a reward, designed as a product state rather than a promotion, can carry that proof across every surface of the product.',
      metrics: [
        ['84.4%', 'Platinum Heart utilization'],
        ['+3.6 pp', 'Directional lift in lesson completion'],
        ['+0.8 pp', 'Directional lift in trial-start rate'],
        ['+5 pp', 'Directional lift in trial to paid'],
        ['+11.3%', 'Revenue per eligible user'],
      ],
    },
  },

  {
    slug: 'dark-mode',
    num: '02',
    title: '*DARK* MODE',
    plain: 'Dark Mode',
    sub: 'Building a comfortable, accessible and scalable learning experience for every lighting condition.',
    metrics: [
      ['68%', 'Eligible users experienced Dark Mode'],
      ['93%', 'Continued using it after 7 days'],
      ['+4.6 pp', 'Night-time lesson completion'],
      ['+5.5 pp', 'D1 retention'],
    ],
    sections: [
      {
        layout: 'split', eyebrow: 'Challenges', title: '*Airlearn* was designed only for *daylight*',
        left: [
          { p: 'Users learning at night experienced a bright interface, while the product couldn\u2019t follow their device appearance settings.' },
          { p: 'At the same time, hard-coded colors made introducing another theme difficult.' },
          { callout: 'How might we create a comfortable learning experience across lighting conditions without compromising readability, hierarchy or Airlearn\u2019s identity?', chip: 'Design question' },
        ],
        right: [{ boxes: ['*63%* of learning sessions happened between 7 PM\u201312 AM', 'Users were *requesting* Dark Mode', '*7/10* comparable learning apps already supported multiple themes', '*~80%* of audited components needed Dark Mode adaptation'] }],
      },
      {
        eyebrow: 'Insight & strategy', title: 'Dark Mode wasn\u2019t a *color problem*. It was a system problem', big: true,
        blocks: [
          { p: 'Simply swapping light colors for dark colors would break:' },
          { bullets: ['Visual hierarchy', 'Accessibility', 'Brand colors', 'Illustrations', 'Component states', 'Existing design-system consistency'], cols: 3 },
          { compare: [{ h: 'From', t: '\u201cHow do we make Airlearn dark?\u201d' }, { h: 'To', t: '\u201cHow do we build a theme system that can scale?\u201d' }], label: 'So I reframed the problem', red: true },
        ],
      },
      {
        layout: 'calls', eyebrow: 'Key design decision', title: '*4 calls* that shaped it',
        blocks: [{ cards: [
          { t: 'Dark = black', b: ['Tested pure black against dark neutrals and selected pure black to help extend battery life on our learners\u2019 devices.'] },
          { t: 'Brand = same hex', b: ['Bright brand colors became too intense on dark surfaces, so I created theme-specific tonal variations.'] },
          { t: 'Theme = just colors', b: ['Illustrations, cards, buttons, inputs, feedback states, paywalls and animations all needed theme-aware behavior.'] },
          { t: 'Dark Mode = toggle', b: ['Users could choose: System Default \u00b7 Light \u00b7 Dark'] },
        ] }],
      },
      {
        eyebrow: 'Accessibility & validation', title: '*20* participants tested',
        blocks: [
          { p: 'Designing for comfort isn\u2019t enough. It needs validation.' },
          { cells: ['Text contrast', 'Interactive controls', 'Feedback states', 'Disabled states', 'Different screen brightness levels', 'Color-independent status communication'], cols: 3 },
          { results: [['12/20', 'changed appearance without assistance'], ['15/20', 'preferred following their system setting']], label: 'Results', red: true },
        ],
      },
    ],
    flows: [
      { title: '*Onboarding*', slide: 6, caps: ['Login', 'Course selection', 'Goal selection', 'Add a Buddy pitch'] },
      { title: 'Bottom *navigation*', slide: 7, caps: ['Learn', 'Words', 'League', 'Message'] },
      { title: 'Top *navigation*', slide: 8, caps: ['Streak', 'Hearts', 'XP', 'Coins'] },
      { title: 'Teaching & lesson *template*', slide: 9, caps: ['Teaching', 'Audio', 'Object identification', 'Match'] },
      { title: 'Video call with *Air*', slide: 10, caps: ['Call tab', 'Call ringing', 'Video call screen', 'Summary page'] },
      { title: 'Other lesson *types*', slide: 11, caps: ['Quiz template', 'Words practice', 'Speaking practice', 'Listening call'] },
      { title: '*Offline* mode', slide: 12, caps: ['No connection', 'Learn tab', 'Words, League, Message, Plans', 'Profile tab'] },
      { title: '*Maintenance* mode', slide: 14, caps: ['Words, League, Message, Plans', 'Profile tab'] },
    ],
    outcome: {
      lead: 'Dark Mode drove strong adoption and engagement, improving night-time lesson completion and early retention while making learning more comfortable and accessible.',
      metrics: [
        ['68%', 'Eligible users experiencing Dark Mode'],
        ['93%', '7-day continued usage'],
        ['81.7% \u2192 86.3%', 'Night-time lesson completion'],
        ['32.1% \u2192 37.6%', 'D1 retention'],
      ],
    },
  },

  {
    slug: 'buddy-messages',
    num: '03',
    title: '*BUDDY* MESSAGES',
    plain: 'Buddy Messages',
    sub: 'Designing Buddy Messages for Airlearn and turning Buddy Streak into an interactive learning relationship.',
    metrics: [
      ['52.6%', 'of connected buddy pairs started a conversation'],
      ['35%', 'developed two-way conversations'],
      ['67%', 'used a contextual action'],
    ],
    sections: [
      {
        eyebrow: 'Challenges', title: '*Buddy Streak* connected learners, but didn\u2019t *help* them *interact*',
        blocks: [
          { p: 'Users could see their buddy and streak, but there was no communication layer to:' },
          { bullets: ['Talk to their buddy', 'See recent learning activity', 'Coordinate progress', 'Ask for help', 'Encourage each other'], cols: 3 },
          { callout: 'Users with active buddies completed *39%* more lessons per week and had *13.7 pp* higher *D7* retention.', sub: 'The relationship already had value. We needed to make it actionable.' },
        ],
      },
      {
        eyebrow: 'The insights', title: 'Don\u2019t build *chat*. Build a *learning relationship*', big: true,
        blocks: [
          { steps: ['Communicate', 'Support', 'Learn', 'Strengthen the streak'], label: 'The real loop was' },
          { compare: [{ h: 'Buddy Streak', t: 'Only to see progress' }, { h: 'Buddy Messages', t: 'See \u2192 Communicate \u2192 Act \u2192 Learn' }], label: 'This shifted the product from:', word: 'To' },
          { p: 'The hypothesis was that communication combined with contextual actions would encourage users to complete lessons and maintain their shared streak.' },
        ],
      },
      {
        eyebrow: 'Solution', title: 'One place for *communication* + *learning* activity + shared *progress*', big: true,
        blocks: [
          { p: 'I introduced Buddy Messages as a dedicated social layer containing:' },
          { bullets: ['Messages', 'Learning updates', 'Shared streak', 'Buddy profiles', 'Poke', 'SOS', 'Send gifts', 'Gift requests'], cols: 4 },
          { bar: ['Discover buddy', 'Connect', 'Message', 'Take action', 'Complete lesson', 'Strengthen streak'], label: 'Core journey' },
        ],
      },
      {
        layout: 'calls', eyebrow: 'Key design decision', title: '*4 calls* that shaped it',
        blocks: [{ cards: [
          { t: 'Make buddy activity visible', b: ['Created a dedicated Messages tab instead of hiding activity in notifications.', 'Unified conversations, unread updates, learning progress, and streak status in one place.'] },
          { t: 'Make chat a learning feed', b: ['I combined messages, learning updates, streaks, milestones, and actions into one experience.', 'So users could see both what their buddy said and what they were doing.'] },
          { t: 'Turn activity into action', b: ['Added contextual actions Poke, SOS, Gift, and Request Gift to make progress updates actionable.', 'This connected buddy communication directly to supporting each other\u2019s learning goals.'] },
          { t: 'Design for relationship states', b: ['Mapped streak states from *Pending \u2192 Active \u2192 At Risk \u2192 Protected \u2192 Broken \u2192 Recoverable*.', 'Applied these states consistently across Messages, Streak Details, lessons, and notifications.'] },
        ], dash: true }],
      },
      {
        eyebrow: 'Accessibility & validation', title: '*32* participants tested',
        blocks: [
          { p: 'Validation focused on:' },
          { cells: ['Finding a buddy', 'Starting a conversation', 'Understanding activity updates', 'Using Poke / SOS', 'Send and Request gifts', 'Handling failed actions'], cols: 3 },
          { callout: 'The testing helped refine the Messages hierarchy, contextual actions, event cards, unread states and error feedback.', plain: true },
        ],
      },
    ],
    flows: [
      { title: 'Buddy Streak *nudge*', slide: 7, caps: ['BS nudge \u2013 Buddy streak', 'BS nudge \u2013 Add a Buddy', 'BS nudge \u2013 Streak failed', 'Message tab \u2013 No buddy'] },
      { title: 'Message *tab* flow', slide: 8, caps: ['Message tab \u2013 with buddy', 'Chat view \u2013 goal-setting nudge', 'BS \u2013 Learning goal', 'Chat view \u2013 after choosing 30 days'] },
      { title: 'Send a *gift* to your buddy', slide: 9, caps: ['Chat view', 'Send a gift', 'Gift sent'] },
      { title: 'Request a *gift* to your buddy', slide: 10, caps: ['Chat view', 'Request a gift', 'Request sent'] },
      { title: '*Poke* your buddy', slide: 11, caps: ['Chat view', 'Milestone update', 'Poke sent'] },
      { title: '*SOS* alert', slide: 12, caps: ['SOS \u2013 chat view alert', 'SOS major alert', 'Receiver Learn tab \u2013 BS alert'] },
      { title: 'Update your *profile* image', slide: 13, caps: ['Message tab', 'Add a profile picture', 'Preview', 'Buddy message'] },
      { title: '*Other* chat view screen', slide: 14, caps: ['Nudge to turn on notification', 'Major update', 'Minor update', 'Unread message \u2013 nudge'] },
      { title: 'Other *buddy* screens', slide: 15, caps: ['Buddy profile', 'Buddy profile \u2013 achievements', 'My Profile tab', 'Streak page'] },
      { title: '*Widget* nudge', slide: 16, caps: ['Buddy Streak \u2013 widget', 'Buddy Streak \u2013 small widget'] },
      { title: '*Live activity* nudge', slide: 17, caps: ['Lock Screen live activity'] },
    ],
    outcome: {
      lead: 'These were early three-week rollout results, so I\u2019d explicitly label them early impact, rather than claiming long-term retention or revenue causality.',
      metrics: [
        ['52.6%', 'Connected buddy pairs started a conversation'],
        ['35%', 'Messaging pairs became two-way conversations'],
        ['67%', 'Active buddy pairs used a contextual action'],
        ['15', 'Average messages exchanged per active pair'],
      ],
      takeaway: {
        eyebrow: 'Business outcomes', title: 'Key *takeaway*',
        p: 'Buddy message also gives Airlearn a reusable foundation for collaborative goals, relationship-based rewards and group accountability.',
        quotes: [['End with this', 'Messaging wasn\u2019t the product. The relationship was.'], ['Then', 'By combining communication, learning activity and contextual actions, Buddy Messages transformed Buddy Streak from a passive progress indicator into an interactive learning relationship.']],
      },
    },
  },

  {
    slug: 'chess-learning',
    num: '04',
    title: '*CHESS* LEARNING',
    plain: 'Chess Learning',
    sub: 'Extending a language-learning product with guided chess lessons and AI gameplay.',
    metrics: [
      ['53%', 'Chess activation'],
      ['91%', 'Chess lesson completion'],
      ['+6 pp', 'Lesson completion vs. language lessons'],
      ['+2.4 pp', 'D7 retention vs. language-only learners'],
    ],
    sections: [
      {
        eyebrow: 'The opportunity', title: 'Could Airlearn *teach* more *than languages*?', big: true,
        blocks: [
          { p: 'Airlearn already had a successful learning model built around:' },
          { bar: ['Short lessons', 'Practice', 'XP', 'Streak', 'Progress'], outline: true },
          { p: 'Chess presented an opportunity to extend that model into a completely different skill. But chess introduced a new interaction challenge:' },
          { callout: 'Language learning is mostly select, listen and type.\nChess requires users to understand a board, evaluate positions and make decisions.', plain: true },
        ],
      },
      {
        eyebrow: 'The challenge', title: 'How might we make *chess* easy to *start*, *engaging* to *practice* and *rewarding* to continue?', big: true,
        blocks: [
          { cells: ['Support beginners and experienced players', 'Teach concepts through interaction', 'Avoid overwhelming new learners', 'Connect lessons with real gameplay', 'Fit naturally into Airlearn\u2019s existing ecosystem'], cols: 3, label: 'The experience needed to:', boxed: true },
        ],
      },
      {
        eyebrow: 'The insight', title: 'Don\u2019t build a *chess game*. Build a *learning loop*', big: true,
        blocks: [
          { p: 'The key insight was that lessons and gameplay shouldn\u2019t be separate experiences.' },
          { steps: ['Learn', 'Practice', 'Play', 'Review', 'Improve'], label: 'I designed the experience around:' },
          { callout: 'Users learn a concept through a guided lesson, immediately practice it through a puzzle, then apply it in a complete AI match.', plain: true },
        ],
      },
      {
        eyebrow: 'The solution', title: '*Two connected* experiences', big: true,
        blocks: [
          { p: 'The key insight was that lessons and gameplay shouldn\u2019t be separate experiences.' },
          { cards: [
            { t: 'Learn chess', b: ['Structured lessons, guided board interactions and puzzles.'] },
            { t: 'Play chess', b: ['Complete matches against Airlearn\u2019s AI.'] },
          ], stack: true, red: true },
          { p: 'Together, learning gives users the knowledge, while gameplay gives them a reason to apply it.' },
        ],
      },
      {
        layout: 'calls', eyebrow: 'Key design decision', title: '*4 calls* that shaped it',
        blocks: [{ cards: [
          { t: 'Personalize the starting point', b: ['Users selected their Chess experience level during onboarding.', '**Beginner \u2192 appropriate starting chapter**', '**Experienced \u2192 skip basic content**', 'Users could also switch between Chess and their language course without losing progress.'] },
          { t: 'Build reusable teaching patterns', b: ['Created reusable Chess interaction templates instead of one-off lessons.', 'Standardised patterns: Guided Demo, Piece/Square Selection, Legal Moves, Puzzles, Checkmate & Chess Runner.', 'Enabled the Content team to build new lessons faster and consistently.'], end: 'I designed a system for creating Chess lessons, not just individual lessons.' },
          { t: 'Teach through interaction', b: ['Instead of explaining everything before showing the board:', '**Highlight \u2192 Explain \u2192 Act \u2192 Make mistake \u2192 Retry**', 'Relevant pieces and squares were highlighted, incorrect moves were explained, and users could retry immediately.'] },
          { t: 'Connect learning with real gameplay', b: ['The AI match became the place where users applied what they learned.', 'It teaches **Legal moves \u2192 Captures \u2192 Check \u2192 Checkmate \u2192 Stalemate \u2192 Promotion \u2192 Win/Loss/Draw**', 'The AI also provided contextual reactions during important moments.'] },
        ], stack: true }],
      },
      {
        eyebrow: 'Validation & iteration', title: '*32* participants tested',
        blocks: [
          { cells: ['Selecting Chess', 'Choosing experience level', 'Understanding highlighted pieces', 'Recovering from incorrect moves', 'Solving puzzles', 'Playing a complete AI match', 'Understanding game outcomes'], cols: 4, label: 'Prototype testing focused on:', red: true },
          { callout: 'Users weren\u2019t clear about how their selected experience level affected the starting chapter and difficulty.', label: 'Key finding', plain: true },
          { callout: 'Ability-based descriptions + indicative rating ranges + clearer difficulty explanation', label: 'Iteration', plain: true },
        ],
      },
    ],
    flows: [
      { title: 'Chess *onboarding*', slide: 9, caps: ['Course selection', 'Chess level selection', 'Learn tab', 'Teaching template'] },
      { title: 'Chess lesson \u2013 *solve puzzle*', slide: 10, caps: ['Piece movement', 'Piece movement \u2013 highlight', 'On clicking Hint', 'On clicking a piece'] },
      { title: 'Chess lesson \u2013 *piece states*', slide: 11, caps: ['Not a better move', 'Wrong move', 'After 2 wrong moves \u2013 assist', 'Correct move'] },
      { title: 'Chess lesson \u2013 *mini mate*', slide: 12, caps: ['Lesson \u2013 Mini Mate challenge', 'Wrong move', 'Correct move', 'Completed in 2 moves'] },
      { title: 'Chess lesson \u2013 *chess runner*', slide: 13, caps: ['Chess Runner \u2013 start screen', 'Chess Runner UI', 'Piece capture', 'End of Chess Runner'] },
      { title: 'Chess game \u2013 *insight* screen', slide: 14, caps: ['Default screen', '100% accuracy', 'Syllabus completion', 'Time taken'] },
      { title: 'Chess match with *Air*', slide: 15, caps: ['Chess tab', 'Chess match UI', 'Stalemate UI', 'Checkmate UI'] },
      { title: 'Chess match \u2013 *insight* page', slide: 16, caps: ['Match won', 'Match lost', 'Match drawn'] },
      { title: '*Widget* nudge', slide: 17, caps: ['Chess course widget', 'Chess course widget \u2013 small'] },
    ],
    outcome: {
      lead: 'Early results were measured during the first two weeks after rollout.',
      metrics: [
        ['53%', 'Chess activation'],
        ['91%', 'Chess lesson completion'],
        ['+6 pp', 'Lesson completion vs. language lessons'],
        ['+2.4 pp', 'D7 retention vs. language-only learners'],
      ],
      takeaway: {
        eyebrow: 'Final takeaway', title: 'Chess *wasn\u2019t a chessboard* project. It was a *new learning system*.',
        quotes: [[null, 'I extended Airlearn\u2019s familiar bite-sized learning model into a new interactive category by connecting structured lessons, puzzles and AI gameplay into one continuous learning loop.']],
        after: 'The reusable lesson templates and gameplay system also created a foundation for future Chess content and difficulty levels.',
      },
    },
  },
];
