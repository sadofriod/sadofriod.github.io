# Sleep timer for Spotify and Apple Music

Canonical URL: https://blog.ashesborn.cloud/nightmark

A sleep timer normally stops playback after a fixed number of minutes. Nightmark stops it when the room goes quiet instead: it listens for stillness on your iPhone, then runs a Shortcut that pauses whatever is playing and turns on Sleep Focus. Spotify, Apple Music and podcasts all behave the same way, because the pause comes from iOS, not from inside each app.

## Set a sleep timer in Spotify

1. **For podcasts:** open the podcast player screen, tap the timer icon, and pick 5, 10, 15, 30, 45 minutes, or End of episode.
2. **For music:** open the Now Playing screen, tap the three-dot menu in the top corner, and choose Sleep timer.
3. **Connected devices:** since 2025, Spotify also lets you stop playback on a connected speaker or device from your phone using the same timer menu.

Spotify's timer stops at a fixed time — it does not know whether you are asleep.

## Apple Music has no sleep timer on iPhone

Apple Music on iOS has no built-in sleep timer inside the app. To stop Apple Music after a countdown on iPhone, use Apple's Clock app:

1. Open **Clock** and switch to the **Timers** tab.
2. Tap **When Timer Ends**, scroll to the bottom, and choose **Stop Playing**.
3. Set your duration and tap Start.

The Clock app's Stop Playing is a fixed timer too: it stops the device's audio at the minute you chose, asleep or not.

## Why fixed timers fail

You do not fall asleep at the same minute every night. Some evenings you drift off in ten minutes; other nights take forty minutes of tossing before the room settles.

Pick a short countdown and the audio cuts out while you are still awake, forcing you to pick up a bright screen and restart the queue. Pick a safe long countdown and your queue plays into an empty room for hours.

A hard timer cutoff also erases your place. In the morning you are left scrubbing backward through a podcast or audiobook trying to guess the last sentence you remember hearing.

## How Nightmark decides

- **Local loudness window:** Nightmark only listens inside your 60-minute bedtime window. It measures room loudness every 200 ms, spends the first 3 minutes learning your room's baseline noise floor, and waits for 6 consecutive minutes below that floor before treating the room as quiet.
- **Shortcuts handoff:** once the room stays quiet, Nightmark fires a local notification. An iOS 27 "When Notification Received" automation runs your Shortcut: `Play/Pause → Set Volume 0% → Set Focus Sleep → On`.
- **Morning bookmark:** Nightmark saves the timestamp when playback stopped and gives you one-tap 30-second, 1-minute, or 3-minute rewind options in the morning.

What Nightmark does not do:

- Nightmark does not record audio. Loudness is computed in memory and discarded.
- Apple does not let any app pause another app. The pause is performed by Shortcuts, which you install once.
- Nightmark is not a medical device and does not measure sleep stages.

## What you install

1. Install Nightmark from TestFlight on your iPhone.
2. Install the 6-action Nightmark Shortcut provided inside the app.
3. In Apple's Shortcuts app, enable `Allow Running When Locked` and turn off `Confirm Before Run` on that automation.
4. Tap the Nightmark watch complication before bed to arm your bedtime window.

## On Apple Watch

- **One-tap start:** launch a bedtime listening session straight from your watch face complication without picking up your phone.
- **Double Tap mute:** pinch twice with your fingers while audio is playing to mute playback immediately.
- **Silent wrist wake:** wake up to gentle wrist haptics in the morning with no speaker alarm.

## Pricing

$19.99 a year, 7-day trial. One subscription covers the iPhone app and the Watch app.

Nightmark is free while in TestFlight beta while we finalize the Shortcuts handoff and Watch companion behavior.

## Frequently asked

### Does Spotify have a built-in sleep timer?

Yes, Spotify has a built-in sleep timer for both podcasts and music. On a podcast screen, tap the moon or timer icon to pick a duration or end of episode; for music, tap the three-dot menu on the Now Playing screen. Both options still stop after a fixed countdown rather than when you fall asleep.

### Can an iPhone app pause Spotify automatically?

No, iOS does not allow one third-party app to pause another app's playback directly. Apple restricts playback control across apps to the system and Shortcuts. Nightmark detects when your room has gone quiet and sends a local trigger so your Shortcuts automation runs the system Play/Pause action at the right moment.

### Does this work with Audible, Overcast or YouTube?

Yes, Nightmark works with any app that routes audio through the system Now Playing controls, including Audible, Overcast, Pocket Casts, Apple Podcasts, Spotify, Apple Music, and YouTube. Because the pause is performed by Apple Shortcuts at the iOS media control layer, every audio app responds to the same handoff.

### Does it record my room?

No, Nightmark never records, saves, or uploads audio from your microphone. It calculates short loudness readings in memory every 200 ms, compares them against your room's baseline noise floor, and immediately discards each sample. Listening only runs during your scheduled bedtime window before playback stops.

### What if the Shortcut does not run?

If Nightmark does not receive a completion receipt from Shortcuts within 8 seconds, it switches to a fallback state and shows a manual mute button. Because Shortcuts automations depend on your iOS automation settings, Nightmark does not guarantee every handoff succeeds and surfaces the fallback control immediately.

---

[Join the TestFlight list](mailto:justlikeashes@gmail.com?subject=Nightmark%20TestFlight)
