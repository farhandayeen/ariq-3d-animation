# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Run after studio on examples/atmosphere.json. Compare QA midpoints in reverse."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

project = Path(sys.argv[1]).resolve()
root = Path(__file__).resolve().parents[1]
doc = json.loads((project / 'timeline.json').read_text())
frames = [(s['start'] + s['end']) // 2 for s in reversed(doc['shots'])]
doc['qaFrames'] = frames
with tempfile.TemporaryDirectory() as folder:
    work = Path(folder)
    (work / 'timeline.json').write_text(json.dumps(doc))
    subprocess.run(['node', root / 'scripts/browser.cjs', work, 'qa', '360'], check=True)
    for frame in frames:
        name = f'qa/{frame:08d}.jpg'
        if (project / name).read_bytes() != (work / name).read_bytes():
            raise ValueError(f'Gambar berbeda pada frame {frame}')
print(f'{len(frames)} gambar identik dalam urutan terbalik')
