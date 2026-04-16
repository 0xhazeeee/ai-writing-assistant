export type TemplateId =
  | "linkedin"
  | "cold-email"
  | "tweet-thread"
  | "product-description"
  | "blog-intro";

export type Field = {
  name: string;
  label: string;
  placeholder: string;
};

export type Template = {
  id: TemplateId;
  label: string;
  fields: Field[];
  buildPrompt: (inputs: Record<string, string>) => string;
};

export const templates: Template[] = [
  {
    id: "linkedin",
    label: "LinkedIn Post",
    fields: [
      { name: "topic", label: "Topic", placeholder: "e.g. lessons from my first startup" },
      { name: "tone", label: "Tone", placeholder: "e.g. professional, conversational" },
    ],
    buildPrompt: (i) =>
      `Write a LinkedIn post about "${i.topic}". Tone: ${i.tone}. Use line breaks, no hashtags, max 200 words.`,
  },
  {
    id: "cold-email",
    label: "Cold Email",
    fields: [
      { name: "product", label: "Product/Service", placeholder: "e.g. AI scheduling tool" },
      { name: "target", label: "Target Audience", placeholder: "e.g. startup founders" },
      { name: "cta", label: "Call to Action", placeholder: "e.g. book a 15-min demo" },
    ],
    buildPrompt: (i) =>
      `Write a cold email selling "${i.product}" to ${i.target}. CTA: ${i.cta}. Keep it under 150 words, friendly but direct.`,
  },
  {
    id: "tweet-thread",
    label: "Tweet Thread",
    fields: [
      { name: "topic", label: "Topic", placeholder: "e.g. how to learn programming fast" },
      { name: "tweets", label: "Number of Tweets", placeholder: "e.g. 5" },
    ],
    buildPrompt: (i) =>
      `Write a Twitter thread with ${i.tweets} tweets about "${i.topic}". Number each tweet. Max 280 chars each.`,
  },
  {
    id: "product-description",
    label: "Product Description",
    fields: [
      { name: "product", label: "Product Name", placeholder: "e.g. ErgoPro Standing Desk" },
      { name: "features", label: "Key Features", placeholder: "e.g. height adjustable, minimalist design" },
      { name: "audience", label: "Target Audience", placeholder: "e.g. remote workers" },
    ],
    buildPrompt: (i) =>
      `Write a product description for "${i.product}". Features: ${i.features}. Audience: ${i.audience}. Max 100 words, punchy and benefit-focused.`,
  },
  {
    id: "blog-intro",
    label: "Blog Intro",
    fields: [
      { name: "title", label: "Blog Title", placeholder: "e.g. Why Most Diets Fail" },
      { name: "audience", label: "Target Audience", placeholder: "e.g. people trying to lose weight" },
    ],
    buildPrompt: (i) =>
      `Write an engaging blog introduction for an article titled "${i.title}" aimed at ${i.audience}. Max 100 words, hook the reader immediately.`,
  },
];