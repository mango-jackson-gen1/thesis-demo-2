export const categories = {
  "self-care": {
    baselineEffort: 1,
    description: "Restorative, low-stakes activities for recovery and regulation.",
  },
  admin: {
    baselineEffort: 2,
    description: "Structured tasks with clear endpoints and low ambiguity.",
  },
  errands: {
    baselineEffort: 2.5,
    description: "Physical world tasks that involve movement or logistics.",
  },
  "work/school": {
    baselineEffort: 3,
    description:
      "Cognitively demanding, structured tasks relating to work or study.",
  },
  creative: {
    baselineEffort: 4,
    description: "Open-ended, generative, and imaginative tasks.",
  },
};

export const moods = [
  {
    id: "Drained",
    range: [0, 20],
    label: "Drained",
    bodyCopy: [
      "Because you said your mood is Drained, we're showing you the easiest tasks first.",
      "Take a 5-minute breathing break.",
      "Do one tiny, easy win from your list.",
      "Drink some water and stretch your shoulders.",
    ],
    theme: {
      backgroundColor: "#F9DCDC",
      thumbColor: "#F06262",
      headerText: "Drained",
    },
    sortingRules: {
      primarySort: "effort_asc",
      secondarySort: "duration_asc",
      categoryPriority: [
        "self-care",
        "admin",
        "errands",
        "work/school",
        "creative",
      ],
    },
  },
  {
    id: "Stressed",
    range: [21, 40],
    label: "Stressed",
    bodyCopy: [
      "Because you said your mood is Stressed, we’re prioritizing clear, structured tasks.",
      "Pick one simple task with a clear end.",
      "Reduce open loops and give your brain a break.",
    ],
    theme: {
      backgroundColor: "#FCE8D5",
      thumbColor: "#F4A261",
      headerText: "Stressed",
    },
    sortingRules: {
      primarySort: "category_priority_then_effort_asc",
      secondarySort: "duration_asc",
      categoryPriority: [
        "admin",
        "errands",
        "self-care",
        "work/school",
        "creative",
      ],
    },
  },
  {
    id: "Centered",
    range: [41, 60],
    label: "Centered",
    bodyCopy: [
      "Because you said your mood is Centered, we’re highlighting focused, balanced work.",
      "Plan your next steps and make steady progress.",
      "Choose one meaningful task to move forward.",
    ],
    theme: {
      backgroundColor: "#E7ECF6",
      thumbColor: "#5C6BC0",
      headerText: "Centered",
    },
    sortingRules: {
      primarySort: "category_priority",
      secondarySort: "duration_asc",
      categoryPriority: [
        "work/school",
        "admin",
        "self-care",
        "creative",
        "errands",
      ],
    },
  },
  {
    id: "Happy",
    range: [61, 80],
    label: "Happy",
    bodyCopy: [
      "Because you said your mood is Happy, we're highlighting high-impact tasks.",
      "Tackle something big while you have the energy.",
      "Connect with a colleague or friend.",
      "Brainstorm some new ideas.",
    ],
    theme: {
      backgroundColor: "#E4F3E4",
      thumbColor: "#76C47C",
      headerText: "Happy",
    },
    sortingRules: {
      primarySort: "effort_desc",
      secondarySort: "duration_desc",
      categoryPriority: [
        "creative",
        "work/school",
        "admin",
        "errands",
        "self-care",
      ],
    },
  },
  {
    id: "Ecstatic",
    range: [81, 100],
    label: "Ecstatic",
    bodyCopy: [
      "Because you said your mood is Ecstatic, we’re surfacing bold, high-energy tasks.",
      "Channel your momentum into something exciting.",
      "Move your body, prototype wildly, or start a big creative leap.",
    ],
    theme: {
      backgroundColor: "#E7E4FF",
      thumbColor: "#8C7AE6",
      headerText: "Ecstatic",
    },
    sortingRules: {
      primarySort: "category_priority",
      secondarySort: "effort_desc",
      categoryPriority: [
        "errands",
        "creative",
        "work/school",
        "admin",
        "self-care",
      ],
    },
  },
];

