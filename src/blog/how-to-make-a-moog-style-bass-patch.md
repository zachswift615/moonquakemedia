---
title: "How to Make a Moog-Style Bass Patch in Five Steps"
seoTitle: "How to Make a Moog-Style Bass Patch in 5 Steps"
date: 2026-12-23T16:30:00-06:00
description: "Build a fat analog-style synth bass from an empty patch in five steps, with exact settings and audio after each one, on a free synth for Mac and Windows."
tags:
  - how-to
  - sound-design
  - substansive
excerpt: "One saw, then a sub, then the filter envelope, then drive, then glide. Five steps from an empty patch to a fat synth bass, with the settings and the sound of each."
ogImage: /images/og-blog-synth-bass.png
ogImageWidth: 1200
ogImageHeight: 630
ogImageAlt: "How to Make a Moog-Style Bass Patch, beside a close-up of a synth panel"
---

The classic analog bass is one of the first sounds people try to make on a synth, and it often comes out thin. The usual reason is starting with the filter. The size comes from the oscillators, the punch comes from the envelope, and the filter ties them together.

We will build one from nothing. I am using [Substansive](/substansive/), my free synth, but any synth with two oscillators and a ladder filter will do. The same two bars play after every step, and I matched the loudness so you hear the change and not the volume.

## Step 1: one saw, half closed

Press **Init** for an empty patch. You get one oscillator on a sawtooth.

- Filter Slope: **24 dB**
- Cutoff: **300 Hz**
- Resonance: **0**
- Amp envelope: Attack **10 ms**, Release **125 ms**, so the notes start and stop without a click

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/step-1-one-saw.mp3", "Step 1: one sawtooth through the filter" %}

It is low, and it is flat. Every note starts and ends the same way.

## Step 2: stack the oscillators

- Osc 1 level: **7**
- Osc 2: on, saw, same octave, level **6**
- Beat Freq: **+0.5 Hz**
- Sub 1: on, level **4**

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/step-2-stacked.mp3", "Step 2: two saws and a sub" %}

The sub is a square wave an octave down, and it is the floor of the sound. The second saw is there to rub against the first. **Beat Freq** sets that offset in hertz instead of cents, so the slow swell takes two seconds on every note. With ordinary detune, high notes would wobble faster than low ones.

