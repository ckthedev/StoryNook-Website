
import { Story } from './types';

export const CATEGORIES = [
  { name: 'Kids', icon: '🎨', color: 'bg-blue-100 dark:bg-blue-900/30' },
  { name: 'Horror', icon: '👻', color: 'bg-purple-100 dark:bg-purple-900/30' },
  { name: 'Thriller', icon: '🕵️', color: 'bg-red-100 dark:bg-red-900/30' },
  { name: 'Moral', icon: '🌱', color: 'bg-green-100 dark:bg-green-900/30' },
  { name: 'Adventure', icon: '🛶', color: 'bg-orange-100 dark:bg-orange-900/30' },
  { name: 'Short', icon: '✨', color: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { name: 'Long', icon: '📖', color: 'bg-pink-100 dark:bg-pink-900/30' },
];

export const INITIAL_STORIES: Story[] = [
  {
    id: '1',
    slug: 'the-lonely-cloud-who-wanted-to-smile',
    title: 'The Lonely Cloud Who Wanted to Smile',
    excerpt: 'A heartwarming tale about a little cloud named Cirrus who discovers the joy of friendship.',
    content: `
      ## The Gray Day
      Once upon a time, high in the cerulean sky, lived a little cloud named Cirrus. Unlike the big, puffy clouds that gathered for storms or the wispy white ones that raced the sun, Cirrus was gray.

      People on the ground often looked up and sighed when they saw him. "Oh, no," they would say, "it's going to rain." This made Cirrus very sad. He didn't want to be the cause of sighs; he wanted to see smiles.

      ## A Chance Encounter
      One afternoon, while drifting over a dusty meadow, Cirrus noticed a small, wilting flower named Daisy. Her petals were dry, and her head was bowed low toward the cracked earth.

      "Are you okay?" Cirrus whispered with a soft rumble.

      Daisy looked up weakly. "I'm so thirsty," she croaked. "The sun is so bright, and I haven't had a drink in days."

      ## The Gift of Rain
      Cirrus realized that his grayness was actually a gift. He hovered directly over Daisy and squeezed himself as hard as he could. Soft, cool droplets began to fall. 

      Daisy perked up instantly, her yellow center glowing as she drank the life-giving water. She looked up at Cirrus and gave him the biggest, brightest smile he had ever seen.

      ## Conclusion
      From that day on, Cirrus knew his purpose. He wasn't a "gloomy" cloud; he was a helper. And every time he saw a garden bloom or a child splash in a puddle he helped create, he felt a warmth in his gray heart that no sun could ever match.
    `,
    category: 'Kids',
    tags: ['Friendship', 'Helping Others', 'Nature'],
    coverImage: 'https://picsum.photos/seed/cloud/800/400',
    readingTime: 4,
    publishDate: '2024-05-15',
    author: 'Elara Moon',
    authorBio: 'Elara is a children\'s author who believes every element of nature has a story to tell.',
    isDraft: false,
    metaTitle: 'The Lonely Cloud Who Wanted to Smile | Kids Bedtime Story',
    metaDescription: 'Read the heartwarming story of Cirrus, a lonely cloud who finds his purpose in helping others. Perfect for kids and bedtime reading.'
  },
  {
    id: '2',
    slug: 'whispers-in-the-willow-woods',
    title: 'Whispers in the Willow Woods',
    excerpt: 'An eerie mystery about an ancient forest where the trees seem to remember everything.',
    content: `
      ## The Boundary
      The townspeople of Oakhaven never crossed the silver stream. Beyond it lay the Willow Woods, a place of perpetual twilight and strange, rhythmic rustling.

      Silas, however, was not like the others. He was a collector of secrets.

      ## Into the Gloom
      Armed only with a lantern and a notebook, Silas stepped over the stream. The air changed immediately—thick, cold, and smelling of damp moss and old parchment. The willows here weren't just trees; their branches trailed like long fingers, brushing against his shoulders as he walked.

      ## The First Whisper
      "Stay..." 

      Silas froze. The voice was barely a sigh, a vibration in the ground. He turned, but saw only the shifting shadows. 

      "Stay... and listen..."

      He realized the trees were speaking. Not with words, but with the memories of those who had walked here before. He saw flashes of faces—ancient kings, lost travelers, and lovers who had carved their names into the bark.

      ## The Cost of Curiosity
      The more Silas listened, the heavier his feet became. He realized the trees didn't just remember; they held onto the spirits. Every whisper was a plea to be heard, and every listener was a potential new memory for the wood.

      ## The Escape
      With a burst of adrenaline, Silas ran. He didn't look back until his boots hit the familiar stones of the silver stream. He realized then that some secrets aren't meant to be collected; they are meant to be left in the dark.
    `,
    category: 'Horror',
    tags: ['Mystery', 'Supernatural', 'Forest'],
    coverImage: 'https://picsum.photos/seed/woods/800/400',
    readingTime: 6,
    publishDate: '2024-05-10',
    author: 'Bram Stoker Jr.',
    authorBio: 'A writer of dark tales who finds beauty in the shadows.',
    isDraft: false,
    metaTitle: 'Whispers in the Willow Woods | Short Horror Story',
    metaDescription: 'Discover the dark secrets of the Willow Woods in this chilling horror short story. Read it if you dare.'
  }
];
