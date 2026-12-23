---
title: "Minimoog vs Subsequent 37: What the Difference Means in a Software Synth"
seoTitle: "Minimoog vs Subsequent 37: What Changes in a Software Synth"
date: 2026-12-23T17:30:00-06:00
description: "How the Subsequent 37 differs from a Minimoog, section by section, with close-ups and audio, and what polyphony, unison and effects add in software."
tags:
  - synths
  - sound-design
  - substansive
excerpt: "Three oscillators or two? One filter slope or four? A tour of what separates a Minimoog from a Subsequent 37, with audio, and why I followed the newer one when I built Substansive."
ogImage: /images/og-blog-minimoog-vs-sub37.png
ogImageWidth: 1200
ogImageHeight: 630
ogImageAlt: "Minimoog vs Subsequent 37, beside the Substansive modulation section"
---

When I started building a synth plug-in, the obvious thing to model was a Minimoog. Everybody does. There are a dozen good ones, some of them free, and I [compared them in another post](/blog/best-moog-style-synth-plugins-2026/).

I went with the Subsequent 37 instead. What sets it apart is how much of a sound you can *program*: two modulation buses, envelopes that loop, a filter with four slopes, two notes at once. This post walks through those differences. The pictures and the audio come from [Substansive](/substansive/), the free synth I ended up with.

## The two designs side by side

| | Minimoog Model D | Subsequent 37 | Substansive |
| --- | --- | --- | --- |
| Oscillators | 3 | 2, plus a square sub | 2, plus a square sub |
| Waveforms | Switched | Continuously variable | Continuously variable |
| Filter slopes | 24 dB | 6, 12, 18, 24 dB | 6, 12, 18, 24 dB |
| Drive | From the mixer | MultiDrive | MultiDrive |
| Envelopes | 2, attack, decay, sustain | 2, with delay and hold, looping | 2, with delay and hold, looping |
| Modulation | Oscillator 3 or noise | 2 assignable buses | 2 assignable buses |
| Notes at once | 1 | 1, or 2 in Duo | 1, 2 in Duo, up to 8 in Poly |
| Unison | No | No | 2 or 4 voices |
| Sequencer | No | 64 steps | 64 steps |
| Effects | No | No | 4 slots |

The Minimoog column describes the original. Moog's 2022 version adds a separate LFO, among other things.

## Oscillators: three switches or two sweeps

A Minimoog gets its size from three oscillators, slightly out of tune with each other. You pick each wave with a switch.

The Subsequent 37 has two, and a sub an octave below the first. What it gives up in number it gets back in shape, because the wave knob is a sweep. It moves from triangle through sawtooth and square to a narrow pulse, and every position between is a usable sound. It is also something you can modulate, so a single oscillator can move the way two detuned ones do.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/osc-mixer.webp", "Close-up of Substansive's oscillator and mixer sections. Each oscillator has an Octave selector and a continuous Wave knob. The mixer has levels for Osc 1, Sub 1, Osc 2, Noise and Feedback", "Two oscillators with sweeping waves, then a mixer with sub, noise and feedback." %}

There are two tuning knobs on oscillator 2, and the second one is easy to miss. **Frequency** sets a musical interval. **Beat Freq** offsets the pitch by a fixed number of hertz, so the two oscillators beat at the same speed on a low note and a high one. On a normal detune control, the beating doubles with every octave.

## Filter: four slopes instead of one

The ladder filter is the reason people want a Moog at all. On a Minimoog it falls off at 24 dB per octave, always.

The Subsequent 37 lets you choose 6, 12, 18 or 24. Here is one low C with the cutoff left at 500 Hz, on each slope in that order. Nothing else changes.

{% clip "/audio/blog/minimoog-vs-subsequent-37-software-synth/filter-slopes.mp3", "One note at 6, 12, 18, then 24 dB per octave" %}

At 6 dB the filter barely darkens the note and the buzz of the saw stays on top. At 24 dB it is round and closed. 24 suits a bass. 12 suits keys and pads that have to stay in front of a mix.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/filter-env.webp", "Close-up of Substansive's filter section with the 24 dB slope lit, beside the filter and amplifier envelopes with their Multi Trig, Reset, Sync, Loop and Latch switches", "The filter and both envelopes. The slope lamps sit under Resonance and MultiDrive." %}

**MultiDrive** comes after the filter. A little thickens the sound and a lot flattens it into a growl. With resonance up, it bites.

## Envelopes that repeat

Look at the row of switches under each envelope: Multi Trig, Reset, Sync, Loop and Latch.

On a Minimoog, an envelope runs once for each note. Here it can loop, and it can lock to a clock. Set the filter envelope to repeat in eighth notes and a held chord becomes a rhythm, with no LFO used up. Each envelope can also wait before it starts (Delay) and stay at its peak (Hold).

## Modulation: the real reason to choose this design

On the original Minimoog you get vibrato by giving up an oscillator. The third one drops to a low speed and becomes the LFO.

