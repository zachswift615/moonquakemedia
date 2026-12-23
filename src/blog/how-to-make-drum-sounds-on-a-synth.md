---
title: "How to Make Drum Sounds on a Synth: Kick, Snare and Hi-Hat"
seoTitle: "How to Make Drum Sounds on a Synth: Kick, Snare, Hi-Hat"
date: 2026-12-23T17:00:00-06:00
description: "Build a kick, snare and hi-hat on a subtractive synth, step by step, with exact settings, close-ups and audio at every stage, using a free synth."
tags:
  - how-to
  - sound-design
  - substansive
excerpt: "A kick with no oscillators, a snare made of two sounds, and a hi-hat you open with the mod wheel. Exact settings and audio for each stage, on a free synth."
ogImage: /images/og-blog-synth-drums.png
ogImageWidth: 1200
ogImageHeight: 630
ogImageAlt: "How to Make Drum Sounds on a Synth, beside a close-up of a synth filter"
---

You do not need a drum machine or a sample pack to make drums. A kick is a low tone that falls in pitch very quickly. A snare is a short tone with noise on top. A hi-hat is noise with almost everything cut off the bottom. Any subtractive synth can do all three.

Here is a beat I made that way. There are no samples in it.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/loop-drums.mp3", "Kick, snare and hats, all from one synth" %}

I am using [Substansive](/substansive/), the free synth I build, and these drums ship with it. If you want to follow along, open the Library, search for `substansive-drums` and load each sound as we get to it. The ideas carry over to whatever synth you have, and I link to the [manual](/substansive/manual/) where it goes deeper.

## The kick: let the filter do the work

Load **E12 Thumper Kick** and look at the mixer. Every oscillator is off. So is the noise channel.

The sound is the *filter*. Turn the resonance on a ladder filter all the way up and it starts to ring by itself, as a clean sine wave at the cutoff frequency. That is called self-oscillation, and it makes a great kick, because now the cutoff knob is a pitch knob.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/kick-filter-envelopes.webp", "Close-up of Thumper Kick's filter and envelopes: cutoff near the bottom of its range, resonance at 10, MultiDrive near 5, slope at 24 dB, and both envelopes with fast attack and zero sustain", "Thumper Kick. Resonance is all the way up and the cutoff sits near 39 Hz." %}

### Step 1: a low tone

1. Turn every mixer source off.
2. Set the filter slope to **24 dB** and Resonance to **10**.
3. Set Cutoff near **39 Hz**, and KB Track to **0** so every key plays the same pitch.
4. On the amp envelope, set Attack to **1 ms**, Decay to about **900 ms**, Sustain to **0** and Release to **250 ms**.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/kick-1-sine.mp3", "Step 1: the filter ringing by itself" %}

That is a thud with no front. You feel it more than you hear it, and on a phone speaker it may not be there at all.

### Step 2: drop the pitch

The knock of a kick is the pitch falling. Send the filter envelope to the cutoff, and make it fast.

5. Set the filter envelope's Attack to **1 ms**, Decay to **42 ms** and Sustain to **0**.
6. Turn the filter's EG Amt up to about **+2.5**.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/kick-2-sweep.mp3", "Step 2: the same tone with the pitch drop" %}

Measured from that recording, the kick starts at 143 Hz, is down to 71 Hz seven milliseconds later, and settles at 39 Hz, right where the cutoff is set, within 45 milliseconds.

