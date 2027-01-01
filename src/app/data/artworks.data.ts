export type ArtworkAvailability = 'available' | 'in-progress';

export const AVAILABILITY_LABELS: Record<ArtworkAvailability, string> = {
  available: 'Available',
  'in-progress': 'Coming soon',
};

export interface Artwork {
  slug: string;
  title: string;
  year: string;
  meta: string;
  availability: ArtworkAvailability;
  price: string;
  image: string;
  aspectRatio: number;
  alt: string;
  description: string[];
}

export const ARTWORKS: Artwork[] = [
  {
    slug: 'hold-on',
    title: 'Hold On',
    year: '2026',
    meta: 'Oil on linen · 100 × 80 cm',
    availability: 'available',
    price: '$1,000',
    image: '/images/hold-on.webp',
    aspectRatio: 0.800885,
    alt: 'Hold On, 2026, oil painting by Olga Ovchinnikova',
    description: [
      'Everything around her has already been destroyed: the city is burning, buildings lie in ruins, and the tripods are advancing. It seems like exactly the right moment to do something. But the heroine is not ready yet. She needs five minutes, hold on please.',

      'The heroine retains the ability to remain steady at a moment when the external world is rapidly losing its familiar shape. She is not trying to stop the catastrophe, but she also does not allow it to completely take over her state of mind. By continuing her familiar self-care ritual, she maintains control over what is still available to her. This contrast between an everyday gesture and the scale of destruction creates a space between denial, composure, and adaptation.',

      'Everyone has their own mechanism of survival. When familiar reality disappears, even the most insignificant ritual can become a form of support.',

      'The thin pink cord connecting the heroine to her familiar environment becomes the last thread of a fragile connection to something known. It can be read both as a denial of what is happening and as an attempt to accept the new reality enough to be able to continue living within it. Hold On brings together humour, anxiety, and visual appeal, turning an absurd scene into a reflection on resilience, adaptation, and the ability to keep moving even when it seems that everything is already lost. Sometimes the world collapses faster than we can prepare ourselves for it. But morning still comes. And sometimes the only thing left is to hold on.',
    ],
  },

  {
    slug: 'they-like-you',
    title: 'They Like You',
    year: '2026',
    meta: 'Oil on linen · 100 × 100 cm',
    availability: 'in-progress',
    price: '$1,000',
    image: '/images/they-like-you.webp',
    aspectRatio: 1,
    alt: 'They Like You, 2026, oil painting by Olga Ovchinnikova',
    description: [
      'They’re looking at you. All of them at once. You wanted to be liked, to be accepted — but it turns out that dealing with people’s reactions, or the lack of them, isn’t easy at all.',

      'Barbie is literally at the centre of attention. She doesn’t run away or try to make them stop looking. As everything around her gets hotter, she simply stays in that space. What else is there to do?',

      'They Like You is about the strange feeling of wanting others to like you while knowing they don’t accept you. What happens when you finally get the attention you wanted — do you turn away from it because you’re not ready for it?',
    ],
  },

  {
    slug: 'calm-down',
    title: 'Calm Down',
    year: '2026',
    meta: 'Oil on linen · 78.5 × 98.125 cm',
    availability: 'available',
    price: '$1,000',
    image: '/images/calm-down.webp',
    aspectRatio: 0.752212,
    alt: 'Calm Down, 2026, oil painting by Olga Ovchinnikova',
    description: [
      'At first, you think it won’t happen. And then you find yourself looking for somewhere to put your foot so you don’t fall.',

      'There’s no solid ground anymore. All that’s left is a melting piece of ice, with piranhas underneath.',

      'Barbie can’t fix the situation or bring the shore back. Maybe a helicopter will come. Or a boat will arrive. For now, all she can do is keep her balance on whatever is still holding her up.',

      'But what if some of those dangers are drawn by your own mind, and your only task is to stay standing until you make it to shore?',

      'This work is about the moment when the support you relied on disappears and you have to find another. What keeps you standing when there’s nothing solid beneath your feet anymore?',
    ],
  },
   {
    slug: 'overthinking',
    title: 'Overthinking',
    year: '2026',
    meta: 'Oil on linen · 78.5 × 98.125 cm',
    availability: 'available',
    price: '$1,000',
    image: '/images/overthinking.webp',
    aspectRatio: 0.769912,
    alt: 'Overthinking, 2026, oil painting by Olga Ovchinnikova',
    description: [
      "There is no real threat yet. But the mind is already preparing for one.",
      
      "The cats in the bushes aren’t doing anything. You know they’re there. They don’t attack or come any closer — they just watch. But when someone is watching your every move, you quickly start thinking about what will happen if you make a wrong step. It feels like that’s exactly what they’re waiting for.",
      
      "And then you’re no longer simply walking down the road. You start thinking about how you walk. Where to put your foot, how you look from the outside, whether you’ve done something wrong.",
    
      "\"Overthinking\" is about a state in which nothing bad has happened yet, but you’ve already lived through several versions of how everything could go wrong. You try to spot the danger in advance, prepare for it, and avoid making a mistake.",
     
      "At some point, it starts working the other way around. The more carefully you look for signs that something is wrong, the more of them you find. One lynx becomes five. One look turns into the feeling that you’re being watched. The possibility of making a mistake turns into the feeling that one mistake could have terrible consequences.",
    
      "You might even forget where you were going in the first place. Instead of getting on with your life, you start looking around. Maybe you should take on all these cats, chase them away, hiss back at them? Or run away and hide? They affect you even though they aren’t actually doing anything.",
     
      "But you keep walking. Carefully, trying not to stumble and not to forget where you were going.",
    
      "Maybe you really should be more careful. Maybe some of these cats really are dangerous, and you should just stay home and never go outside.",
    
      "Or maybe they will always be somewhere nearby, and you’ll have to get used to their silent presence."
    ],
  },
    {
    slug: 'he_wont_bite',
    title: "He Won't Bite",
    year: '2026',
    meta: 'Oil on linen · 100 × 100 cm',
    availability: 'available',
    price: '$1,000',
    image: '/images/he_wont_bite.webp',
    aspectRatio: 1,
    alt: "He Won't Bite, 2026, oil painting by Olga Ovchinnikova",
    description: [
      'This is a story about a brief truce between enemies who turn out to have struggles in common.',

      "Sometimes exhaustion takes you to a strange place somewhere beyond fear. You grow so tired of fighting, hiding, avoiding trouble, anticipating danger, and constantly preparing for the worst that, at some point, even the most terrifying things stop frightening you. Not because you've become stronger or braver. You simply have no energy left to be afraid.",

      'The thoughts that once haunted you begin to pass you by, as though they can no longer reach you. Something inside you stops reacting to it all.',

      'You demand nothing. The desire to rest becomes stronger than the instinct to fight.',

      "There is freedom in this kind of indifference. Ignoring reality becomes the only way to keep existing within it, and you step outside the role you've been playing.",
    ],
  },
];

export function getArtwork(slug: string): Artwork | undefined {
  return ARTWORKS.find(artwork => artwork.slug === slug);
}
