---
title: "How to use Wi-Fi and mobile data at the same time on Android (and iPhone)"
description: "Can you use mobile data and Wi-Fi at the same time? On Android, yes: Samsung's Download booster on some Galaxy phones, and a free app for every phone. Plus what iPhone's Wi-Fi Assist really does."
date: 2026-11-28
---

Your phone has Wi-Fi and 5G, but it only ever uses one. As soon as Wi-Fi connects, mobile data goes
quiet. Can you use mobile data and Wi-Fi at the same time, and combine their speed? On Android, yes. On
an iPhone, mostly no. Here is what works.

## Why your phone uses only one network

Android and iOS both treat Wi-Fi as the main network and mobile data as the backup. When Wi-Fi is
connected, apps go over Wi-Fi; mobile data only takes over when Wi-Fi drops or stops working.

Some settings sound like they combine the two, but they do not:

- **Android, *Mobile data always active*** (in Developer options) keeps mobile data connected in the
  background so the phone can switch faster when Wi-Fi drops. It does not use both at once.
- **iPhone, *Wi-Fi Assist*** (Settings > Mobile Data, or Cellular in the US, at the bottom) switches to mobile data when the
  Wi-Fi is poor. It moves you from one to the other; it does not add them up.

## Samsung: Download booster

Many Samsung Galaxy phones have **Download booster**. On models that have it, open *Settings >
Connections > More connection settings > Download booster* and turn it on.

It is limited: it only speeds up large file downloads (over 30 MB), not web pages or apps, and not every
Galaxy model has it. If your Wi-Fi is much faster than your mobile data, the phone may still use only the
faster one.

## Any Android phone: net-merge

[net-merge for Android](/#android) is a free, open source app that keeps Wi-Fi and mobile data both
connected and spreads your apps' connections across them. Faster networks get more connections, and a
network that loses internet stops getting any. No root, no account, and no server in between.

1. On your phone, download the APK from the [home page](/#android) (Android 8.0 or newer). It is not on
   the Play Store yet.
2. Open the downloaded file and install it. If Android asks, allow your browser to install apps.
3. Open net-merge, tap the power button and tap **OK** on the VPN prompt.

The prompt says VPN because Android only lets an app steer other apps' traffic through its VPN slot. Your
traffic stays on the phone and goes straight out over Wi-Fi and mobile data; nothing goes to a VPN
server. The app shows each network with its share of the traffic and its live speed, and you can cap one,
for example mobile data at 5 Mbit/s.

## What gets faster on the phone

Anything that opens several connections at once:

- **Web pages**, which load many images and files in parallel
- **Torrents**
- **Cloud backups**, like Google Photos or Google Drive uploading several files
- **Download manager apps** that split a file into parts, like ADM or 1DM
- **Speed tests in multi-connection mode**

What does not: a Play Store download, a single browser download, one video stream, games and video calls
mostly use one connection, so they stay on one network. They are never slower than that network alone.
And it keeps you online: if Wi-Fi drops, new connections simply go over mobile data.

## Before you turn it on

- **Mobile data counts against your plan.** While it runs, part of your traffic uses mobile data.
- **One VPN at a time.** Android allows only one VPN app, so net-merge cannot run next to another VPN.
- **It is in beta.** If something does not work, [tell us on GitHub](https://github.com/net-merge/android/issues).

## iPhone: what is possible

An iPhone cannot use Wi-Fi and mobile data together for normal apps. Wi-Fi Assist only switches between
them, and there is no net-merge app for iOS. The only way is a bonding VPN such as Speedify, which sends
your traffic through its servers and has a monthly data limit on the free plan; see
[Speedify vs net-merge](/blog/speedify-vs-net-merge).

## Use the phone's data on your laptop instead

Often the bigger win is the other way round: plug the phone into your laptop with USB tethering and let
the laptop use home Wi-Fi and the phone's mobile data together. That works with an iPhone too. See
[Wi-Fi and mobile hotspot at the same time on a laptop](/blog/use-wifi-and-mobile-hotspot-at-the-same-time).
