---
name: "character-sheet"
description: "Builds a reference character sheet that locks one face across every shot of an AI film, using measured facial geometry instead of adjectives. Use this skill whenever the user says their AI character looks different in every image, asks about character consistency, wants a character sheet, model sheet, turnaround or reference sheet, is generating a real or historical person with AI, complains that AI made their character look too modern or too old or too handsome, or is about to start generating images of any recurring character. Use it before any scene image is generated."
---

# Character Sheet

One image that shows the character from every angle, generated once and attached as a
reference to every later image. This is the only reliable fix for the face changing between
shots, and it has to happen before any scene is generated.

## Why adjectives fail

`handsome young man, strong jaw, 2025 look` describes a category, not a person. The model
picks a different member of that category every time. The fix is to stop describing the
impression and start describing the **geometry**, which is a much smaller target.

## Step 1 — extract the geometry

Give the model a real photograph of the character and ask it to read the face as
measurements. Work through this list and write one short clause for each:

- forehead: height, width, flat or curved
- eyebrows: thickness, straight or arched, high-set or low-set
- eyes: deep-set or prominent, lid heaviness, spacing
- face shape: where it is widest, where it narrows
- jawline: defined or absent
- nose: bridge straightness, tip shape and width
- ears: size, whether they protrude
- mouth and moustache or beard: exact width relative to the mouth, thickness, shape
- hairline and hair: texture, length, how it sits

Then pick the **one non-negotiable feature**, the single detail that makes the face
recognisable, and state it twice: once in the geometry list and once at the end of the
prompt. For most faces this is the moustache, the ears, or the eyebrows.

## Step 2 — write the anti-drift list

Models pull every face toward a contemporary, symmetrical, well-groomed average. Name what
the face specifically does not have, using flat physical statements:

`no chiselled or square jaw, no cleft chin, no contoured cheekbones, no gym physique,
no groomed eyebrows, no salon haircut, no designer-trimmed facial hair, no editorial
lighting, no modern casting look`

## Step 3 — anchor the age

Models default every adult to roughly thirty to thirty-five. If the character is younger,
say so physically rather than numerically:

`unlined forehead, no crow's feet, no nasolabial folds, no jowls, soft youthful skin,
unmistakably twenty-three, no man over twenty-five`

State the age three ways: as a number, as physical evidence, and as an upper bound. One
mention is not enough to move the default.

## Step 4 — the sheet layout

Ask for one image containing:

- a large frontal head-and-shoulders close-up filling the left third — this is the identity
  anchor and needs the most pixels
- a centre column of six smaller head views: front, three-quarter left, left profile,
  three-quarter right, right profile, back
- a full-body standing front view filling the right third

Technical settings that measurably matter:

- **flat neutral mid-grey seamless background.** Grey holds consistency better than white,
  black or any environment, because it removes colour cast and gives the model nothing to
  reinterpret.
- **flat even frontal light**, no dramatic modelling. Save the drama for the film.
- **deep focus, everything sharp.** A shallow aperture look softens exactly the detail the
  sheet exists to lock. If the tool exposes an aperture, use the deepest one available.
- **full colour, no captions, labels or lettering of any kind.** Model sheets attract
  burnt-in text and vintage-print pastiche; ban both explicitly.

## Step 5 — the reference slot

Put **only the real photograph** in the reference slot.

Never drop a film still in there. The model will lift the entire composition out of it: the
wall, the chains, the blanket, the lighting, all of it, and you will get that film's frame
back with your character's face on it. If you want a film's *look*, describe the look in
prose and keep the reference slot for the authentic photo.

## Step 6 — keep the prompt short

Two or three specific lines beat a paragraph, and never ask a model to write the prompt for
you. It will pad it with adjectives that reintroduce the drift you just removed.

Good: `Yellowish turban, white cotton shirt, lean build around BMI 18, plain grey backdrop.`

## One sheet per era or state

If the character ages, is imprisoned, changes uniform, or is visibly wrecked by events,
that is a separate sheet with its own geometry preserved and its own state described. The
geometry never changes between sheets. Everything else can.

## Repairing a drifted image later

When a scene image is right in every way except the face, do not regenerate the scene.
Re-upload the character sheet and ask for exactly this:

`Take the man from the character sheet and replace the person in this image. Change nothing else.`

This also repairs the squarish artefact blocks that appear on faces and skin after the same
image has been edited many times in a row.

## Acceptance check

Before locking a sheet, compare it side by side with the real photograph at the same crop:

- [ ] The one non-negotiable feature is unmistakably present
- [ ] The face reads the right age, not thirty-five
- [ ] The jawline matches, including being absent if it is absent
- [ ] Ears match in size and projection
- [ ] All seven views are the same person
- [ ] Background is flat grey, everything is in focus
- [ ] No text, captions or labels anywhere in the frame

Two failures means regenerate. Do not proceed into scene work on a sheet you already doubt,
because every later image inherits it.
