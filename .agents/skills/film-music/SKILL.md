---
name: "film-music"
description: "Chooses the score and cuts the stills to it before any video is generated, so the film's pacing is decided while changes are still free. Use this skill whenever the user says their AI film feels like a slideshow, is boring, drags or has no rhythm, asks about music score soundtrack or background music for a video, asks how to pace or time an edit, wants to know where to find copyright-free music, or is about to start generating video clips. Use it before video generation, not after."
---

# Film Music and Pacing

Music comes before video. This looks like the wrong order and it is the step that saves the
most money in the whole pipeline.

## Why music first

Lay the stills on a timeline against the real score, cut to the rhythm you actually want,
and three things become known before a single clip is generated:

1. **Exactly which shots are missing.** They appear as gaps.
2. **Exactly which shots are unnecessary.** They are the ones you keep skipping past.
3. **What movement each surviving shot needs**, and for how long.

Generate video first and you pay for clips the edit then deletes. AI video generation is a
lottery: every clip costs money and roughly one in three is usable. Cutting the lottery
tickets down before buying them is the single biggest saving available.

## Choosing the music

**Start with licensed or copyright-free libraries, not AI.** Real recorded music has
something AI music mostly lacks: instruments that do not sit perfectly together. That slight
disagreement is what makes a score feel alive. AI music tends toward one rhythm, evenly
executed, and it reads as flat under picture even when it sounds fine alone.

Where to look: Artlist, Epidemic Sound, and YouTube's own Audio Library for free work.

**When AI music is the right answer.** Two cases: the track you want is copyrighted and you
found out late, or nothing in the libraries fits. The technique that works:

1. Give a model the reference track and ask it to describe the arrangement precisely:
   instruments, tempo, key, structure, where it builds, where it drops.
2. Ask it to write a generation prompt for that description in a different instrumentation.
3. Generate from that prompt.

You get the same emotional shape without the copyright. Check the licence terms of whatever
generator you use before publishing.

## Do not score the whole film with one track

A single track running end to end makes every scene feel the same, which is the real reason
a film feels boring. Use at least three:

- one for the opening or the trailer beat
- one different piece for the emotional centre
- one for the ending

The change itself is a signal to the audience that something has shifted.

## The needle drop

The strongest tool available, and it costs nothing.

Build tension gradually. Let the music grow underneath the picture for fifteen or twenty
seconds. Then, at the key moment, **cut the music out completely.**

The silence lands harder than any swell. Use it once, maybe twice in a short film. Used
three times it stops working.

The inverse also works: hold near-silence, then drop the full arrangement in on a single
frame of impact.

## Pacing

Match cut length to the emotional temperature, not to a fixed rhythm:

| Section | Cut length | Feel |
|---------|-----------|------|
| Opening or establishing | 3-5 seconds | Let the audience arrive |
| Building | 2-3 seconds | Forward pressure |
| Action or chaos | 0.5-1.5 seconds | Disorientation |
| Emotional peak | 4-8 seconds | Hold. Do not cut away |
| Ending | Long | Let it sit |

The most common pacing mistake is uniform cut length. If every shot is three seconds, the
audience stops noticing cuts and starts noticing that they are bored.

## Deliverable for the next step

Before moving to video generation, produce a timeline where:

- every still sits at its final position and duration
- the music is laid in with all changes and the needle drop marked
- gaps are labelled with what shot is missing
- each shot carries a one-line note on the movement it needs

That timeline is the shopping list for Step 6. Generate only what is on it.

## Gotchas

- Music you love in isolation often fights the picture. Always audition it under the actual
  stills before committing.
- Do not let a track's own drama do the film's work. If the scene only lands because the
  music is loud, the scene is not working.
- Watch the whole timeline once with the sound off. Anything that dies in silence is a
  picture problem, and the music was hiding it.
