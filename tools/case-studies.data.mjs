// Content for the four case-study pages, taken from the Figma "Case study" decks.
// Markup in strings: *word* = red accent, **word** = bold.
// Phone images live in assets/work/<slug>/: hero.jpg and NN-i.jpg (slide NN, phone i).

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
        eyebrow: 'The challenge',
        title: '*What* I\u2019m trying to *solve*',
        blocks: [
          { p: 'Free users couldn\u2019t experience the value of unlimited learning before being asked to pay.' },
          { list: ['32% hit a learning limit during an active session.', 'Only 15% returned on the same day.', 'Unlimited learning remained an abstract subscription benefit.', 'We were asking users to convert before demonstrating the value.'] },
          { quote: 'How might we let users experience the value of Pro before asking them to upgrade?', label: 'Design question' },
        ],
      },
      {
        eyebrow: 'Product strategy',
        title: 'Users who completed *10+ lessons* in a day were *30% more likely* to start a trial or subscribe',
        blocks: [
          { chain: ['More learning', 'Better understanding of value', 'Higher conversion intent'], label: 'Therefore' },
          { chain: ['Reward progress', 'Unlock unlimited learning', 'Experience Pro value'], label: 'This led to the strategy' },
        ],
      },
      {
        eyebrow: 'Insight & strategy',
        title: 'Introduce the solution: *Platinum Heart*',
        blocks: [
          { p: 'A 24-hour unlimited-learning reward that users could:' },
          { tags: ['Earn through meaningful progress', 'Purchase using Coins'] },
          { quote: 'Instead of treating Platinum Heart as a promotional offer, I designed it as a meaningful reward. The conversion opportunity came after users had experienced the value.', label: 'Strategic decision' },
          { chain: ['Earn', 'Activate', 'Learn without limits', 'Return', 'Experience expires', 'Upgrade'], label: 'Core experience flow' },
        ],
      },
      {
        eyebrow: 'Key design decisions',
        title: '*4 calls* that shaped it',
        wide: true,
        blocks: [
          { cards: [
            { t: 'Reward, not promotion', b: ['Designed Platinum Heart as a meaningful reward.', '**Value first, conversion later.**'] },
            { t: 'Product state, not a screen', b: ['Maintained a consistent active state across Live Activity and Widgets.'] },
            { t: 'Urgency with empathy', b: ['Countdown visibility increases as expiration nears.', '**More time = less urgency. Less time = more urgency.**'] },
            { t: 'System thinking', b: ['Handled overlapping rewards, expiration, offline, and other edge cases.'] },
          ] },
        ],
      },
      {
        eyebrow: 'Validation & iteration',
        title: '*25* participants tested',
        blocks: [
          { stats: [['~18 / 25', 'understood the benefit and its duration without assistance']] },
          { cols: [
            { h: 'What was tested', items: ['Do users understand the benefit?', 'Do they understand it\u2019s temporary?', 'Do they know when the timer starts?', 'Can they understand expiration?', 'Is the active state noticeable but not distracting?'] },
            { h: 'What changed', items: ['Simplified activation copy.', 'Refined the exit reminder to feel like a nudge, not a threat.', 'Improved the completion state.'] },
          ] },
        ],
      },
    ],
    flows: [
      { title: 'Reward *unlocked*', note: 'After completing a lesson, the reward is revealed and Platinum Heart goes live on every lesson.', slide: 7, caps: ['Streak milestone', 'New reward unlocked', 'Platinum Heart unlocked', 'Active on lessons'] },
      { title: 'Exit mid-way', note: 'Reminders on the Learn tab and through a push notification pull users back while time is left.', slide: 8, caps: ['Learn tab \u00b7 hours left', 'Learn tab \u00b7 minutes left', 'Push notification', 'Back in the lesson'] },
      { title: 'Completion *state*', note: 'What users see once the 24 hours are over.', slide: 9, caps: ['At least 1 lesson done', 'No lesson done'] },
      { title: 'Buy Platinum *Heart*', note: 'Platinum Heart can also be bought with Coins.', slide: 10, caps: ['Coins page', 'Power-ups', 'Get Platinum Heart', 'Platinum Heart unlocked'] },
      { title: 'Widget *nudge*', note: 'The active state follows users to the Home Screen.', slide: 11, caps: ['Large widget \u00b7 active', 'Small widget \u00b7 active'] },
      { title: 'Live Activity *nudge*', note: 'A live countdown on the Dynamic Island and Lock Screen.', slide: 12, caps: ['Dynamic Island', 'Dynamic Island \u00b7 expanded', 'Activity timer nudge', 'Once the timer runs out'] },
    ],
    outcome: {
      lead: 'Platinum Heart proved that the fastest path to conversion is demonstrated value, and that a reward designed as a product state rather than a promotion can carry that proof across every surface of the product.',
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
        eyebrow: 'The challenge',
        title: 'Airlearn was designed *only for daylight*',
        blocks: [
          { p: 'Users learning at night experienced a bright interface, while the product couldn\u2019t follow their device appearance settings. At the same time, hard-coded colors made introducing another theme difficult.' },
          { list: ['63% of learning sessions happened between 7 PM and 12 AM.', 'Users were requesting Dark Mode.', '7 of 10 comparable learning apps already supported multiple themes.', '~80% of audited components needed Dark Mode adaptation.'] },
          { quote: 'How might we create a comfortable learning experience across lighting conditions without compromising readability, hierarchy or Airlearn\u2019s identity?', label: 'Design question' },
        ],
      },
      {
        eyebrow: 'The insight',
        title: 'Dark Mode wasn\u2019t a color problem. It was a *system problem*',
        blocks: [
          { p: 'Simply swapping light colors for dark colors would break:' },
          { tags: ['Visual hierarchy', 'Accessibility', 'Brand colors', 'Illustrations', 'Component states', 'Design-system consistency'] },
          { compare: [
            { h: 'From', steps: ['How do we make Airlearn dark?'] },
            { h: 'To', steps: ['How do we build a theme system that can scale?'] },
          ] },
        ],
      },
      {
        eyebrow: 'Key design decisions',
        title: '*4 calls* that shaped it',
        wide: true,
        blocks: [
          { cards: [
            { t: 'Dark = black', b: ['Tested pure black against dark neutrals and selected pure black to help extend battery life on our learners\u2019 devices.'] },
            { t: 'Brand = same hex', b: ['Bright brand colors became too intense on dark surfaces, so I created theme-specific tonal variations.'] },
            { t: 'Theme = just colors', b: ['Illustrations, cards, buttons, inputs, feedback states, paywalls and animations all needed theme-aware behavior.'] },
            { t: 'Dark Mode = toggle', b: ['Users could choose:', '**System default \u00b7 Light \u00b7 Dark**'] },
          ] },
        ],
      },
      {
        eyebrow: 'Validation & iteration',
        title: '*20* participants tested',
        blocks: [
          { p: 'Designing for comfort isn\u2019t enough. It needs validation.' },
          { tags: ['Text contrast', 'Interactive controls', 'Feedback states', 'Disabled states', 'Different screen brightness levels', 'Color-independent status communication'], label: 'What we checked' },
          { stats: [['12 / 20', 'changed appearance without assistance'], ['15 / 20', 'preferred following their system setting']] },
        ],
      },
    ],
    flows: [
      { title: '*Onboarding*', slide: 6, caps: ['Login', 'Course selection', 'Goal selection', 'Add a Buddy pitch'] },
      { title: 'Bottom *navigation*', slide: 7, caps: ['Learn', 'Words', 'League', 'Messages'] },
      { title: 'Top *navigation*', slide: 8, caps: ['Streak', 'Hearts', 'XP', 'Coins'] },
      { title: 'Teaching & lesson *templates*', slide: 9, caps: ['Teaching', 'Audio', 'Object identification', 'Match'] },
      { title: 'Video call with *Air*', slide: 10, caps: ['Call tab', 'Call ringing', 'Video call', 'Summary'] },
      { title: 'Other lesson *types*', slide: 11, caps: ['Quiz', 'Words practice', 'Speaking practice', 'Listening call'] },
      { title: '*Offline* mode', slide: 12, caps: ['No connection', 'Learn tab', 'Words, League, Messages, Plans', 'Profile tab'] },
      { title: '*Maintenance* mode', slide: 14, caps: ['Learn tab \u00b7 notice banner', 'Paused tab'] },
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
      ['52.6%', 'Connected buddy pairs started a conversation'],
      ['35%', 'Messaging pairs became two-way conversations'],
      ['67%', 'Active buddy pairs used a contextual action'],
      ['15', 'Average messages exchanged per active pair'],
    ],
    sections: [
      {
        eyebrow: 'The challenge',
        title: 'Buddy Streak connected learners, but *didn\u2019t help them interact*',
        blocks: [
          { p: 'Users could see their buddy and streak, but there was no communication layer to:' },
          { tags: ['Talk to their buddy', 'See recent learning activity', 'Coordinate progress', 'Ask for help', 'Encourage each other'] },
          { quote: 'Users with active buddies completed 39% more lessons per week and had 13.7 pp higher D7 retention. The relationship already had value. We needed to make it actionable.', label: 'Why it mattered' },
        ],
      },
      {
        eyebrow: 'The insight',
        title: 'Don\u2019t build chat. Build a *learning relationship*',
        blocks: [
          { chain: ['Communicate', 'Support', 'Learn', 'Strengthen the streak'], label: 'The real loop' },
          { compare: [
            { h: 'Buddy Streak', steps: ['Only to see progress'] },
            { h: 'Buddy Messages', steps: ['See', 'Communicate', 'Act', 'Learn'] },
          ] },
          { p: 'The hypothesis was that communication combined with contextual actions would encourage users to complete lessons and maintain their shared streak.' },
        ],
      },
      {
        eyebrow: 'The solution',
        title: 'One place for *communication*, *learning activity* and *shared progress*',
        blocks: [
          { p: 'I introduced Buddy Messages as a dedicated social layer containing:' },
          { tags: ['Messages', 'Learning updates', 'Shared streak', 'Buddy profiles', 'Poke', 'SOS', 'Send gifts', 'Gift requests'] },
          { chain: ['Discover buddy', 'Connect', 'Message', 'Take action', 'Complete lesson', 'Strengthen streak'], label: 'Core journey' },
        ],
      },
      {
        eyebrow: 'Key design decisions',
        title: '*4 calls* that shaped it',
        wide: true,
        blocks: [
          { cards: [
            { t: 'Make buddy activity visible', b: ['Created a dedicated Messages tab instead of hiding activity in notifications.', 'Unified conversations, unread updates, learning progress and streak status in one place.'] },
            { t: 'Make chat a learning feed', b: ['Combined messages, learning updates, streaks, milestones and actions into one experience.', 'So users could see both what their buddy said and what they were doing.'] },
            { t: 'Turn activity into action', b: ['Added contextual actions (Poke, SOS, Gift and Request Gift) to make progress updates actionable.', 'This connected buddy communication directly to supporting each other\u2019s learning goals.'] },
            { t: 'Design for relationship states', b: ['Mapped streak states: **Pending \u2192 Active \u2192 At risk \u2192 Protected \u2192 Broken \u2192 Recoverable**.', 'Applied these states consistently across Messages, Streak details, lessons and notifications.'] },
          ] },
        ],
      },
      {
        eyebrow: 'Validation & iteration',
        title: '*32* participants tested',
        blocks: [
          { tags: ['Finding a buddy', 'Starting a conversation', 'Understanding activity updates', 'Using Poke / SOS', 'Sending and requesting gifts', 'Handling failed actions'], label: 'Validation focused on' },
          { quote: 'The testing helped refine the Messages hierarchy, contextual actions, event cards, unread states and error feedback.', label: 'What it changed' },
        ],
      },
    ],
    flows: [
      { title: 'Buddy Streak *nudge*', slide: 7, caps: ['Buddy Streak nudge', 'Add a Buddy', 'Streak failed', 'Messages tab \u00b7 no buddy'] },
      { title: 'Messages *tab*', slide: 8, caps: ['Messages tab \u00b7 with buddy', 'Chat \u00b7 goal-setting nudge', 'Learning goal', 'Chat \u00b7 30-day goal set'] },
      { title: 'Send a *gift* to your buddy', slide: 9, caps: ['Chat view', 'Choose a gift', 'Gift sent'] },
      { title: 'Request a *gift* from your buddy', slide: 10, caps: ['Chat view', 'Choose what to request', 'Request sent'] },
      { title: '*Poke* your buddy', slide: 11, caps: ['Chat view', 'Milestone update', 'Poke sent'] },
      { title: '*SOS* alert', slide: 12, caps: ['SOS \u00b7 chat alert', 'SOS \u00b7 major alert', 'Receiver \u00b7 Learn tab alert'] },
      { title: 'Update your *profile* image', slide: 13, caps: ['Messages tab', 'Add a profile picture', 'Preview', 'Profile picture updated'] },
      { title: 'Other *chat* views', slide: 14, caps: ['Turn on notifications', 'Major update', 'Minor update', 'Unread messages nudge'] },
      { title: 'Other *buddy* screens', slide: 15, caps: ['Buddy profile', 'Achievements together', 'My profile tab', 'Streak page'] },
      { title: 'Widget *nudge*', slide: 16, caps: ['Large widget', 'Small widget'] },
      { title: 'Live Activity *nudge*', slide: 17, caps: ['Lock Screen countdown'] },
    ],
    outcome: {
      lead: 'These were early three-week rollout results, so I label them early impact rather than claiming long-term retention or revenue causality.',
      metrics: [
        ['52.6%', 'Connected buddy pairs started a conversation'],
        ['35%', 'Messaging pairs became two-way conversations'],
        ['67%', 'Active buddy pairs used a contextual action'],
        ['15', 'Average messages exchanged per active pair'],
      ],
      takeaway: {
        title: 'Key *takeaway*',
        p: 'Buddy Messages also gives Airlearn a reusable foundation for collaborative goals, relationship-based rewards and group accountability.',
        quotes: [
          'Messaging wasn\u2019t the product. The relationship was.',
          'By combining communication, learning activity and contextual actions, Buddy Messages transformed Buddy Streak from a passive progress indicator into an interactive learning relationship.',
        ],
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
        eyebrow: 'The opportunity',
        title: 'Could Airlearn teach more *than languages*?',
        blocks: [
          { p: 'Airlearn already had a successful learning model built around:' },
          { chain: ['Short lessons', 'Practice', 'XP', 'Streak', 'Progress'] },
          { p: 'Chess presented an opportunity to extend that model into a completely different skill. But chess introduced a new interaction challenge:' },
          { quote: 'Language learning is mostly select, listen and type. Chess requires users to understand a board, evaluate positions and make decisions.' },
        ],
      },
      {
        eyebrow: 'The challenge',
        title: 'How might we make *chess* easy to *start*, engaging to *practice* and *rewarding* to continue?',
        blocks: [
          { list: ['Support beginners and experienced players', 'Teach concepts through interaction', 'Avoid overwhelming new learners', 'Connect lessons with real gameplay', 'Fit naturally into Airlearn\u2019s existing ecosystem'], label: 'The experience needed to' },
        ],
      },
      {
        eyebrow: 'The insight',
        title: 'Don\u2019t build a *chess game*. Build a *learning loop*',
        blocks: [
          { p: 'The key insight was that lessons and gameplay shouldn\u2019t be separate experiences.' },
          { chain: ['Learn', 'Practice', 'Play', 'Review', 'Improve'], label: 'I designed the experience around' },
          { quote: 'Users learn a concept through a guided lesson, immediately practice it through a puzzle, then apply it in a complete AI match.' },
        ],
      },
      {
        eyebrow: 'The solution',
        title: '*Two connected* experiences',
        blocks: [
          { cards: [
            { t: 'Learn chess', b: ['Structured lessons, guided board interactions and puzzles.'] },
            { t: 'Play chess', b: ['Complete matches against Airlearn\u2019s AI.'] },
          ], tight: true },
          { p: 'Together, learning gives users the knowledge, while gameplay gives them a reason to apply it.' },
        ],
      },
      {
        eyebrow: 'Key design decisions',
        title: '*4 calls* that shaped it',
        wide: true,
        blocks: [
          { cards: [
            { t: 'Personalize the starting point', b: ['Users selected their chess experience level during onboarding.', '**Beginner \u2192 appropriate starting chapter**', '**Experienced \u2192 skip basic content**', 'Users could also switch between Chess and their language course without losing progress.'] },
            { t: 'Build reusable teaching patterns', b: ['Created reusable chess interaction templates instead of one-off lessons.', 'Standardised patterns: Guided Demo, Piece/Square Selection, Legal Moves, Puzzles, Checkmate and Chess Runner.', 'Enabled the Content team to build new lessons faster and consistently.', '**I designed a system for creating chess lessons, not just individual lessons.**'] },
            { t: 'Teach through interaction', b: ['Instead of explaining everything before showing the board:', '**Highlight \u2192 Explain \u2192 Act \u2192 Make mistake \u2192 Retry**', 'Relevant pieces and squares were highlighted, incorrect moves were explained, and users could retry immediately.'] },
            { t: 'Connect learning with real gameplay', b: ['The AI match became the place where users applied what they learned.', 'It teaches **Legal moves \u2192 Captures \u2192 Check \u2192 Checkmate \u2192 Stalemate \u2192 Promotion \u2192 Win/Loss/Draw**', 'The AI also provided contextual reactions during important moments.'] },
          ] },
        ],
      },
      {
        eyebrow: 'Validation & iteration',
        title: '*32* participants tested',
        blocks: [
          { list: ['Selecting Chess', 'Choosing an experience level', 'Understanding highlighted pieces', 'Recovering from incorrect moves', 'Solving puzzles', 'Playing a complete AI match', 'Understanding game outcomes'], label: 'Prototype testing focused on', compact: true },
          { quote: 'Users weren\u2019t clear about how their selected experience level affected the starting chapter and difficulty.', label: 'Key finding' },
          { quote: 'Ability-based descriptions + indicative rating ranges + clearer difficulty explanation', label: 'Iteration' },
        ],
      },
    ],
    flows: [
      { title: 'Chess *onboarding*', slide: 9, caps: ['Course selection', 'Chess level selection', 'Learn tab', 'Teaching template'] },
      { title: 'Chess lesson: *solve puzzle*', slide: 10, caps: ['Piece movement', 'Piece movement \u00b7 highlight', 'On clicking Hint', 'On clicking a piece'] },
      { title: 'Chess lesson: *piece states*', slide: 11, caps: ['Not a better move', 'Wrong move', 'After 2 wrong moves \u00b7 assist', 'Correct move'] },
      { title: 'Chess lesson: *mini mate*', slide: 12, caps: ['Mini Mate challenge', 'Wrong move', 'Correct move', 'Completed in 2 moves'] },
      { title: 'Chess lesson: *chess runner*', slide: 13, caps: ['Start screen', 'Chess Runner UI', 'Piece capture', 'End of the run'] },
      { title: 'Chess game: *insight* screen', slide: 14, caps: ['Default', '100% accuracy', 'Syllabus completion', 'Time taken'] },
      { title: 'Chess match with *Air*', slide: 15, caps: ['Chess tab', 'Chess match UI', 'Stalemate UI', 'Checkmate UI'] },
      { title: 'Chess match: *insight* page', slide: 16, caps: ['Match won', 'Match lost', 'Match drawn'] },
      { title: 'Widget *nudge*', slide: 17, caps: ['Chess course widget \u00b7 large', 'Chess course widget \u00b7 small'] },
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
        title: 'Chess *wasn\u2019t a chessboard project*. It was a *new learning system*.',
        quotes: ['I extended Airlearn\u2019s familiar bite-sized learning model into a new interactive category by connecting structured lessons, puzzles and AI gameplay into one continuous learning loop.'],
        p: 'The reusable lesson templates and gameplay system also created a foundation for future chess content and difficulty levels.',
      },
    },
  },
];