The Subsequent 37 has two complete modulation buses, and each one moves **three things at once**: pitch, filter cutoff and a destination you choose. Each amount has its own knob.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/mod-buses.webp", "Close-up of Substansive's MOD 1 and MOD 2 sections. Each has an LFO rate, a source selector, Pitch Amt, Filter Amt and Mod Amt knobs, and a destination selector", "Two buses, each with its own rate, source, pitch amount, filter amount and destination." %}

The source does not have to be an LFO. It can be an envelope, velocity, key position, a sequencer step, or a constant value that you fade in with the mod wheel. That last one sounds dull and may be the most useful. It turns the wheel into a macro for any knob on the panel. The [drum post](/blog/how-to-make-drum-sounds-on-a-synth/) uses it to open a hi-hat.

## Duo: two notes through one filter

Duo mode is called *paraphonic*. Hold two keys and each oscillator takes one, but both still pass through the same filter, amplifier and envelopes.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/duo.webp", "Close-up of Substansive's oscillators with the Duo Mode switch lit and KB Ctrl set to HI", "Duo mode on, with Osc 2 following the highest key." %}

It is not a poor version of polyphony. Because the notes share one envelope, a moving top line over a held bass note sounds like one instrument rather than two. With glide on oscillator 2 only, the bass stays put while the melody slides.

## Where a plug-in can go further

The hardware stops at two notes because each extra voice costs real parts. In software it costs some processor time, so this is where Substansive leaves the original behind.

**Poly** gives every note its own filter, amplifier and envelopes, up to eight. Here is C, E and G played one after another and held, in all three modes.

{% clip "/audio/blog/minimoog-vs-subsequent-37-software-synth/mono-duo-poly.mp3", "The same three keys in Mono, then Duo, then Poly" %}

In Mono, the last key wins. In Duo, two of the three sound. In Poly you get the chord.

**Unison** puts two or four voices on one note, which is how this design gets back the width of that third oscillator, and more. The voices can drift apart in pitch and spread across the stereo field. I matched the loudness of these three, because louder always sounds better.

{% clip "/audio/blog/minimoog-vs-subsequent-37-software-synth/unison.mp3", "One note with unison off, at 2x, then at 4x" %}

You can combine the two. Eight voices split into four notes of two, or two notes of four.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/voices-controls.webp", "Substansive's Voices page with Poly selected, Unison at 2x, and knobs for Unison Detune, Unison Spread and Voice Spread", "The Voices page, with Poly and 2x unison." %}

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/voices-pool.webp", "The voice display reads 4 notes by 2 voices, with C2, G2, C3 and E3 each lit twice and eight dots spread between left and right", "The same page shows which voices are sounding and where each one sits." %}

**Effects** come last, in four slots. Each slot holds overdrive, EQ, a compressor, chorus, delay or reverb, and you drag them to change the order. The modulation buses reach in here as well, so an envelope can open a reverb or an LFO can sweep an EQ band.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/glass-fx.webp", "Substansive's effects rack with parametric EQ, chorus, delay and reverb in the four slots, and the EQ curve open below", "The effects behind the Glass Relay preset. Click to enlarge." %}

**The sequencer** has 64 steps like the hardware's, drawn as a grid. Each step stores two pitches for Duo, a velocity and a modulation value, and can rest, tie, skip or repeat.

{% blogshot "/images/blog/minimoog-vs-subsequent-37-software-synth/grid.webp", "The first steps of Substansive's sequencer grid, with rows for two pitches, velocity, modulation, rest and tie, skip and ratchet", "Part of the sequence in the Rail Yard preset." %}

## So which should you use?

If the sound in your head is a fat three-oscillator lead, get a Minimoog plug-in. That is what they are for, and I [listed the ones I would look at](/blog/best-moog-style-synth-plugins-2026/).

If you like to build sounds that move, the Subsequent 37 design gives you more to build with. [Substansive is free](/substansive/), so the easiest way to find out is to load it and turn the wheel.

## Frequently asked questions

### Is the Subsequent 37 better than a Minimoog?

It is more flexible, which is not always better. The Minimoog has a third oscillator and fewer decisions. The Subsequent 37 has four filter slopes, looping envelopes, two modulation buses, a sequencer and a two-note Duo mode.

### What does paraphonic mean?

A paraphonic synth plays more than one pitch at once, but all of them share one filter and one amplifier. A polyphonic synth gives each note its own.

### Can the Subsequent 37 play chords?

It plays two notes at once in Duo mode. For full chords you need a polyphonic synth. Substansive follows the same design and adds a Poly mode with up to eight notes.

### Is Substansive a Moog plug-in?

No. It is an independent synth from Moonquake Media, modeled on the layout and signal path of the Subsequent 37. Moog Music did not make it and does not endorse it.

*Moog, Minimoog and Subsequent 37 are trademarks of Moog Music. The hardware details here come from [Moog's Subsequent 37](https://www.moogmusic.com/synthesizers/subsequent-37/) and [Minimoog Model D](https://www.moogmusic.com/synthesizers/minimoog-model-d/) pages, checked in December 2026.*
