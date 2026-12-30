# Cameras, Lenses, Angles, Depth and Movement

Reference library for `cinematic-frames`. Load when choosing an angle, a lens or a movement,
or when a frame needs diagnosing.

## Contents
1. Camera angles
2. Lenses and aperture
3. Depth in frame
4. Camera movement
5. Camera bodies
6. Translating all of this into an AI prompt

---

## 1. Camera angles

The angle is the first emotional decision. Choose it before the lens.

**Eye level** — at the subject's eye line, neutral perspective.
Dialogue, relatable moments, documentary honesty. The default, never the only choice. The
audience feels equal to the character.

**Low angle** — 15 to 30 degrees below eye line, looking up.
Hero entrances, villains asserting dominance, buildings for scale, any moment a character
wins or threatens. The audience feels smaller than the subject.

**High angle** — above eye line, looking down.
Defeat, vulnerability, a character trapped or judged, surveillance. Use right after a loss,
or when someone is being watched or overpowered.

**Dutch tilt** — 10 to 25 degrees of horizon tilt, one per scene maximum.
Unease, paranoia, psychological instability, dream sequences, the moment something goes
wrong. Overuse reads amateur. Deploy once, at peak tension.

**Over the shoulder** — a foreground shoulder gives a free depth layer.
Conversations and confrontations. It glues two characters into one space. Use whenever the
relationship matters more than the words.

**POV** — the camera becomes the character's eyes.
Horror, reveals, first-person tension, discovery. The audience experiences rather than
observes.

**God's eye / top-down** — 90 degrees directly overhead.
Aftermath, crime scenes, fate and pattern, choreography, transitions. The audience becomes
fate looking down.

**Extreme close-up** — eyes, hands or an object fill the frame.
Decision moments, tension peaks, rituals, the second before violence. Use when one detail
carries the whole emotion.

**Wide low with a foreground element** — tiny human, massive negative space.
Loneliness, awe, insignificance against a world or a system. Openings, endings, turning
points.

---

## 2. Lenses and aperture

The lens matters more than the body. Focal length is emotional distance.

**24mm and wider** — epic scale, slight distortion, immersive movement.
Get physically close with a wide lens for intimacy with context. Establishing shots,
one-take energy, hero walks, handheld immersion.

**35mm** — closest to the human-eye cinematic feel.
Dialogue, walking shots, corridors, most narrative coverage. When unsure, choose 35mm. It
disappears and lets the story lead.

**50mm** — clean, honest, classic.
Portraits, medium shots, symmetrical compositions. Zero optical opinion.

**85mm** — compression and creamy bokeh, flattering on faces.
Emotional close-ups, tears, confessions. Whenever the face is the entire scene.

**100mm and longer** — heavy compression, voyeuristic isolation.
Spying, surveillance, sports, standoffs, isolating a subject from a busy background. Use
when distance itself is part of the story.

**The rule:** wide lens close equals energy. Long lens far equals isolation.

**Aperture**
- f/1.4 to f/2.8 — shallow depth, subject separation. Close-ups, night, cutting through
  background clutter.
- f/8 and smaller — deep focus, everything sharp. Composition-driven frames where
  foreground, midground and background all carry meaning.
- For character reference sheets specifically, use the deepest aperture available. Shallow
  depth softens the detail the sheet exists to lock.

---

## 3. Depth in frame

Flat frames are the number one amateur giveaway. Build every frame in layers.

1. **Foreground** — door frame, plant, shoulder, smoke, even out of focus
2. **Midground** — the subject
3. **Background** — separated by light, haze or bokeh

**Depth multipliers**
- **Shoot through things** — glass, curtains, doorways, gaps. Use on any static frame that
  feels flat, and for voyeuristic or trapped moods.
- **Leading lines** — roads, rails, corridors pulling the eye to the subject. Establishing
  shots and hero walks.
- **Atmospheric haze** — fog or smoke between the layers. Backlit scenes especially; it
  separates planes instantly and makes light visible.
- **Backlight or rim light** — peels the subject off the background. Every close-up you want
  to feel expensive.

---

## 4. Camera movement

Movement is emotion in motion. With no reason to move, lock it off.

**Slow push-in** — rising tension, a realisation landing, a monologue climax. Pair with a
sound design swell.

**Pull-back** — isolation, aftermath, ironic reveals of context, the subject small inside
chaos. Strong as a final shot.

**Handheld** — chaos, fights, panic, documentary realism. Use when control would feel
dishonest.

**Locked-off static** — dread, formality, deadpan comedy timing. Use when stillness makes
the audience lean in.

**Tracking past foreground** — instant parallax depth on any camera. Walk-and-talks, and
energy inside dialogue.

---

## 5. Camera bodies

Honest truth: lighting, lens, haze and composition beat the camera body every time. Name a
body in a prompt for the character of its image, not for status.

**Sony FX3 / FX30** — full frame, S-Cinetone, low-light king. The creator-to-pro standard.
Run-and-gun, night work, solo shoots.

**Lumix S5IIX** — best-value full frame, open gate, internal ProRes. Anamorphic experiments
and multi-aspect delivery on a budget.

**Blackmagic Pocket 6K Pro / Pyxis 6K** — BRAW, the most film-like colour for the money.
Controlled narrative shoots that will be graded seriously.

**Canon R5C / C70** — Cinema EOS colour, broadcast ready. Hybrid work and client deliverables
with minimal grading.

**ARRI Alexa 35 / RED Komodo-X** — rental territory. Funded shoots, commercials, anything
with a colourist attached.

**IMAX 65mm / 70mm film** — monumental scale, spherical glass so no oval bokeh and no
horizontal flares, enormous detail, fine large-format grain. Prestige historical drama and
scale statements.

**iPhone Pro with ProRes Log** — genuinely usable with lighting and haze. B-cam, crash cam,
tests, guerrilla shoots.

An FX3 with a 35mm f/1.4, backlit, with atmosphere in the air, beats a flat-lit Alexa. Every
time.

---

## 6. Translating this into an AI prompt

An image model has no settings panel. Every optical decision has to arrive as words.

| Decision | What to write in the prompt |
|----------|------------------------------|
| Low angle | `camera at knee height, tilted up toward his face` |
| 85mm close-up | `85mm portrait lens, compressed background, tight head and shoulders` |
| f/1.4 | `shallow depth of field, background dissolved to soft bokeh` |
| f/11 | `deep focus, foreground and background both sharp` |
| Backlight | `hard backlight behind the subject, rim of light along the shoulder and jaw` |
| Haze | `visible haze in the air, light beams cutting through dust` |
| 65mm film | `shot on 65mm film, fine large-format grain, high dynamic range` |
| Handheld | `slight handheld instability, imperfect framing` |
| Locked-off | `locked-off tripod frame, absolutely still` |

Write the camera position as a physical sentence before the optical vocabulary. `Camera low
and to the left of the door, looking up the corridor` does more work than any lens name.