Go easy on the sub. If it is louder than the oscillators, the bass sounds huge alone and disappears in a mix. The manual has more on [balancing the sources](/substansive/manual/#mixer).

{% blogshot "/images/blog/how-to-make-a-moog-style-bass-patch/bass-built.webp", "Close-up of the finished patch: both oscillators on saw at 8 feet, Osc 1, Sub 1 and Osc 2 lit in the mixer, cutoff near 300 Hz, resonance at 2.5 and MultiDrive at 4.5", "The finished patch: two saws and a sub into a 24 dB filter." %}

## Step 3: give each note a front

This is the step that turns a tone into a bass. Leave the cutoff where it is and let an envelope open it for a moment at the start of each note.

- Filter EG Amt: **+2.5**
- Filter envelope: Attack **1 ms**, Decay about **170 ms**, Sustain **1**
- Resonance: **2.5**
- Amp envelope: Attack **1 ms**, Decay about **1.9 s**, Sustain **6**, Release **270 ms**

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/step-3-envelopes.mp3", "Step 3: the filter opens and closes on every note" %}

The filter's decay time is the most important number in the patch. Short is a pluck. Long is a "wow." Set it while the track is playing, because the right length depends on the tempo. The manual walks through [each envelope stage](/substansive/manual/#envelopes).

{% blogshot "/images/blog/how-to-make-a-moog-style-bass-patch/bass-env.webp", "Close-up of the bass patch's envelopes. The filter envelope is short with low sustain and the amplifier envelope is longer with sustain at 6", "The filter envelope on top is much shorter than the amp envelope below it." %}

## Step 4: drive it

- MultiDrive: **4.5**

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/step-4-drive.mp3", "Step 4: with MultiDrive" %}

Drive adds overtones, which is how a bass gets heard on a phone. It also evens out the notes, a bit like a compressor. Turn the output down as you turn the drive up, so you judge the tone and not the level.

## Step 5: let it slide

- Glide: **on**, Time **0.12 s**

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/step-5-glide.mp3", "Step 5: with a short glide" %}

A little glide makes a programmed line sound played. If you only want it on some notes, turn on **Legato**. Then only overlapping notes slide, and you choose which ones by how you play.

### Legato or staccato: the Multi Trig buttons

Overlapping notes raise another question: should each one get its own pluck? That is what **Multi Trig** decides, and each envelope has its own button.

Here is a line where every note overlaps the next, with Multi Trig **off** and glide switched off so you can hear it clearly.

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/multi-trig-off.mp3", "Overlapping notes, Multi Trig off" %}

Only the first note has an attack. The rest just change pitch inside the same envelope, like a horn player slurring a phrase in one breath. Now the same notes with Multi Trig **on** for the filter envelope.

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/multi-trig-on.mp3", "The same notes, Multi Trig on for the filter envelope" %}

{% blogshot "/images/blog/how-to-make-a-moog-style-bass-patch/bass-multitrig.webp", "Close-up of the filter envelope with its Multi Trig button lit and Reset, Sync, Loop and Latch On switched off", "Multi Trig lit on the filter envelope only." %}

Every note plucks again, even though your fingers never left the keys.

- **Off** lets your playing decide. Overlap the notes for smooth, leave a gap for a fresh attack. This is the classic mono synth feel.
- **On** gives every note an attack, however sloppily you play it. Good for fast sequenced lines.
- **On for the filter, off for the amp** is a nice middle. Each note speaks, but the level flows through without a bump.

A note played after a gap always starts both envelopes, whichever way the buttons are set. See [retrigger and loop](/substansive/manual/#gates) in the manual for Reset, Sync and Loop.

## A dirtier one to take apart

For a finished example with more attitude, load **F01 Tripwire Bass** in Substansive. I adapted it from Trigger-Bass, a preset Moog Music made for the Subsequent 37.

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/tripwire.mp3", "Tripwire Bass" %}

It follows the same plan, and it uses that last Multi Trig setting: on for the filter, off for the amp. The big difference is that there is no sub. The weight comes from Osc 1 at **16'**, and the grit comes from the bottom knob in the mixer.

{% blogshot "/images/blog/how-to-make-a-moog-style-bass-patch/tripwire-close.webp", "Close-up of Tripwire Bass: Osc 1 at 16 feet, Osc 2 at 8 feet on a narrow pulse, the sub switched off, and the FDBK level at 8", "Tripwire Bass. The FDBK knob is at 8." %}

**FDBK** sends the synth's output back into its own input. On a Minimoog, players did this by plugging the output back into the external input. Here is the same sound with feedback switched off.

{% clip "/audio/blog/how-to-make-a-moog-style-bass-patch/tripwire-no-feedback.mp3", "Tripwire Bass without feedback" %}

Turn feedback up slowly, with your monitors down. It can jump.

The manual also has its own bass to build, a short [plucked one](/substansive/manual/#patch) that makes a good next patch.

## Three ways to change it

- **Pluck:** drop the filter decay to 100 ms and both sustains to 0.
- **Rubber:** use the 12 dB slope and raise Resonance to 5.
- **Wide:** set Unison to 2x with a little detune. Keep the stereo spread low, because wide bass gets weak in mono.

Now it needs drums. I made those on the same synth, in [How to make drum sounds on a synth](/blog/how-to-make-drum-sounds-on-a-synth/). And if you would rather play the bass line live than draw it, [LOOM](/loom/) hosts AU and VST3 instruments, so you can loop the bass while you play the next part.

## Frequently asked questions

### What makes a synth bass sound fat?

Two slightly detuned oscillators, a sub an octave below, and some drive. The filter decides how bright it is, but the size comes from what you feed it.

### What filter slope is best for bass?

24 dB per octave is the classic choice. It darkens the note and leaves the low end alone. Try 12 dB when the bass has to be heard over a busy mix.

### What does Multi Trig do on a synth?

It decides whether a note played while another is still held restarts the envelope. Off, overlapping notes share one envelope and sound legato. On, every note gets its own attack.

### Should a synth bass be mono or poly?

Mono, almost always. One note at a time keeps the low end clear, and glide and legato work the way you expect.

### Do I need a Moog to make this sound?

No. You need two oscillators, a resonant low-pass filter and two envelopes. The settings here should get you close on most analog-style synths, hardware or software.

*Moog, Minimoog and Subsequent 37 are trademarks of Moog Music. Substansive is an independent product, not affiliated with or endorsed by Moog Music.*
