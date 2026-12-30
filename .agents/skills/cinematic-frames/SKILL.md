---
name: "cinematic-frames"
description: "Writes cinematic image prompts for AI film frames using the PICTURE formula, real camera and lens language, and explicit camera position and eyeline control. Use this skill whenever the user says their AI images look depthless, lifeless, generic, amateur or like stock photos, asks how to make AI images look cinematic or filmic, wants a shot list or storyboard frames, asks which lens angle or camera to use for a shot, mentions composition depth blocking or lighting for AI images, or is generating any still that will become a film shot. Use it for every scene image, not just the hero frames."
---

# Cinematic Frames

The gap between an AI image and a film frame is not the model. It is that a film frame was
made by someone who decided where the camera stands and why.

## The order of decisions

**Emotion decides the angle. The angle decides the lens. The lens decides the movement. The
camera body decides almost nothing.**

Start every shot by naming the emotion in one word, then look it up:

| Emotion | Angle | Lens | Movement |
|---------|-------|------|----------|
| Power | Low | 24-35mm | Slow push |
| Fear | Dutch or high | 85mm+ | Handheld |
| Intimacy | Eye-level close-up | 50-85mm, f/1.8 | Static or slow |
| Scale | Wide low with foreground | 16-24mm | Crane or drone |
| Tension | Extreme close-up | 100mm | Locked or creep |
| Isolation | Wide, subject small | Long lens, far | Pull-back |

Full angle, lens, movement and camera reference: `references/cameras-and-lenses.md`.
Twenty ready-made shot templates: `references/shot-templates.md`.

## The PICTURE formula

Every frame prompt is built from seven blocks, in this order.

**P — Photographic style.** The medium and its properties. `Shot on 65mm film, photochemical,
fine grain, high dynamic range.`

**I — Imagery and scene.** Who is there, what they are doing, where. Plain physical facts.

**C — Camera and composition.** Where the camera physically stands, what it points at, the
angle, the lens, the aperture, and what occupies foreground, midground and background.

**T — Timing and lighting.** Time of day, light source, direction, quality, contrast.

**U — Use of film and effects.** Grain, halation, haze, atmosphere, lens character.

**R — Render style.** The finish. `Photorealistic, available-light realism, pore-level skin
detail, no illustration.`

**E — Extra details.** Wardrobe, props, texture, the one specific detail that sells the
period or the place.

Say the seven letters out loud when teaching it. Show the assembled prompt on screen rather
than reading it.

## The three rules that decide whether it works

### 1. State the camera position in prose, inside the prompt

Selecting a lens in a tool's settings panel does not tell the model where the camera stands.
Say it in words:

`Camera low and behind the crowd at shoulder height, looking toward the gate.`

Without this, the model defaults to a neutral eye-level frontal view of everything, which is
the exact look of an amateur AI image.

### 2. State eyelines positively

A crowd will stare down the lens like a group photograph unless you say where they look.
Write who looks where as a positive fact:

`The crowd faces the gate, away from camera. Only the two constables face the crowd.`

### 3. Do not steer with negatives

Image and video models in this family handle prohibitions badly, and several invert them
outright: `he is not crying` produces crying. Every constraint has a positive form. Use it.

- Instead of `not smiling` → `jaw set, mouth closed, flat expression`
- Instead of `no modern clothes` → `coarse hand-woven cotton, hand-stitched seams`
- Instead of `not looking at camera` → `looking off-frame left, toward the door`

Keep negatives only for material facts a positive phrasing cannot carry, such as `no text or
lettering in frame`, and keep that list short.

## Depth is the amateur giveaway

A flat frame is the single most reliable sign of an AI image. Build every frame in three
layers and say all three in the prompt:

1. **Foreground** — a door frame, a shoulder, a plant, smoke, even out of focus
2. **Midground** — the subject
3. **Background** — separated by light, haze or bokeh

Depth multipliers, any of which can rescue a flat frame:

- **Shoot through something**: glass, curtains, a doorway, a gap
- **Leading lines**: roads, rails, corridors pulling the eye to the subject
- **Atmospheric haze**: fog or smoke between the layers makes light visible
- **Backlight or rim light**: peels the subject off the background, makes any close-up read
  as expensive

## Steal the look properly

To match a film's cinematography, take its trailer, convert it to frames, and study the
actual frames rather than your memory of them. Read off: where the camera sits, how much
negative space, where the light comes from, how saturated the shadows are.

Then describe what you found **in prose**. Put the real reference photo of your character in
the reference slot, not the film still. A film still in a reference slot gets copied whole,
composition and all.

## Assembling the final prompt

```
STYLE:    photorealistic photochemical film, available-light realism, physical cine-lens
          perspective, pore-level skin realism, depth-layered composition
CAMERA:   where the camera physically stands and what it looks toward
FRAMING:  what occupies foreground, midground, deep background
EYELINES: who faces where, stated positively
LIGHT:    source, direction, quality, contrast
SCENE:    the action, wardrobe, props, period detail
```

Keep the whole thing under about 2,000 characters. Many tools silently refuse to generate
past a character limit and show only a small toast, which looks identical to a failed
generation.

## Working the image

The first generation is a draft. Expect three to six passes per hero frame.

- Fix one thing per pass and name it. Changing three things at once loses what worked.
- When only the face is wrong, re-attach the character sheet rather than regenerating the
  whole frame.
- Repeated edits to the same image produce squarish artefact blocks on skin. When you see
  them, run one character-sheet replacement pass to clean them.
- Generate two variations to judge a shot, not four. Two is enough to know if the prompt is
  right, and half the cost.

## Aspect ratio

Decide the ratio once, before generating anything, and hold it. Mixed ratios in one film are
visible and look like a mistake.

If some frames come out at the wrong ratio and regenerating is not worth it, add matching
black bars so the error becomes a deliberate format choice. This works, and it works better
when every affected shot gets the same treatment.

## Acceptance check per frame

- [ ] Camera position is stated in the prompt text, not just in settings
- [ ] Three depth layers are present and visible
- [ ] Every person's eyeline is deliberate; nobody stares into the lens by accident
- [ ] Light has one clear direction and source
- [ ] The character matches the sheet
- [ ] Aspect ratio matches every other frame
- [ ] No text, captions or lettering anywhere in the frame
