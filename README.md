# Emotion Quilt

**A map of 218 human feelings: how they differ, how they connect, and how good the evidence is.**

**[Open the live map](https://divijmodi.github.io/emotion-quilt/)**

[![A dark 3D map of feelings gathered into glowing family clusters. Jealousy is selected, and stitched threads run from it to feelings such as anger, fear, distrust, love and sadness.](docs/map.jpg)](https://divijmodi.github.io/emotion-quilt/)

It has five views:

- **3D map:** feelings gathered into 18 families you can turn and fly through
- **2D quilt:** sorted from unpleasant to pleasant, and from stirred up to calm
- **Families:** every feeling on 18 cards
- **Table:** all the data, to sort, filter and download
- **Popular claims:** 39 things people say about emotions, checked against research

The map is a single file, so you can also download `docs/index.html` and use it offline.

## Three things you can look up

**A word English doesn't have.** [*Abhiman*](https://divijmodi.github.io/emotion-quilt/#abhiman), in Bengali and Odia, is loving hurt mixed with pride: *you should have known.* It makes you go quiet and wait to be coaxed.

**How one feeling leads to another.** Shame can turn into anger when blame shifts outward. Experiments found this in the US but mostly not in Japan, and only under some conditions.

**Whether something you've heard is true.** "Venting gets anger out" is not supported: across 154 studies, calming activities lowered anger, and arousing ones did nothing overall.

## Add it to your AI

**Any AI that can open links.** Paste this into a chat:

```text
Read https://divijmodi.github.io/emotion-quilt/ai.txt and use it whenever I ask about feelings.
```

This usually lasts for that chat only. If your AI can't open the link, or reads only part of it, use the next option.

**ChatGPT, Claude or Gemini, to keep it.** Download [`ai.txt`](https://divijmodi.github.io/emotion-quilt/ai.txt), add it to a Project (ChatGPT or Claude) or a Gem (Gemini), and put this in the instructions: *Follow ai.txt whenever I ask about feelings.*

**Claude Code.** Run these two commands. It stays installed until you remove it.

```
claude plugin marketplace add divijmodi/emotion-quilt
claude plugin install emotion-quilt@emotion-quilt
```

**What it adds:** sources, evidence ratings, and feeling-words from particular cultures. In our own small blind tests, an earlier version did not make an AI's answers clearly better overall. It does not give an AI feelings.

## What's inside

| File | What it holds |
|---|---|
| [`data/emotions.csv`](data/emotions.csv) | 218 feelings: meaning, what brings each one on, what it makes you want to do, similar feelings, source |
| [`data/links.csv`](data/links.csv) | 200 links between feelings, each with an evidence rating and source |
| [`data/claims.csv`](data/claims.csv) | 39 popular claims about emotion, each with a verdict and source |
| [`data/emotions.json`](data/emotions.json) | The feelings and links together, for code |
| [`docs/index.html`](docs/index.html) | The interactive map |
| [`docs/ai.txt`](docs/ai.txt) | Everything in one text file for an AI to read |
| [`skills/emotion-quilt/`](skills/emotion-quilt/SKILL.md) | The same reference as an installable skill |

```js
const { emotions, links } = require('./data/emotions.json');

// Everything tied to grief, leaving out weak evidence
links.filter(l => [l.from, l.to].includes('grief')
  && ['strong', 'moderate'].includes(l.evidence));
```

## How far to trust it

An AI (Claude) did the research, writing and coding, directed by a person. **No psychologist has reviewed it.** Use it to explore and to find sources, and check the source before you rely on an entry.

**Most links rest on modest evidence.**

| Evidence | Links |
|---|---|
| Strong | 1 |
| Moderate | 80 |
| Weak | 86 |
| Theory only | 31 |
| Popular belief, not tested | 2 |

- A link describes a tendency. It does not prove that one feeling causes another.
- Many studies were read only as abstracts. The `evidence_note` column usually says so.
- 142 feelings have no link of their own, because no sourced one was found.

**Sources vary.** Of the 218 feelings, 114 point to a direct source, 65 are second-hand, 28 rest on limited sources, 10 rest mainly on a dictionary, and 1 is weakly sourced. The `source_quality` column shows which.

**The 54 culture-specific words need the most care.** No native speaker has reviewed them, and some rest on a single older account.

**Colour and position are judgements.** In 3D, feelings are grouped by family, and the distance between them does not measure anything. An AI sorted each feeling from its definition as pleasant, mixed or unpleasant, and as calm, medium or stirred up. These are not measurements, and 76 were close calls.

**There is no complete list of emotions.** Researchers disagree about how many exist and what counts as one. Here 99 entries are marked contested and 44 borderline.

This is not medical advice and cannot diagnose anyone. If you are struggling, please contact a doctor or a local support line.

## Help correct it

The most useful correction comes from someone who grew up using one of the words. Go to **Issues**, choose **New issue**, then **Correct this word**. It asks five short questions, and you need a free GitHub account.

Your own knowledge of a word is welcome without a source. We'll label it as a speaker's account.

To change the map, edit the files in `map/`, then run `node map/build.js`. After changing the data, also run `node ai/build.js` and `node ai/check.js`.

## Credit and licence

By [Divij P. Modi](https://github.com/divijmodi). Data and text: [CC BY 4.0](LICENSE-DATA.md). Code: [MIT](LICENSE). The studies and books cited keep their own terms.

To credit it: "Emotion Quilt" by Divij P. Modi, CC BY 4.0.
