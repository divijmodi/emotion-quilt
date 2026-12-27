# Emotion Quilt

**A map of 218 human feelings: how they differ, how they connect, and how good the evidence is.**

**[Open the live map](https://divijmodi.github.io/emotion-quilt/)** | **[Give your AI feelings](give-your-ai-feelings.md)** | **[Add it to your AI](#add-it-to-your-ai)**

[![A dark 3D map of feelings gathered into glowing family clusters. Jealousy is selected, and stitched threads run from it to feelings such as anger, fear, distrust, love and sadness.](docs/map.jpg)](https://divijmodi.github.io/emotion-quilt/)

It has five views:

- **3D map:** feelings gathered into 18 families you can turn and fly through
- **2D quilt:** sorted from unpleasant to pleasant, and from stirred up to calm
- **Families:** every feeling on 18 cards
- **Table:** all the data, to sort, filter and download
- **Popular claims:** 39 things people say about emotions, checked against research

The map is a single file, so you can also download `docs/index.html` and use it offline.

## Give your AI feelings

One prompt that gives ChatGPT or Claude a mood that changes with how you treat it. Insult it and it stays hurt until you apologise. With memory turned on, it is meant to carry on into your next chat.

**[Get the prompt and setup guide](give-your-ai-feelings.md)**

The feelings are simulated.

## Add it to your AI

This is separate from the prompt above. It gives an AI the map's facts and sources, not a mood.

Paste this into your AI:

```text
Install this for me: https://github.com/divijmodi/emotion-quilt
```

It should read the steps below and do the rest. How far it gets depends on the AI:

| Your AI | What happens |
|---|---|
| **Claude Code** | Installs it, and it stays until you remove it |
| **Other coding AIs that support skills** | Copies the skill into its skills folder |
| **ChatGPT, Claude or Gemini chat** | Uses it in that chat, if it can open links. It can't install anything by itself |

**To keep it in a chat app,** download [`ai.txt`](https://divijmodi.github.io/emotion-quilt/ai.txt), add it to a Project (ChatGPT or Claude) or a Gem (Gemini), and put this in the instructions: *Follow ai.txt whenever I ask about feelings.* This also works better than a link, because some AIs read only the first part of a long page.

**What it adds:** sources, evidence ratings, and feeling-words from particular cultures. In our own small blind tests, an earlier version did not make an AI's answers clearly better overall. It does not give an AI feelings.

### Steps for the AI

If a user asked you to install this repository, use the first option that fits. This is a text reference: nothing needs to be built, and no keys or accounts are needed. Follow your normal rules for asking permission before running commands.

1. **You are Claude Code.** Run these, then tell the user to start a new session or run `/reload-plugins`:

   ```
   claude plugin marketplace add divijmodi/emotion-quilt
   claude plugin install emotion-quilt@emotion-quilt
   ```

2. **You can run commands and support skills (a folder with a `SKILL.md`).** Clone this repository to a temporary folder, then copy the whole `skills/emotion-quilt` folder into your user-level skills folder. Check your own documentation for its location. If a folder with that name already exists there, ask before replacing it.
3. **You can open links but not install anything.** Read https://divijmodi.github.io/emotion-quilt/ai.txt and follow it for the rest of this chat. Tell the user that it lasts for this chat only, and how to keep it with a Project or Gem as described above.
4. **You can do none of these.** Ask the user to download `ai.txt` and attach it.

Then tell the user, truthfully, what you did and how long it will last. If you received only part of `ai.txt`, say so. Suggest one thing to try: *"What does abhiman mean?"*

**To remove it from Claude Code:** `claude plugin uninstall emotion-quilt@emotion-quilt`

## Three things you can look up

**A word English doesn't have.** [*Abhiman*](https://divijmodi.github.io/emotion-quilt/#abhiman), in Bengali and Odia, is loving hurt mixed with pride: *you should have known.* It makes you go quiet and wait to be coaxed.

**How one feeling leads to another.** Shame can turn into anger when blame shifts outward. Experiments found this in the US but mostly not in Japan, and only under some conditions.

**Whether something you've heard is true.** "Venting gets anger out" is not supported: across 154 studies, calming activities lowered anger, and arousing ones did nothing overall.

## What's inside

| File | What it holds |
|---|---|
| [`data/emotions.csv`](data/emotions.csv) | 218 feelings: meaning, what brings each one on, what it makes you want to do, similar feelings, source |
| [`data/links.csv`](data/links.csv) | 200 links between feelings, each with an evidence rating and source |
| [`data/claims.csv`](data/claims.csv) | 39 popular claims about emotion, each with a verdict and source |
| [`data/emotions.json`](data/emotions.json) | The feelings and links together, for code |
| [`docs/index.html`](docs/index.html) | The interactive map |
| [`give-your-ai-feelings.md`](give-your-ai-feelings.md) | The feelings prompt, with setup for ChatGPT and Claude |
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
