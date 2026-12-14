export type Author = { name: string; avatar: string; role: string };
export type Post = {
  slug: string;
  title: string;
  date: string;
  image: string;
  author: Author;
  sections: { heading: string; body: string }[];
};

const priya: Author = { name: "Priya Shah", avatar: "/images/avatar-1.png", role: "Editor" };
const omar: Author = { name: "Omar Reyes", avatar: "/images/avatar-2.png", role: "Editor" };
const lena: Author = { name: "Lena Fischer", avatar: "/images/avatar-3.png", role: "Editor" };

export const posts: Post[] = [
  {
    slug: "how-to-read-a-supplement-label",
    title: "How to read a supplement label in two minutes",
    date: "October 2026",
    image: "/images/blog-01.png",
    author: priya,
    sections: [
      { heading: "Start with the serving size", body: "Every number on the panel depends on the serving size. A jar that looks generous may need three scoops a day, so check how many days it really lasts." },
      { heading: "Look at the active ingredients", body: "The active ingredients are listed with an amount per serving. A blend that hides individual amounts makes it harder to compare products." },
      { heading: "Check the other ingredients", body: "Fillers, flavourings and sweeteners sit further down. They are not always a problem, but you should know they are there." },
    ],
  },
  {
    slug: "build-a-morning-routine-you-keep",
    title: "Build a morning routine you will still follow in March",
    date: "October 2026",
    image: "/images/blog-02.png",
    author: omar,
    sections: [
      { heading: "Attach it to something you already do", body: "New habits stick better when they follow an old one. Keep your jar next to the kettle and take your scoop while the water boils." },
      { heading: "Make it small on purpose", body: "Pick a version of the routine you can finish on your worst morning. You can always do more on a good day." },
      { heading: "Track days, not results", body: "A simple tick on a calendar gives you a record of what you did, and that is the part you control." },
    ],
  },
  {
    slug: "what-whole-plant-means",
    title: "What whole-plant actually means on a label",
    date: "October 2026",
    image: "/images/blog-03.png",
    author: lena,
    sections: [
      { heading: "Whole plant and extract are different", body: "A whole-plant powder is the dried plant, ground down. An extract concentrates selected compounds. Each has its uses." },
      { heading: "Why the source matters", body: "Where a plant grows and when it is harvested changes what ends up in the jar. Good brands will tell you where theirs come from." },
      { heading: "Questions to ask a brand", body: "Ask where the ingredients are grown, who tests each batch, and whether you can see the results." },
    ],
  },
  {
    slug: "five-foods-for-your-kitchen",
    title: "Five everyday foods to keep in your kitchen",
    date: "October 2026",
    image: "/images/blog-04.png",
    author: priya,
    sections: [
      { heading: "Start with what you already cook", body: "Beans, leafy greens, oats, nuts and citrus are affordable, keep well and work in many meals." },
      { heading: "Buy for the week ahead", body: "Plan two dinners around what spoils first. Frozen greens and tinned beans cover the rest of the week." },
      { heading: "Where supplements fit", body: "A supplement can fill a gap in your diet. It works alongside regular meals and does not replace them." },
    ],
  },
  {
    slug: "rest-days-count",
    title: "Why rest days belong in your training plan",
    date: "October 2026",
    image: "/images/blog-05.png",
    author: omar,
    sections: [
      { heading: "Training needs recovery", body: "Your body adapts between sessions, so the days off are part of the plan." },
      { heading: "What a rest day can look like", body: "A walk, some stretching and an early night all count. Rest does not have to mean staying on the sofa." },
      { heading: "Listen for the signs", body: "If you feel flat for several days in a row, take an extra day and speak to a professional if it continues." },
    ],
  },
  {
    slug: "questions-for-your-pharmacist",
    title: "Questions to ask your pharmacist before starting a supplement",
    date: "October 2026",
    image: "/images/blog-06.png",
    author: lena,
    sections: [
      { heading: "Bring the full list", body: "Show your pharmacist everything you take, including vitamins and herbal teas, so they can check for interactions." },
      { heading: "Ask about timing", body: "Some products work best with food and others should be taken apart from certain medicines." },
      { heading: "Know when to stop", body: "Ask what to watch for, and what to do if you notice something unusual." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