<figure style="margin:2em 0;"><svg viewBox="0 0 672 330" role="img" aria-label="Line chart of the kick's pitch over its first 100 milliseconds. It falls from 143 hertz to 71 hertz at 7 milliseconds, 44 hertz at 21 milliseconds and stays at 39 hertz from 44 milliseconds on. Without the envelope it stays at 39 hertz." style="width:100%;height:auto;display:block;font-family:'Geist Mono',ui-monospace,monospace;"><g stroke="#2A2C33" stroke-width="1"><path d="M60 270H650M60 212.5H650M60 155H650M60 97.5H650M60 40H650"/></g><g fill="#8D9099" font-size="12"><text x="50" y="274" text-anchor="end">0</text><text x="50" y="216" text-anchor="end">40</text><text x="50" y="159" text-anchor="end">80</text><text x="50" y="101" text-anchor="end">120</text><text x="50" y="44" text-anchor="end">160</text><text x="60" y="292" text-anchor="middle">0</text><text x="207" y="292" text-anchor="middle">25</text><text x="355" y="292" text-anchor="middle">50</text><text x="502" y="292" text-anchor="middle">75</text><text x="650" y="292" text-anchor="middle">100</text><text x="355" y="318" text-anchor="middle">milliseconds after the hit</text><text x="50" y="16" text-anchor="end">Hz</text></g><path d="M60 214H650" stroke="#8D9099" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M60 64L101 168L184 207L318 214L650 214" stroke="#FF794A" stroke-width="3" fill="none" stroke-linejoin="round"/><g fill="#FF794A"><circle cx="60" cy="64" r="4.5"/><circle cx="101" cy="168" r="4.5"/><circle cx="184" cy="207" r="4.5"/><circle cx="318" cy="214" r="4.5"/></g><g fill="#F2F0EA" font-size="13"><text x="74" y="69">143 Hz</text><text x="113" y="167">71 Hz</text><text x="190" y="197">44 Hz</text><text x="318" y="203" text-anchor="middle">39 Hz</text></g><text x="640" y="234" text-anchor="end" fill="#8D9099" font-size="12">dashed: no envelope</text></svg><figcaption style="text-align:center;">The kick's pitch, measured from the step 2 clip.</figcaption></figure>

That short drop is the whole character of the drum. A longer decay gives you the "pew" of an old electronic tom. A shorter one gives you a click. Higher EG Amt hits harder.

### Step 3: add weight

7. Bring MultiDrive up to about **4.6**.
8. Turn on **FDBK** in the mixer at about **2.5**, which feeds the output back in for a rougher edge.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/kick-3-weight.mp3", "Step 3: with drive and feedback" %}

This one is heavier, but it is still a very clean, electronic kick. It has no top end at all.

### Step 4: shake the filter with noise

This is what makes Thumper Kick sound like a drum in a room and not a test tone.

9. On MOD 1, open **Controllers** and set **PGM Source** to **Noise LFO**.
10. Bring MOD 1's **Filter Amt** up a little, to about **+0.6**. Leave Pitch Amt and Mod Amt at 0.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/kick-mod1.webp", "Close-up of Thumper Kick's MOD 1 section: the source is set to EG/programmable, Filter Amt sits just above zero, and Pitch Amt and Mod Amt are at zero", "MOD 1 with Noise LFO as its programmed source. Filter Amt is only just off center." %}

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/kick-4-full.mp3", "Step 4: the finished kick, with noise moving the cutoff" %}

Play steps 3 and 4 back to back. Now there is a snap at the front and a papery rattle riding on the tone, a lot like the snare wires buzzing in sympathy when a drummer hits the kick across the kit.

The noise channel in the mixer is still off. You are not hearing noise laid on top of a kick. You are hearing the filter being shaken at random while it rings, so the rattle belongs to the drum: it starts with the hit, follows its level and dies away with it. In the recording, the range from 1 to 5 kHz comes up by about 47 dB.

