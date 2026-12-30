---
name: "film-lut"
description: "Designs a colour grade for a film and writes it out as a working .cube LUT file that loads in Premiere Pro, DaVinci Resolve, Final Cut Pro, CapCut and ffmpeg. Use this skill whenever the user says the colour of their footage or AI images looks washed out, grey, low contrast, cheap or plasticky, asks for a colour grade, a LUT, a filter or a film look, says their shots do not match each other, mentions teal and orange or a specific film's colour, or asks how to make AI images feel like they came from one camera. Use it after the frames exist and before the edit is locked."
---

# Film LUT

A LUT is a lookup table: for every possible input colour it stores an output colour. Applied
across every shot, it makes footage from different sources look like one film. It is the
cheapest step in the pipeline and the one that most visibly separates a film from a folder
of images.

## Grade last, and grade the whole film

Do not grade individual images while generating them. Get every frame looking correct and
consistent first, then apply one LUT to all of them. A per-image grade guarantees the film
will not match itself.

## Step 1 — read the look, do not guess it

Ask the user for a reference: a film, a trailer, three stills they love, or the film's own
best frame. Then describe what is actually there, in these six measurements:

1. **Where do the shadows sit?** Crushed to black, or lifted and milky?
2. **What colour are the shadows?** Almost always tinted, usually blue, green or brown.
3. **What colour are the highlights?** Usually the opposite of the shadows.
4. **How saturated overall?** Period and war films usually sit well below normal.
5. **What is the contrast?** Flat and documentary, or hard with deep blacks?
6. **Is the whole image warm or cool?**

Write those six answers down before touching a number. That list is the grade.

## Step 2 — translate the look into parameters

| What you saw | Parameter | Direction |
|---|---|---|
| Milky lifted shadows | `--lift` | up, e.g. `0.02 0.02 0.03` |
| Crushed blacks | `--lift` | at or near `0` and raise `--contrast` |
| Blue shadows | `--shadow-tint` | `-0.01 0.00 0.05` |
| Warm highlights | `--highlight-tint` | `0.05 0.02 -0.03` |
| Muted, period | `--saturation` | `0.65` to `0.85` |
| Punchy, modern | `--saturation` | `1.05` to `1.15` |
| Hard contrast | `--contrast` | `1.15` to `1.30` |
| Warm overall | `--temp` | positive, `0.05` |
| Cool overall | `--temp` | negative, `-0.06` |

Presets available as starting points: `teal-orange`, `bleach-bypass`, `warm-period-film`,
`cold-jail`, `moonlight`, `golden-hour`, `desaturated-doc`, `identity`.

## Step 3 — generate the file

```bash
python3 scripts/make_lut.py --identity --out Identity.cube
python3 scripts/make_lut.py --preset cold-jail --title "My Film" --out MyFilm.cube
python3 scripts/make_lut.py --out MyFilm.cube --title "My Film" \
    --contrast 1.16 --saturation 0.78 --temp -0.06 \
    --lift 0.010 0.012 0.020 \
    --shadow-tint -0.01 0.00 0.04 \
    --highlight-tint 0.02 0.01 -0.01
```

No dependencies, Python 3 only. Every preset is a starting point, not an answer: generate,
look at it on a real frame, change one number, generate again.

## Step 4 — prove it before trusting it

Two checks, in order.

**Does it load at all?** Generate `--identity` and apply it. An identity LUT changes nothing.
If the image shifts, the file is being misread and the look you design on top will be wrong.

**Does it do what you designed?** Apply it to a real frame and compare side by side:

```bash
ffmpeg -i frame.png -vf "lut3d=MyFilm.cube" -y graded.png
ffmpeg -i frame.png -i graded.png -filter_complex "[0][1]hstack" -y compare.png
```

Judge on a real frame from the film, never on a colour chart. A grade that looks strong on a
test pattern often destroys skin tones.

## Step 5 — install it

- **Premiere Pro** — Lumetri Color, Creative tab, Look dropdown, Browse. Or Basic Correction,
  Input LUT, for a technical conversion.
- **DaVinci Resolve** — copy the `.cube` into the LUT folder, right-click the LUT browser and
  Refresh, then drag it onto a node.
- **Final Cut Pro** — add the Custom LUT effect to the clip or an adjustment layer, then
  Custom LUT, Choose.
- **CapCut** — Adjust, then Import LUT on desktop. Mobile CapCut cannot import `.cube`.
- **ffmpeg** — `-vf "lut3d=MyFilm.cube"`.

Apply it on an adjustment layer above the whole timeline, not clip by clip. That is the point.

## What matters in the file

Written correctly by the script, worth knowing so you can spot a broken third-party LUT:

- **Red varies fastest, blue slowest.** The index is `r + N*g + N*N*b`. This is the single
  most commonly inverted detail, and inverting it swaps red and blue in the output.
- **Exactly N cubed data lines.** Size 33 means 35,937 lines. A truncated file is silently
  wrong rather than rejected.
- **Size 33 is the standard.** 17 is for on-set monitoring and is explicitly not recommended
  for grading. 65 is for log and HDR work and produces roughly 8MB files.
- **LF line endings.** Carriage returns are not valid in the format and some readers refuse
  the file.
- **Values inside 0.0 to 1.0** for anything headed to an editor. The format permits values
  outside that range, but Resolve clips out-of-range data in a 3D LUT and it will not survive
  the round trip.

## Gotchas

- A LUT cannot rescue a badly exposed or badly composed frame. It amplifies what is there.
  If the frames are flat because they were lit flat, fix the frames.
- Grade strength: build the look you want, then pull it back to about 70 percent opacity.
  Almost every first grade is too strong.
- Skin is the failure point. Check every grade on a face before locking it.
- A LUT built for log footage applied to normal images will look extreme and wrong. Anything
  generated by an AI image model is already display-referred, so build the look for that, not
  for log.
