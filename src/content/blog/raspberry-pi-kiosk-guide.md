---
titleKo: "라즈베리파이로 매장용 키오스크 만들기 — 소상공인을 위한 DIY 가이드"
titleEn: "Building a Store Kiosk with Raspberry Pi — A DIY Guide for Small Businesses"
descriptionKo: "라즈베리파이, 터치스크린, 그리고 약간의 Python으로 소상공인을 위한 저비용 키오스크를 구축하는 과정을 공유합니다."
descriptionEn: "How to build a low-cost kiosk for small businesses using Raspberry Pi, a touchscreen, and some Python."
category: "maker"
date: 2025-02-01
tags: ["raspberry-pi", "kiosk", "hardware"]
---

## Why Build Your Own?

Commercial kiosk systems cost ₩1,000,000+ and lock you into proprietary
software. For a small café or bakery, that's overkill.

A Raspberry Pi kiosk costs about ₩150,000 in parts and gives you full
control over the software.

## Parts List

| Component | Model | Approx. Cost |
|-----------|-------|-------------|
| Board | Raspberry Pi 4 (4GB) | ₩65,000 |
| Screen | 7" Touchscreen (official) | ₩45,000 |
| Power | USB-C 5V/3A adapter | ₩8,000 |
| Case | 3D-printed or acrylic | ₩10,000 |
| Storage | 32GB microSD | ₩8,000 |
| Misc | cables, mounting | ₩14,000 |
| **Total** | | **~₩150,000** |

## Software Stack

- **OS**: Raspberry Pi OS Lite (no desktop needed)
- **Display server**: Wayland + cage (a minimal kiosk compositor)
- **App**: A local web app served via Python Flask
- **Frontend**: Vanilla HTML/CSS/JS — no build step, easy to maintain

## The Kiosk Mode Trick

The key is `cage`, a Wayland kiosk compositor. It runs *one* app in
fullscreen, no window decorations, no escape. Perfect for a kiosk:

```bash
# Install cage
sudo apt install cage

# Set it as the default session
# /home/pi/.bash_profile:
if [ -z "$DISPLAY" ] && [ "$(tty)" = "/dev/tty1" ]; then
  cage -- python3 /opt/kiosk/app.py
fi
```

## Touchscreen Calibration

The official 7" touchscreen works out of the box, but you may need to
rotate the display:

```bash
# /boot/firmware/config.txt
lcd_rotate=2  # 180-degree rotation
```

## What I Learned

1. **Keep it simple.** No React, no build tools. A single HTML file is
   easier to debug at 2am when the kiosk freezes.

2. **Add a watchdog.** A cron job that restarts the app if it crashes:

   ```bash
   */1 * * * * pgrep -f "app.py" || systemctl restart kiosk
   ```

3. **Plan for power loss.** mount the SD card read-only where possible,
   and use `overlayfs` for the writable layer. SD cards die fast under
   write-heavy workloads.

## Next Steps

In a future post, I'll cover adding a **payment module** (NFC card reader)
and connecting the kiosk to an inventory management backend.
