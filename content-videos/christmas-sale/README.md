# Christmas sale videos (Dec 2026)

Source for the sale-week chat videos. Run from this folder. Needs python3 with pillow, numpy, scipy, opencv-python, and ffmpeg. Fonts: Inter (system, /usr/share/fonts/opentype/inter/) and Noto Color Emoji; Instrument Serif TTFs are here.

| Video | Render | Sound |
|---|---|---|
| christmas-sale-chat-30s (Ada's DMs, sale) | `python3 anim.py` (chat text in `design.py` CHAT) | `python3 xsound.py` |
| which-website-chat (explainer chat) | `python3 anim_choose.py` (chat + cards in `choose_prelude.py`, card copy in `webtypes.py` CARDS) | `python3 chsound.py` |
| website-types (card version) | `python3 webtypes.py` | `python3 tsound.py` |

Before `anim_choose.py`, regenerate the helper: copy the part of `webtypes.py` before `CARDS=[` into `webtypes_parts.py`, swapping its first exec line for `from design_ns import *` and dropping the `BGA=` line. After changing CHAT in `choose_prelude.py`, rewrite `ch_who.json` (list of 'a'/'f' per message).

Mux: `ffmpeg -i xm_tmp.mp4 -i xm_audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out.mp4` (ch_/ty_ for the others).
No-music version (motion sounds only): run the sound script with `NOMUSIC=1`.

Prices (Dec 2026): Landing page ₦150,000 / Business website ₦300,000 / Online store ₦450,000 / Full store ₦650,000; 25% off Mon 14 to Sun 20 Dec, pay 50% to start.
