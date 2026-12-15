export interface MusicTrack {
  label: string
  title: string
  emoji: string
  color: string
  darkColor: string
  url: string | null
}

export interface MusicCollection {
  title: string
  subtitle: string
  footer: string
  tracks: MusicTrack[]
}

export const littleConnections: MusicCollection = {
  title: 'Little Connections',
  subtitle: 'From one world to another, through music.',
  footer: 'Happy listening.',
  tracks: [
    {
      label: 'TRACK 01',
      title: 'For the difficult days',
      emoji: '🌤️',
      color: '#e5e9d8',
      darkColor: '#405346',
      url: null,
    },
    {
      label: 'TRACK 02',
      title: 'For the happy days',
      emoji: '🌻',
      color: '#f1e4c9',
      darkColor: '#5d4d36',
      url: null,
    },
    {
      label: 'TRACK 03',
      title: 'From my world to yours',
      emoji: '🧭',
      color: '#e2e8e4',
      darkColor: '#405650',
      url: 'https://www.youtube.com/watch?v=97JMs8hE-a8',
    },
  ],
}
