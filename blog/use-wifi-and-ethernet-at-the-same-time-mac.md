---
title: "How to use Wi-Fi and Ethernet (or your phone) at the same time on a Mac"
description: "Can a Mac use Wi-Fi and Ethernet at the same time? It connects to both but uses one. How to use both at once, and how to add an iPhone or Android phone over USB."
date: 2026-11-28
---

Your Mac is on Wi-Fi and you plug in an Ethernet cable, or your iPhone with a USB cable. macOS shows
both as connected, but a speed test still gives you the speed of one. This guide shows how to use Wi-Fi
and Ethernet (or Wi-Fi and your phone) at the same time on a Mac, so they add up.

## Can a Mac use Wi-Fi and Ethernet at the same time?

It connects to both, but uses one. macOS sends everything over the network at the top of its *service
order*: open *System Settings > Network*, click the *...* button under the list and choose *Set Service
Order*. Ethernet is usually above Wi-Fi, so Wi-Fi only takes over when the cable stops working.

Moving Wi-Fi to the top just swaps which one is used. macOS has no setting to use both at once, so you
need an app for that (below).

## Connect Wi-Fi and Ethernet

Plug in the cable. Most MacBooks need a USB-C Ethernet adapter. macOS keeps Wi-Fi connected too: both
appear in *System Settings > Network* with a green dot.

## Or use your phone over USB

A Mac has one Wi-Fi card, and it joins one network, so it cannot connect to two Wi-Fi networks at once.
Join your phone's hotspot over Wi-Fi and the Mac leaves your home Wi-Fi. With a USB cable, the phone
shows up as a separate network, Wi-Fi stays on your home network, and the phone charges.

(If your Mac is on Ethernet, joining the phone's hotspot over Wi-Fi works fine too.)

**iPhone, built in:**

1. Plug the iPhone into the Mac with a cable. If the iPhone asks, tap *Trust*.
2. On the iPhone, open *Settings > Personal Hotspot* and turn on *Allow Others to Join*.
3. On the Mac, an **iPhone USB** network appears in *System Settings > Network*.

**Android, needs TetherKit:** macOS cannot use Android USB tethering by itself. The app TetherKit adds
support for it.

1. Install and open TetherKit.
2. Plug the phone in and turn on *USB tethering* in the phone's settings (usually *Settings > Network &
   internet > Hotspot & tethering*).
3. Click **Apply** in TetherKit. A new network appears in *System Settings > Network*.

Old guides point to HoRNDIS, a driver that is no longer maintained and does not work on Apple silicon
Macs.

## Use both at once with net-merge

[net-merge](/) is a free, open source menu bar app that sends each new connection over one of your
working networks, faster ones getting more. It runs on your Mac only: no account, no server, no VPN.

1. Open Terminal and paste the install command:
   ```sh
   curl -fsSL https://raw.githubusercontent.com/net-merge/net-merge/main/install.sh | sh
   ```
2. Start net-merge. Its icon appears in the menu bar, with the current speed beside it.
3. Click the icon. You see each network (Wi-Fi, Ethernet, iPhone USB) with its own speed, and the total.

With an **Android** phone, start net-merge first and connect the phone after. macOS drops the TetherKit
connection each time net-merge starts or quits; pausing and resuming is safe. If the phone disappears,
click **Apply** in TetherKit again. An iPhone is not affected.

To start net-merge at sign-in, run `sudo net-merge install` once, then tick *Start at Sign-In* in the
menu.

## Be kind to the phone and your data plan

- **Mobile data is used.** Part of everything you download goes over the phone. Quit net-merge or unplug
  the phone when the big download is done.
- **iPhone hotspots rest more.** net-merge checks an iPhone for internet every 2 minutes instead of every
  15 seconds, and keeps small requests (mail checks, chat messages) on your other connection when that
  one is at least as fast.
- **Cool Down Phone** in the menu holds a hard-working phone to 20 Mbit/s after 3 minutes, until it has
  rested. Off unless you tick it.
- **Cap it.** Click the phone in the menu and pick a limit, for example 10 Mbit/s.

## What gets faster

Safari and Chrome loading pages, App Store and macOS updates, Steam, iCloud and Google Drive uploads,
download managers and torrents all open many connections and use both networks. One single connection,
like one big file from one server, stays on one network. In Chrome or Brave, turn on
`chrome://flags/#enable-parallel-downloading` to split downloads into parts.

## Troubleshooting

**"net-merge can't be opened because Apple cannot check it".** It is not code-signed yet. Run
`xattr -d com.apple.quarantine net-merge` on the downloaded file, or install with the command above.

**A network is not in the menu.** Run `net-merge list` in Terminal. It lists every network and why one is
skipped.

Using Windows or Linux? See [how to combine two internet connections](/blog/combine-two-internet-connections).
