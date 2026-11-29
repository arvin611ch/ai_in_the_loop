"""Regenerate deployment/pages/index.html from app/index.html.

The two frontends differ only in API_BASE: the local Python server serves the
API from the same origin, while the GitHub Pages copy calls the hosted Worker.
Edit app/index.html, then run `python deployment/sync_pages.py`.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'app' / 'index.html'
TARGET = ROOT / 'deployment' / 'pages' / 'index.html'
LOCAL_API = "const API_BASE='';"
HOSTED_API = "const API_BASE='https://study-alignment-board-xiaoce.xiao-ce.chatgpt.site';"


def render():
    source = SOURCE.read_text(encoding='utf-8')
    if source.count(LOCAL_API) != 1:
        raise ValueError(f'{SOURCE} must contain {LOCAL_API!r} exactly once')
    return source.replace(LOCAL_API, HOSTED_API)


def main():
    TARGET.write_bytes(render().encode('utf-8'))
    print(f'Wrote {TARGET.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
