---
name: "film-edit"
description: "Assembles generated clips into a finished film by trimming AI artefacts, cutting on emotional impact instead of on the beat, patching failures with stills and B-roll, and deleting whatever the film does not need. Use this skill whenever the user has AI clips but says it does not feel like a film yet, asks how to edit or assemble their AI video, asks where to cut, says a shot looks broken or warped or out of sync, or asks what to remove. Use it as the final stage, after the clips exist."
---

# Film Edit

Clips are not a film. This is where they become one, and it is mostly a deleting job.

## Trim the ends of every clip first

Before assembling anything, cut the first and last moments off every generated clip. That is
where AI artefacts live: warping, morphing, drift, hands reorganising themselves. The middle
is almost always clean.

Do this as a pass across all clips before you start cutting the film. It is fast and it
removes most of what makes an edit look AI-generated.

## Replace failures with stills

A clip that will not behave is not a blocker. The still it came from is already approved and
already looks right.

Cut the still in, hold it, and let the music and a slow scale-up carry the moment. In a
finished film nobody counts which shots moved. A held still on the right beat is stronger
than a moving shot that warps.

## Cut on impact, not on the beat

Cutting on the beat is easy and it is why most AI edits feel mechanical. When cuts land on a
predictable grid, the brain predicts the next one and attention drops.

Cut on the emotional moment instead: the instant a decision lands, the moment a face
changes, the frame after an impact. Let the music run underneath rather than dictating.

This is the difference between an edit and a film, and it is a judgement call no model makes
for you.

## Check the logic, not just the look

The most damaging errors are continuity mistakes that look fine shot by shot and are
impossible once assembled. A character enters through a window, then in the next shot is
outside looking in, while guards stand where he just walked.

Watch the assembly once purely for logic, asking of every cut: could this physically follow
that? Cut the offending shot. It is almost always faster to delete than to regenerate.

## Patch lip sync with B-roll

Where dialogue and mouth do not match, cut away for that line: a hand, an object, another
character listening, a wide shot. The audience keeps the voice and loses the problem.

Never sit on a close-up of mouths that are out of sync. It is the most visible failure in
AI film and the cheapest to hide.

## Delete more than feels comfortable

At the end, run one pass whose only question is: **what can go?**

Candidates:
- any shot whose job another shot already does
- any scene without a turn
- explanatory shots that repeat what the audience already understood
- everything after the emotional ending

The last one matters most. Films end weakly because they keep going after the moment that
should have closed them. Find that moment and cut everything after it.

## Final pass checklist

- [ ] Every clip trimmed at both ends
- [ ] The LUT applied to the whole timeline on one adjustment layer, not per clip
- [ ] Aspect ratio identical across every shot
- [ ] At least three distinct pieces of music, with the needle drop in place
- [ ] No cut lands on a beat where an impact was available instead
- [ ] Watched once for logic, once with sound off, once at full volume on headphones
- [ ] Nothing left after the emotional ending
- [ ] Every dramatised claim disclosed on screen, per the accuracy contract from Step 1
- [ ] Credits name everyone who worked on it

## Gotchas

- Editing your own film is the hardest part of the pipeline to outsource, because it is
  entirely judgement. Get better by watching well-cut films and asking why each cut is where
  it is.
- If a scene is not working, the fix is usually earlier in the timeline than the scene. Look
  at what set it up.
- Export, then watch it once on a phone. Contrast, subtitles and small faces fail there
  first, and that is where most of the audience will see it.
