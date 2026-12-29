# COUNCIL · Voice Chamber & Decision Lab

[Open the app](https://athu-cyx.github.io/project-council.html) · [Read the case study](https://athu-cyx.github.io/council.html)

COUNCIL helps someone making a decision hear the strongest objections to their own proposal and test how much their priorities influence the result.

## Try it in a minute

1. Choose **Startup strategy**. Play the recorded debate or mute it for captions.
2. Pin an argument in the transcript. Filter by speaker or search for “pilot”.
3. Open **Decision lab**. The example starts with a 7.50 to 5.90 lead for a pilot. Set Learning and Low cost to zero to see Coverage reverse the result.
4. Add a criterion or change the scores. Export a brief with the arguments, assumptions and decision. Use **Challenge this result** to prepare a follow-up for review.

## Code map

| Component | Responsibility |
| --- | --- |
| [Application](project-council.html) | Voice controls, question editor, dialogs and scorecard |
| [Debate engine](council-engine.js) | Three speaker roles, recording playback, speech recognition, AI calls, cancellation and replay |
| [Decision lab](council-lab.js) | Search, pins, weighted scoring, sensitivity check, local archive and text/JSON export |
| [Motion](council-motion.js) | Interactive chamber, pointer lighting, voice activity and scroll progress |
| [Chamber CSS](council-chamber.css) and [lab CSS](council-lab.css) | Responsive layouts and reduced-motion support |
| [Artwork](council-chamber.webp) and council-0.mp3 through council-32.mp3 | Local illustration and speech recordings |
| [Smoke test](council-test.py) | Demo, export, storage and mocked AI checks |

## Run locally

Clone this portfolio repository. From its root run `python -m http.server 8080`, then open `http://localhost:8080/project-council.html`. No build step or server secrets are required. To run the browser tests, install Python Playwright and Chromium, keep the server running and execute `python council-test.py`.

## Runtime boundaries

The recorded path works without a login or API key. Live mode uses a visitor-supplied OpenRouter key in tab memory. Free mode filters for distinct free model IDs and caps requested provider prices at zero. Free capacity varies. Custom models can incur charges. A quick round sends three calls. A full debate has three openings, three challenges and one verdict. Each follow-up sends three calls with up to sixteen recent turns. Parallel requests settle individually so successful responses survive a partial provider failure. Stopping cancels pending browser requests and playback.

Speech recognition and voices depend on browser support and permissions. Hands-free mode can send additional turns automatically after consent. Browser speech services may process audio remotely. Only save a brief on a trusted device. Local storage is shared by pages on this origin and persists across reloads. The saved brief includes transcript text, never a separate key field.

Scores are the weighted sum divided by total weight, with higher ratings preferred. All-zero weights leave the comparison undecided. The sensitivity check removes one criterion at a time and looks for a reversal. Inputs are illustrative human ratings. Model agreement does not establish factual accuracy.
