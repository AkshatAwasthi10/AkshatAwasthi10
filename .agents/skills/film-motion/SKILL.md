---
name: "film-motion"
description: "Turns locked stills into video clips with controlled camera movement, picks the right video model per shot, and fixes the problem where every generated clip gives a character a different voice. Use this skill whenever the user is animating images into video, asks about image-to-video, camera movement prompts, which AI video model to use, how long to generate a clip, why their clips look wrong or warp, or says their characters sound different in every clip or asks about dialogue lip sync and voice cloning for AI film. Use it only after the stills are cut to music."
---

# Film Motion and Voice

Turning stills into clips. Two jobs here: making the movement obey, and making one character
sound like one person.

## Build the video prompt from the image prompt

Do not write a new prompt. Take the exact prompt that produced the still, and add two things:

1. **The emotion in the performance** — what the face and body are doing over the clip.
2. **The camera movement** — one movement, stated physically.

```
[the original PICTURE prompt that made this frame]
+ MOVEMENT: slow push in toward his face over the full clip, camera on a dolly
+ PERFORMANCE: his jaw tightens, his eyes stay fixed on the door, he does not blink
```

Keeping the original prompt is what keeps the clip looking like the still you already
approved. Rewriting it is how shots stop matching.

## One movement per clip

Two movements in one clip is where AI video falls apart. Pick one and commit:

- **Push in** — tension rising, a realisation landing
- **Pull back** — isolation, aftermath, a reveal of context
- **Handheld** — chaos, fights, panic
- **Locked off** — dread, formality, stillness
- **Lateral track** — walk-and-talks, parallax depth
- **Orbit** — emotional peaks, transformations

State movement positively and physically: `camera pushes slowly toward his face`. Prohibitions
like `camera does not shake` frequently produce shake.

## Choose the model per shot, not per film

Video models differ mostly in how well they handle bodies in motion, and they differ a lot in
price.

- **Calm shots** — a character sitting, standing, speaking, small gestures, landscapes.
  Use the cheaper model. The difference is invisible here and this is most of the film.
- **Physical shots** — fighting, running, falling, crowds, anything with real body mechanics.
  Use the strongest model available. This is where cheap models produce rubber limbs, extra
  hands and sliding feet.

Sorting shots into these two buckets before generating typically cuts the video bill in half
with no visible quality loss.

## Generate longer than you need

Every AI clip is weakest at its start and its end, and strongest in the middle. Warping,
morphing and drift concentrate at the edges.

If the edit needs three seconds, generate six. Then cut into the middle from both sides. This
one habit removes most of the visible AI artefacts people complain about, and it costs
nothing extra because most tools charge by generation, not by usable second.

## Voice: the problem and the actual fix

**The problem.** Video models regenerate the voice for every clip. The same character will
sound like a different person in every shot, which destroys the film faster than any visual
flaw.

**What does not work:** taking one good generated voice sample and cloning it across the
other clips. Each clip's audio carries its own accent, cadence and delivery, so the clone
comes out different every time. Cloning a moving target produces a moving result.

**What works:**

1. **Dub the dialogue yourself.** Record every line in one session, in one voice, with the
   performance you actually want.
2. **Run it through a voice changer** to become the character's voice, with one voice profile
   for all of that character's lines.
3. **Lay it over the clips**, ignoring the model's own audio entirely.

One performance, one voice profile, one consistent character. It is more work than a prompt
and it is the only thing that holds up.

**The flashback trick.** To put a character's voice over a shot where they are not speaking
on camera, generate one cheap extra shot of that character just saying the line, extract the
audio, and lay it over the target shot.

## When lip sync will not match

It sometimes will not, and the fix is editorial rather than technical: cut away to another
shot for the duration of that line. B-roll over a mismatch is invisible. A held close-up on
lips that are out of sync is the most noticeable error in AI film.

## Clip length

Most tools generate four to fifteen seconds. Shorter is more reliable: the longer the clip,
the more chance the character drifts. Prefer several short clips over one long one, even for
a continuous moment, and hide the joins on a cut.

## Acceptance check per clip

- [ ] Face still matches the character sheet at the end of the clip, not just the start
- [ ] Only one camera movement, and it is the one that was asked for
- [ ] Hands and feet survive the whole clip
- [ ] Generated longer than needed, with usable material to trim from both ends
- [ ] Model audio discarded, dubbed audio in place
- [ ] Nothing warps at the frame edges

## Gotchas

- The same prompt gives a different result every time. When a clip is almost right, generate
  it again before rewriting the prompt. Two more attempts is usually cheaper than a rewrite.
- A failed generation that produced nothing usually costs nothing. Re-fire it immediately
  rather than debugging it.
- Reference sites for camera-movement wording are worth keeping open while writing prompts;
  many publish the exact phrasing that produces each move.