A little goes a long way. Push Filter Amt further and the pitch starts to break up. The manual lists [every source you can program](/substansive/manual/#expression).

Two effects run through all four clips: an EQ that cuts some low mids, and a compressor. There is also a reverb in the third slot, switched off, if you want a room around it.

## The snare: two sounds at once

Load **E13 Smack Snare**. A real snare is a drum head and a set of wires, so build it the same way: one sound for each.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/snare-sources.webp", "Close-up of Smack Snare's oscillators, mixer and filter: Osc 1 at 16 feet on a triangle wave, Osc 1 and Noise lit in the mixer, cutoff near 1.7 kHz and the 6 dB slope lit", "One triangle, a little noise, and a gentle filter slope." %}

**The drum.** Oscillator 1 plays a **triangle** at **16'**, with its mixer level around **4.5**. Play C4 and it sounds an octave down, near 131 Hz. The kick used the filter to drop its pitch. Here the filter is shaping the noise, so MOD 2 does it. The source is **F.EG**, with Pitch Amt at **+3.8 st**, so each hit starts almost four semitones sharp and relaxes. MOD 1 is the kick's Noise LFO trick again, a touch lower at **+0.5**.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/snare-1-body.mp3", "The drum: a triangle with a small pitch drop" %}

**The wires.** Turn on **Noise** and keep it low, about **1**. Set the slope to **6 dB** with Cutoff near **1.7 kHz**, so the noise stays bright but loses its fizz.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/snare-2-noise.mp3", "The wires: filtered noise" %}

**Together.** Neither half sounds like much alone. Now:

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/snare-3-full.mp3", "Smack Snare" %}

There is one more trick in the envelope. The amp envelope's Decay is set to its full **10 seconds**, and the **Release** is **200 ms**. The length of the hit comes from how long you hold the key. Tap for a tight backbeat, hold for a long rattle.

### EQ, compression and a short room

The patch is only half of this snare. Three effects do the rest, and you have been hearing them in the clips so far. Here is what each one adds.

**EQ.** It lifts 200 Hz for body and 5 kHz for crack, and dips around 485 Hz where snares sound boxy.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/snare-fx.webp", "Smack Snare's effects: a parametric EQ with boosts near 210 Hz and 5.3 kHz and a cut near 485 Hz, followed by a compressor and a reverb", "The snare's EQ curve. Click to enlarge." %}

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/snare-4-eq-only.mp3", "EQ only: no compressor, no reverb" %}

**Compressor.** The important setting is the **attack**, at about **20 ms**. That is slow enough to let the crack through untouched before the compressor clamps down on what follows. The rest is a **3:1** ratio, a threshold near **-17 dB**, a **56 ms** release so it recovers before the next hit, and a little makeup gain.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/snare-compressor.webp", "Smack Snare's compressor: threshold -16.93 dB, ratio 3 to 1, knee 6 dB, attack 19.7 ms, release 56.3 ms and makeup 1.7 dB", "A slow attack keeps the crack. Click to enlarge." %}

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/snare-5-compressor.mp3", "With the compressor" %}

People reach for a compressor to even things out. Here it does the opposite. In these recordings the first 10 ms gets about 3 dB louder and the body behind it drops by about 4 dB, so the hit snaps. If you set the attack to 1 ms instead, you lose the crack and keep the thud.

**Reverb.** The size is **Large** but the decay is only **half a second**. That gives you the width of a big room without a tail that washes over the next beat. Wet is at **65%** with the dry signal still at full, and Damping near **50%** takes some shine off the echoes.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/snare-reverb.webp", "Smack Snare's reverb: Large size, 0.52 second decay, 48 percent damping, 65 percent wet and 100 percent dry", "A large room that stops quickly. Click to enlarge." %}

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/snare-6-reverb.mp3", "With the compressor and the reverb: the finished snare" %}

The order matters. With the reverb after the compressor, the room rings out on its own. Drag the reverb in front and the compressor starts pumping the room as well, which is a great effect when you want it and a messy one when you do not. The manual covers [tone and dynamics](/substansive/manual/#tone) and [width and space](/substansive/manual/#space).

## The hi-hat: open it with the wheel

Load **E14 Pedal Hats**. This is the simplest one, and the most fun.

Everything is off except **Noise**, at **0.6**. The filter is wide open. The amp envelope has an Attack of **1 ms**, a Decay of **93 ms**, no Sustain and a Release of **33 ms**. A high-pass in the EQ slot takes away the low end, and what is left is a tick.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/hat-closed.mp3", "Closed hats, wheel down" %}

A drummer opens a hat by lifting a foot, and the hit gets both louder and longer. So the mod wheel needs to move two things, and that is what the two modulation buses are for.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/hat-mod.webp", "Close-up of Pedal Hats' two modulation buses. Both sources are set to EG/programmable. MOD 1's destination is Noise and MOD 2's is EG, with both Mod Amt knobs fully up", "MOD 1 goes to Noise and MOD 2 goes to EG Time." %}

- **MOD 1** raises the **noise level**.
- **MOD 2** goes to **EG Time**, which stretches the decay and the release together.
- Both use **Constant On** as their source, with **Mod Wheel** depth at **100%**. Constant On is a steady value, so the wheel alone decides how much gets through. The manual explains [adding expression](/substansive/manual/#expression) this way.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/hat-wheel.webp", "Substansive's MOD 1 page with the source set to Constant On, the destination set to Noise and the Mod Wheel depth at 100 percent", "MOD 1's controller page. The wheel has full control and nothing else has any." %}

Here are eight hits as the wheel comes up.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/hat-wheel.mp3", "The wheel rising from closed to open" %}

In the beat at the top, the wheel jumps up for the last eighth note of bars 2 and 4. That is the whole trick to making a programmed hat part breathe.

## Put it together

This is the full loop, with three more sounds from the same set: **Tripwire Bass**, **Glass Relay** and **Orbit Keys**.

{% clip "/audio/blog/how-to-make-drum-sounds-on-a-synth/loop-full.mp3", "Six copies of one synth: drums, bass, melody and keys" %}

Every sound is Substansive with its own built-in effects. I programmed the parts in Logic at 120 BPM, one copy of the plug-in per track. All I did for this page was set the levels.

{% blogshot "/images/blog/how-to-make-drum-sounds-on-a-synth/thumper-kick.webp", "The whole Substansive panel with Thumper Kick loaded: every oscillator switched off, and only the feedback switch lit in the mixer", "The whole kick patch. Click to open it at full size." %}

Some things to try next:

- **A tom:** take the kick, raise the cutoff to about 100 Hz and stretch the filter envelope's decay to 150 ms.
- **A clap:** take the snare, turn off Osc 1 and shorten the hit.
- **A different snare per section:** the snare's pitch follows the keyboard, so play it a few keys higher in the chorus.
- **Movement without the wheel:** Substansive's sequencer has a modulation row, so it can accent single hats for you. The manual has [a hi-hat example](/substansive/manual/#performance) to copy.

## Play the beat live

Once you have drums you made yourself, it is a shame to leave them in a piano roll. A looper lets you play the kick, loop it, add the snare over that, and keep going until it is a song.

I build one of those too. [LOOM](/loom/) is a live looper for Mac and Windows with four instrument tracks, each of which can hold an AU or VST3 synth. You play the part, it loops, and you can put any of the plug-in's controls on a macro. There is a guide to [using plug-ins in a live looper](/blog/plugins-in-a-live-looper-mac/).

## Frequently asked questions

### Can you make drums on any synth?

You can on most subtractive synths. You need a noise source, a filter, and two envelopes: one for loudness and one for pitch or filter cutoff. For a filter kick, the filter also has to self-oscillate. If yours does not, use a sine or triangle oscillator and send an envelope to its pitch.

### What waveform should I use for a kick drum?

A sine, or the closest thing you have. A self-oscillating filter makes a nearly pure one. A triangle works well too, with the filter closed a little.

### Why does my synth kick sound weak?

Usually it is the pitch envelope. If the pitch does not fall fast enough, there is no knock. Try a filter or pitch decay between 30 and 60 ms, then add a little drive so the overtones reach small speakers.

### Should I compress a synth snare?

It helps. Use a slow attack, around 20 ms, so the crack gets through before the compressor pulls down the body. A fast attack does the reverse and dulls the hit. Put a short reverb after it to place the snare in a room.

### How do I make a synth kick sound more acoustic?

Modulate the filter cutoff with noise, by a very small amount. A clean sine kick has nothing above its low tone. Shaking the cutoff at random adds snap and a rattle like sympathetic snare wires, and it fades with the drum because it is part of the same sound.

### How do I make an open hi-hat on a synth?

Use the closed hat and lengthen the amp envelope's decay and release, with slightly more noise. If you put both on the mod wheel, one sound covers closed, half-open and open.

### Are the drum presets free?

Yes. Substansive is free, and Thumper Kick, Smack Snare and Pedal Hats are part of its factory sounds from version 1.1. You can use them in music you release.
