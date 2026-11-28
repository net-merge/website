---
title: "How to use Wi-Fi and your phone's hotspot at the same time on a laptop"
description: "Home Wi-Fi too slow? Add your phone's mobile data on top of it. The one hardware catch, and how to set it up on Windows, macOS and Linux."
date: 2026-11-28
---

Your home Wi-Fi does 40 Mbit/s and your phone gets 80 Mbit/s on 5G. Why not use both? You can, but
there is one catch that trips up almost everyone first.

## The catch: one Wi-Fi card joins one network

A laptop's Wi-Fi card can join only one Wi-Fi network at a time. If you connect to your phone's hotspot
over Wi-Fi, the laptop leaves your home Wi-Fi. So "Wi-Fi plus hotspot" needs the phone on a second
path. You have three:

1. **USB tethering (best).** Connect the phone with a cable and turn on tethering. The phone shows up as
   a wired network adapter, and your Wi-Fi stays on your home network. The cable also charges the phone.
2. **A USB Wi-Fi adapter.** A small dongle gives the laptop a second Wi-Fi card. One card joins your home
   Wi-Fi, the other joins the phone's hotspot. Pick one your operating system supports without extra
   drivers.
3. **Ethernet for the home connection.** If your router is close, plug the laptop in with a cable and use
   the built-in Wi-Fi for the phone's hotspot.

## Turn on tethering on your phone

**Android:** plug the phone in, then open *Settings > Network & internet > Hotspot & tethering* and turn
on *USB tethering*. The exact path differs a little between brands.

**iPhone:** open *Settings > Personal Hotspot*, turn on *Allow Others to Join*, then plug the iPhone in.
Tap *Trust* if it asks.

Your computer now has two connections. Check it:

- **Windows:** *Settings > Network & internet* lists both, for example Wi-Fi and Ethernet 2.
- **macOS:** *System Settings > Network* shows Wi-Fi and iPhone USB.
- **Linux:** `ip -br addr` shows the new adapter, often `usb0` or `enx...`.

A Mac cannot use **Android** USB tethering by itself. The app TetherKit adds it; see
[Android and iPhone tethering on a Mac](/blog/mac-phone-tethering-plus-broadband).

## Make the computer use both

Having two connections is not enough: the system still sends everything over one of them (here is
[why](/blog/use-two-internet-connections-at-once)). You need software that spreads the traffic.

With [net-merge](/), which is free:

1. Install it with the one-line command from the [home page](/#install).
2. Start it. The icon turns green.
3. Open the menu. You see your Wi-Fi and your phone, each with its own speed, and the total.

Browsers, game launchers, cloud uploads, system updates and download managers now use both links.

## Look after your phone and your data plan

A phone sharing its connection works hard: the radio never rests and it gets warm. Some things help:

- **Use the cable.** USB tethering charges the phone and uses less power than a Wi-Fi hotspot.
- **Watch your data.** Part of everything you download now goes over mobile data. Quit net-merge or
  unplug the phone when you are done with the big download.
- **iPhone hotspots get extra care.** net-merge checks an iPhone for internet every 2 minutes instead of
  every 15 seconds, keeps small requests like mail checks on your other connection when that one is at
  least as fast, and has a *Cool Down Phone* option that holds a hard-working phone to 20 Mbit/s until it
  has rested.
- **Cap it.** Click the phone in the net-merge menu to limit it to, say, 10 Mbit/s, so it helps without
  eating your whole plan.

## What gets faster, and what does not

- **Faster:** web pages, Steam and other game downloads, Google Drive and other cloud uploads, Windows
  and macOS updates, download managers and torrents. All of these open many connections at once.
- **Not faster:** one single connection, for example one big file from one server, or one video call.
  It stays on one link. In Chrome, Edge or Brave you can turn on
  `chrome://flags/#enable-parallel-downloading` so a single download is split into parts and uses both.

## On the phone itself

Want the phone, not the laptop, to use Wi-Fi and mobile data together? That is a different setup:
[net-merge for Android](/#android) does it on the phone, no root needed.