export const moodTasks = {
  Drained: [
    {
      id: "d1",
      title: "Meditate",
      category: "self-care",
      duration: 10,
    },
    {
      id: "d2",
      title: "Make tea & unwind",
      category: "self-care",
      duration: 10,
    },
    {
      id: "d3",
      title: "Short walk outside",
      category: "self-care",
      duration: 20,
    },
    {
      id: "d4",
      title: "Prep vitamins",
      category: "self-care",
      duration: 5,
    },
    {
      id: "d5",
      title: "Clean room gently",
      category: "self-care",
      duration: 20,
    },
    {
      id: "d6",
      title: "Update calendar",
      category: "admin",
      duration: 10,
    },
    {
      id: "d7",
      title: "Pick up mail",
      category: "errands",
      duration: 5,
    },
    {
      id: "d8",
      title: "Plan weekly meals",
      category: "admin",
      duration: 20,
    },
  ],

  Stressed: [
    {
      id: "s1",
      title: "Pay bills",
      category: "admin",
      duration: 20,
    },
    {
      id: "s2",
      title: "Email professor",
      category: "admin",
      duration: 15,
    },
    {
      id: "s3",
      title: "Organize desktop files",
      category: "admin",
      duration: 20,
    },
    {
      id: "s4",
      title: "Submit assignment",
      category: "admin",
      duration: 10,
    },
    {
      id: "s5",
      title: "Laundry",
      category: "errands",
      duration: 40,
    },
    {
      id: "s6",
      title: "Drop off packages",
      category: "errands",
      duration: 15,
    },
    {
      id: "s7",
      title: "Plan weekly meals",
      category: "admin",
      duration: 20,
    },
    {
      id: "s8",
      title: "Meditate",
      category: "self-care",
      duration: 10,
    },
  ],

  Centered: [
    {
      id: "c1",
      title: "Write project report",
      category: "work/school",
      duration: 90,
    },
    {
      id: "c2",
      title: "Prepare slides",
      category: "work/school",
      duration: 45,
    },
    {
      id: "c3",
      title: "Read assigned paper",
      category: "work/school",
      duration: 30,
    },
    {
      id: "c4",
      title: "Review class feedback",
      category: "work/school",
      duration: 20,
    },
    {
      id: "c5",
      title: "Plan weekly meals",
      category: "admin",
      duration: 20,
    },
    {
      id: "c6",
      title: "Email professor",
      category: "admin",
      duration: 15,
    },
    {
      id: "c7",
      title: "Meditate",
      category: "self-care",
      duration: 10,
    },
    {
      id: "c8",
      title: "Organize the week in calendar",
      category: "admin",
      duration: 15,
    },
  ],

  Happy: [
    {
      id: "h1",
      title: "Write project report",
      category: "work/school",
      duration: 90,
    },
    {
      id: "h2",
      title: "Sketch logo ideas",
      category: "creative",
      duration: 45,
    },
    {
      id: "h3",
      title: "Explore color palettes",
      category: "creative",
      duration: 25,
    },
    {
      id: "h4",
      title: "Brainstorm thesis concepts",
      category: "creative",
      duration: 30,
    },
    {
      id: "h5",
      title: "Prototype small p5.js interaction",
      category: "creative",
      duration: 45,
    },
    {
      id: "h6",
      title: "Go for a run",
      category: "self-care",
      duration: 30,
    },
    {
      id: "h7",
      title: "Connect with a friend",
      category: "self-care",
      duration: 15,
    },
    {
      id: "h8",
      title: "Draft homepage wireframes",
      category: "creative",
      duration: 40,
    },
  ],

  Ecstatic: [
    {
      id: "e1",
      title: "Go for a run",
      category: "self-care",
      duration: 30,
    },
    {
      id: "e2",
      title: "Sketch character designs",
      category: "creative",
      duration: 50,
    },
    {
      id: "e3",
      title: "Record sound samples",
      category: "creative",
      duration: 20,
    },
    {
      id: "e4",
      title: "Conduct small user test",
      category: "work/school",
      duration: 40,
    },
    {
      id: "e5",
      title: "Buy art supplies",
      category: "errands",
      duration: 20,
    },
    {
      id: "e6",
      title: "Prototype a wild idea quickly",
      category: "creative",
      duration: 45,
    },
    {
      id: "e7",
      title: "Deep-clean your space",
      category: "self-care",
      duration: 30,
    },
    {
      id: "e8",
      title: "Try a new creative tool",
      category: "creative",
      duration: 30,
    },
  ],
};
