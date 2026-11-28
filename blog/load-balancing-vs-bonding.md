---
title: "Load balancing vs bonding: can you combine two internet connections into one?"
description: "Why combining two internet connections does not speed up one download, what load balancing and bonding (Speedify, Peplink) each do, and which one you need."
date: 2026-11-28
---

You added a second internet connection, ran a speed test, and got a big number. Then you downloaded one
large file and it crawled along at the speed of one link. Nothing is broken: you are seeing the
difference between **load balancing** and **bonding**.

So can you combine two internet connections into one? Yes, but only bonding does it for a single
download, and bonding needs a server in the middle. Here is how each works.

## Connections, not bytes

Almost everything on the internet runs over TCP connections. A connection goes from one IP address on
your side to one IP address on the server. That matters, because each of your links has its own IP
address:

- Your Wi-Fi gets one public address from your home provider.
- Your phone's mobile data gets another from your mobile carrier.

A server sees a connection from one of those addresses and answers to it. If you sent half of a
connection's packets from the other address, the server would not recognise them. So a single, normal
connection can only ever use one link.

## Load balancing: each connection picks a link

Load balancing gives each new connection to one of your links. The first goes over Wi-Fi, the second over
the phone, the third over Wi-Fi, and so on, with faster links getting more of them.

Most of what you do opens many connections at once:

| Activity | Connections | Gets faster with load balancing? |
|---|---|---|
| Loading a web page | 10 to 100 | Yes |
| Steam, Epic, Battle.net downloads | many | Yes |
| Windows and macOS updates | many | Yes |
| Google Drive, OneDrive, Dropbox uploads | several | Yes |
| Torrents | dozens | Yes |
| IDM, aria2 and other download managers | 8 to 32 per file | Yes |
| One file from one server, plain browser download | 1 | No |
| A video call | 1 or 2 | No, but it keeps the call off a busy link |
| A game's ping | 1 | No |

What load balancing costs: very little. Your traffic goes straight from each link to the internet, as
it always did. There is no server in the middle, no extra delay, no subscription and no data limit. If a
link loses internet, new connections simply go to the others.

## Bonding: merge two internet connections into one

Bonding cuts a single connection into packets, sends them over all your links, and puts them back
together on the other side. Because the server must see one address, "the other side" cannot be the
website. It has to be a bonding server that you rent or that a company runs. All your traffic goes
through it, like a VPN, and leaves to the internet from its address.

What bonding costs:

- **A server.** Either a paid service (Speedify, Peplink SpeedFusion) or a VPS you run yourself
  (OpenMPTCProuter).
- **Extra delay.** Every packet takes a detour through the bonding server.
- **Trust.** Everything you do online passes through someone else's machine.
- **Money or data limits.** Bonding services have plans with monthly limits or monthly fees.

What you get: even a single connection uses all your links. One big download from one server, or one
upload stream, can approach the sum of your links. Some bonding services can also keep a single video
call alive when one link drops.

## What about MPTCP?

Multipath TCP lets one connection use several links without a middle server, but both ends must support
it. Linux has it since kernel 5.6 and Apple uses it for Siri and some of its own services, but almost no
websites accept it. In practice, MPTCP for normal browsing still means a bonding server.

## Which one do you need?

Ask what you actually do that feels slow:

- **Big game downloads, updates, browsing, cloud backups, torrents:** load balancing. Free, no middleman.
- **One huge file from one server:** first try splitting it. In Chrome, Edge or Brave turn on
  `chrome://flags/#enable-parallel-downloading`, or use a download manager such as `aria2c -x 8 -s 8`.
  Most large download sites allow it, and then load balancing speeds it up too.
- **Live streaming from one encoder, or calls that must survive a link dropping:** bonding.

## Load balancing with net-merge

[net-merge](/) is a free, open source load balancer for your computer, on Windows, macOS and Linux. It
sends each new connection, TCP or UDP, IPv4 or IPv6, over one of your working links, and gives faster
links more. A link without internet gets nothing until it works again.

1. Connect your second link: Ethernet, a phone with USB tethering, or a second Wi-Fi card.
2. Install net-merge with the one-line command from the [home page](/#install).
3. Start it. The tray menu shows each link's speed and the total.

In a test with Wi-Fi, an Android USB tether and an iPhone hotspot, nine downloads at once reached 232 to
303 Mbit/s, where the fastest link alone gave about 121 Mbit/s.

If you think you need bonding, compare the costs first: [Speedify vs net-merge](/blog/speedify-vs-net-merge)
puts them side by side.
