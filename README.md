# Meme Machine

Type a topic, get 3 memes on original, code-drawn templates, edit them, download the PNG.

Built with Vite + React 18 (JavaScript), CSS Modules, and HTML Canvas. No UI library: components mirror the Figma file **Meme Machine — Design System** 1:1 (same names, same `variant` / `size` / `state` props).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it's organised

```
src/
├─ styles/tokens.css        Figma Variables → CSS variables (light + dark)
├─ components/
│  ├─ atoms/                Button, IconButton, Icon, TextInput, TextArea, Select, Chip,
│  │                        Label, Badge, Spinner, Skeleton, Divider, FaceAvatar
│  ├─ molecules/            TopicSearchBar, ChipGroup, FormField, CaptionField, MoodPicker,
│  │                        ThumbnailCard, ActionBar, StatusMessage, Toast
│  ├─ compositions/         Hero, MemeCanvas, EditorPanel, ResultsStrip, LoadingDeck, ErrorBanner
│  └─ scenes/               LandingScene, ResultsScene
├─ memes/
│  ├─ templates/            classic, nopeyep, brain, buttons, expect, chart (+ index.js registry)
│  ├─ draw/                 fitText (auto-fit Anton captions), face (5 moods), shapes
│  └─ generator.js          topic-aware joke patterns
├─ hooks/                   useMemeGenerator, useHistory, useDownload, useFontsReady
└─ lib/                     api.js (generateMemes interface), slug.js
```

## Captions and adding AI later

v1 has no AI. `src/memes/generator.js` fills topic-aware joke patterns (several per template, shuffled so each Generate gives 3 different memes).

`src/lib/api.js` exposes `generateMemes(topic)`. To use an AI provider, set `VITE_MEME_API_URL` in a `.env` file to an endpoint that accepts `POST { topic }` and returns `{ memes: [{ templateId, captions, mood }] }`. If that call fails or the browser is offline, the app shows an error banner and falls back to the local generator, so the user never hits a dead end.

## Adding a template

Create `src/memes/templates/<id>.js` exporting `{ id, name, hasFace, defaultMood, slots, draw(ctx, { captions, mood, W, H }) }`, register it in `templates/index.js`, and add patterns for it in `generator.js`.
