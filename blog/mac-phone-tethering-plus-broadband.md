---
title: "Use your phone's USB tethering and home broadband together on a Mac"
description: "A Mac uses one network at a time. How to connect an iPhone or Android phone over USB next to Wi-Fi or Ethernet, and make macOS use both at once."
date: 2026-11-28
---

Your Mac is on home Wi-Fi, your phone has fast mobile data, and you have a USB cable. You can use both
at the same time, and with an iPhone you do not need to install any driver. This guide covers iPhone and
Android, and how to make macOS actually use both.

## Why the cable, not the hotspot over Wi-Fi

A Mac has one Wi-Fi card, and it joins one network. Join your phone's hotspot over Wi-Fi and the Mac
leaves your home Wi-Fi. With a USB cable, the phone shows up as a separate network, so Wi-Fi stays on
your home network. The cable also keeps the phone charged.

(If your Mac is on Ethernet instead, joining the phone's hotspot over Wi-Fi works fine too.)

## iPhone: built in

1. Plug the iPhone into the Mac with a cable. If the iPhone asks, tap *Trust*.
2. On the iPhone, open *Settings > Personal Hotspot* and turn on *Allow Others to Join*.
3. On the Mac, open *System Settings > Network*. An **iPhone USB** service appears, connected.

## Android: needs TetherKit

macOS cannot use Android USB tethering by itself. The app TetherKit adds support for it.

1. Install and open TetherKit.
2. Plug the phone in and turn on *USB tethering* in the phone's settings (usually *Settings > Network &
   internet > Hotspot & tethering*).
3. Click **Apply** in TetherKit. A new network appears in *System Settings > Network*.

Old guides point to HoRNDIS, a driver that is no longer maintained and does not work on Apple silicon Macs.

## macOS still uses only one of them

Both networks are now connected, but macOS sends everything over the one at the top of its *service
order*: open *System Settings > Network*, click the *...* button under the list and choose *Set Service
Order*. The second network only takes over when the first one stops working.

Moving the phone to the top just swaps which one is used. macOS has no setting to use both at once.

## Use both with net-merge

[net-merge](/) is a free, open source menu bar app that sends each new connection over one of your
working networks, faster ones getting more. It runs on your Mac only: no account, no server, no VPN.

1. Open Terminal and paste the install command:
   ```sh
   curl -fsSL https://raw.githubusercontent.com/net-merge/net-merge/main/install.sh | sh
   ```
2. Start net-merge. Its icon appears in the menu bar, with the current speed beside it.
3. Click the icon. You see Wi-Fi and your phone, each with its own speed, and the total.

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

**The phone is not in the menu.** Run `net-merge list` in Terminal. It lists every network and why
one is skipped.

Using Windows or Linux? See [Wi-Fi and a phone hotspot together](/blog/wifi-and-phone-hotspot-together).
