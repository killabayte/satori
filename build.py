"""Build the Russian offline demo from tracked sources. No dependencies."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def render():
    page = (ROOT / 'src/page.html').read_text(encoding='utf-8')
    for key, path in [('CORE', 'src/core.js'), ('VIEW', 'src/view.js'),
                      ('MENTOR', 'prompts/mentor.md'), ('PARENT', 'prompts/parent.md')]:
        text = (ROOT / path).read_text(encoding='utf-8')
        if key in {'MENTOR', 'PARENT'}:
            text = json.dumps(text, ensure_ascii=False).replace('<', r'\u003c')
        assert '</script' not in text.lower()
        marker = '{{' + key + '}}'
        assert page.count(marker) == 1
        page = page.replace(marker, text)
    return page


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('-o', '--output', type=Path, default=ROOT / 'Shisho.html')
    dest = parser.parse_args().output
    dest.write_text(render(), encoding='utf-8')
    print(dest)
