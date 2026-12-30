# Prompt Pack 1 — Images

Real prompts from the Bhagat Singh film. Replace the bracketed parts with your own subject.

---

## A. Extracting facial geometry from a photo

Paste with a real photograph attached.

```
Read this face as measurements, not impressions. I am building a character sheet and I need
geometry an image model cannot drift away from.

Give me one short clause for each: forehead height, width, flat or curved · eyebrow
thickness, straight or arched, high-set or low-set · eye depth, lid heaviness, spacing ·
where the face is widest and where it narrows · whether a jawline is defined or absent ·
nose bridge and tip shape · ear size and projection · mouth and facial hair, with exact
width relative to the mouth · hairline and hair texture.

Then tell me the single most identifying feature of this face, the one detail that makes it
recognisable at a glance.

Do not use flattering language. Describe what is there.
```

**What this produced for Bhagat Singh:**

> Broad flat forehead. Thick straight low-set eyebrows. Deep-set heavy-lidded eyes. Face wide
> at the cheekbones, narrowing to a soft pointed chin, no defined jawline at all. Straight
> nose with a broad slightly bulbous tip. Large ears that protrude. Thick dark moustache
> completely covering the upper lip and wider than the mouth.
>
> Most identifying feature: the moustache.

That last paragraph is what stops the drift. Adjectives never do.

---

## B. The character sheet prompt

Attach the real photograph only. Never a film still.

```
Character reference sheet, single image, flat neutral mid-grey seamless studio background.

Layout: a large frontal head-and-shoulders close-up filling the left third. A centre column
of six smaller head views: front, three-quarter left, left profile, three-quarter right,
right profile, back. A full-body standing front view filling the right third.

FACE: [paste the geometry from step A]
MOST IMPORTANT: [the one identifying feature, stated again]

AGE: unlined forehead, no crow's feet, no nasolabial folds, no jowls, unmistakably
twenty-three, no man over twenty-five.

NOT THIS: no chiselled or square jaw, no cleft chin, no contoured cheekbones, no gym
physique, no groomed eyebrows, no salon haircut, no designer-trimmed facial hair, no
editorial lighting, no modern casting look.

WARDROBE: [yellowish turban, white cotton shirt, lean build around BMI 18]

TECHNICAL: flat even frontal light, deep focus, everything sharp, full colour, no captions
or labels or lettering anywhere in the frame.
```

Keep wardrobe to two or three specific lines. Do not ask an AI to write this prompt for you,
it will pad it with adjectives and undo the geometry.

---

## C. A cinematic frame, using PICTURE

**P**hotographic style · **I**magery · **C**amera and composition · **T**iming and lighting ·
**U**se of film and effects · **R**ender style · **E**xtra details.

Attach the character sheet.

```
STYLE: photorealistic photochemical film, shot on 65mm, fine large-format grain, high
dynamic range, available-light realism, pore-level skin detail.

CAMERA: camera low and inside the crowd at shoulder height, roughly eight metres back,
looking toward the jail gate. 35mm lens, f/2.8.

FRAMING: foreground is the backs of two men's shoulders, out of focus, filling the left
edge. Midground is the crowd pressed toward the gate. Deep background is the gate itself and
the wall above it, separated by haze.

EYELINES: the crowd faces the gate, away from camera. Only the two constables on the steps
face the crowd. Nobody looks toward the lens.

LIGHT: hard low sun from frame right, long shadows across the ground, haze catching the
beams, deep shadow on the wall.

SCENE: [your action, wardrobe, props, period detail]

EXTRA: coarse hand-woven cotton, dust in the air, worn leather, no text or lettering in frame.
```

**Why every block is there:** without CAMERA the model returns a neutral eye-level frontal
view. Without EYELINES the crowd turns and poses for a group photograph. Without FRAMING the
image comes out flat, which is the single biggest giveaway of an AI image.

---

## D. Steering without negatives

These models handle prohibitions badly and several invert them outright. `He is not crying`
produces crying. Every constraint has a positive form:

| Instead of | Write |
|-----------|-------|
| not smiling | jaw set, mouth closed, flat expression |
| no modern clothing | coarse hand-woven cotton, hand-stitched seams |
| not looking at the camera | looking off-frame left, toward the door |
| do not make him old | unlined forehead, smooth skin, no crow's feet |
| no empty background | a few mourning families far apart in the deep background |

Keep negatives only for material facts a positive phrasing cannot carry, such as
`no text or lettering in frame`.

---

## E. Repairing a frame

**The face drifted but everything else is right:**

```
Take the man from the character sheet and replace the person in this image.
Change nothing else.
```

This also clears the squarish artefact blocks that appear on skin after the same image has
been edited many times.

**The frame is flat:**

```
Add a foreground layer: [a doorway edge / a shoulder / smoke] filling the [left] edge, out
of focus. Add haze between the subject and the background. Add a hard rim light behind the
subject along the shoulder and jaw. Keep the subject, the wardrobe and the composition
exactly as they are.
```

**Reference trap to avoid:** putting a film still in the reference slot copies that film's
whole composition, walls, props and lighting. Describe the look you want in prose and keep
the reference slot for your own character sheet or a real photograph.
