# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Run on the completed Studio demo. Check the midpoint of each effect."""
import json
from pathlib import Path
import subprocess, sys, tempfile

root = Path(__file__).resolve().parents[1]
base = Path(sys.argv[1]).resolve()
doc = json.loads((base/'timeline.json').read_text())
frames = [s['start'] + round((s['transition']['frames']-1)/2)
          if 'transition' in s else (s['start']+s['end'])//2
          for s in reversed(doc['shots'])]
doc['qaFrames'] = frames
with tempfile.TemporaryDirectory() as tmp:
    work = Path(tmp)
    (work/'timeline.json').write_text(json.dumps(doc))
    subprocess.run(['node',root/'scripts/browser.cjs',work,'qa','360'],check=True)
    for i in frames:
        name = f'qa/{i:08d}.jpg'
        if (work/name).read_bytes() != (base/name).read_bytes():
            raise ValueError(f'Frame {i} berbeda')
print(f'{len(frames)} gambar identik dalam urutan terbalik')
