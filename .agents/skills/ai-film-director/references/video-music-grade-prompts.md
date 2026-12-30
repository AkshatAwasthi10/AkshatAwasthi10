# Prompt Pack 2 — Video, Music and Colour

---

## A. Image to video

Do not write a new prompt. Take the prompt that made the still and add two blocks.

```
[paste the exact PICTURE prompt that produced this frame]

MOVEMENT: slow push in toward his face across the whole clip, camera on a dolly, no other
movement.

PERFORMANCE: his jaw tightens, his eyes stay fixed on the door, he does not blink, his
shoulders drop very slightly on the last beat.
```

Reusing the original prompt is what keeps the clip matching the still you already approved.
Rewriting it is why shots stop matching each other.

**One movement per clip.** Two movements in one clip is where AI video falls apart.

| Emotion | Movement to ask for |
|---------|---------------------|
| Tension rising | `camera pushes slowly toward his face` |
| Isolation, aftermath | `camera pulls back steadily, revealing the empty yard` |
| Chaos, fight, panic | `handheld, unstable, following the action` |
| Dread, formality | `locked off, absolutely still` |
| Energy in dialogue | `camera tracks laterally past foreground pillars` |
| Emotional peak | `camera orbits slowly around him` |

---

## B. Which model for which shot

Sort every shot into two buckets before generating. This typically halves the bill.

**Cheaper model** — sitting, standing, speaking, small gestures, landscapes, anything where
bodies are not doing much. This is most of the film and the difference is invisible.

**Strongest model** — fighting, running, falling, crowds, anything with real body mechanics.
Cheap models produce rubber limbs, extra hands and sliding feet here.

---

## C. Generate longer than you need

Every clip is weakest at the start and the end and clean in the middle.

Need 3 seconds, generate 6. Cut into the middle from both sides. Most tools charge per
generation, not per usable second, so this costs nothing and removes most visible artefacts.

---

## D. Voice

**What does not work:** taking one good generated voice and cloning it across the other
clips. Every clip's audio has its own accent and cadence, so the clone lands differently
every time.

**What works:**

1. Record every line of that character yourself, in one session, one voice, the performance
   you actually want.
2. Run the whole recording through a voice changer with one voice profile for that character.
3. Lay it over the clips. Discard the model's own audio entirely.

**Flashback trick:** to hear a character over a shot where they are not speaking on camera,
generate one cheap extra shot of them just saying the line, take the audio, and lay it over
the target shot.

**Lip sync will not match sometimes.** Cut away to B-roll for that line: a hand, an object,
another character listening. Never hold on out-of-sync lips.

---

## E. Getting AI music that does not sound like AI

When the track you want is copyrighted, do not describe the mood to a music generator. Give
a model the reference track and ask this:

```
Describe this track's arrangement precisely: instruments, tempo, key, structure, where it
builds, where it drops, what the rhythm section is doing under the melody.

Then write me a generation prompt that would produce a piece with the same emotional shape
and structure, played on [flute and strings] instead, so it is not derivative of this
recording.
```

Same shape, different instrumentation, no copyright. Check the licence of whatever generator
you use before publishing.

**The needle drop:** build tension under the picture for fifteen to twenty seconds, then cut
the music out completely at the key moment. Silence lands harder than any swell. Once per
short film, twice at most.

**Use at least three pieces of music:** one for the opening, a different one for the
emotional centre, one for the ending. A single track end to end is the real reason a film
feels boring.

---

## F. Colour grade, ready to run

The generator script is at `01 SKILLS/film-lut/scripts/make_lut.py`. Python 3, no
dependencies.

```bash
# 1. prove your editor loads .cube files at all. an identity LUT changes nothing.
python3 make_lut.py --identity --out Identity.cube

# 2. start from a preset
python3 make_lut.py --preset cold-jail --title "My Film" --out MyFilm.cube

# 3. or design it yourself
python3 make_lut.py --out MyFilm.cube --title "My Film" \
    --contrast 1.16 --saturation 0.78 --temp -0.06 \
    --lift 0.010 0.012 0.020 \
    --shadow-tint -0.01 0.00 0.04 \
    --highlight-tint 0.02 0.01 -0.01
```

Presets: `teal-orange`, `bleach-bypass`, `warm-period-film`, `cold-jail`, `moonlight`,
`golden-hour`, `desaturated-doc`, `identity`.

**Test it on a real frame before trusting it:**

```bash
ffmpeg -i frame.png -vf "lut3d=MyFilm.cube" -y graded.png
ffmpeg -i frame.png -i graded.png -filter_complex "[0][1]hstack" -y compare.png
```

Judge on a frame with a face in it, never on a colour chart.

**Where to load it:** Premiere, Lumetri Color, Creative, Look, Browse. Resolve, drop it in
the LUT folder, refresh, drag onto a node. Final Cut, Custom LUT effect. CapCut desktop,
Adjust, Import LUT.

Apply it once on an adjustment layer over the whole timeline. Not clip by clip.

---

## G. Asking an AI to design the grade for you

```
Here are three frames from my film and one reference image of the look I want.

Tell me six things about the reference: where the shadows sit, what colour the shadows are,
what colour the highlights are, how saturated it is overall, how hard the contrast is, and
whether the whole image is warm or cool.

Then give me the exact make_lut.py command that would produce it.
```
