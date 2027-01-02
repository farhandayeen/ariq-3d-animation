# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Generate Earshot effects and mix them against the locked 30 fps timeline."""
import array
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from dialogue import RATE, STEP, ff, levels, pcm, waveout
from plan import check, save


def validate(spec, frames):
    check(isinstance(spec, dict) and set(spec) == {'sounds', 'cues'}, 'sfx perlu sounds dan cues')
    sounds, cues = spec['sounds'], spec['cues']
    check(isinstance(sounds, list) and 0 < len(sounds) <= 128, 'sfx perlu 1–128 efek')
    check(isinstance(cues, list) and 0 < len(cues) <= 2048, 'sfx perlu 1–2048 cue')
    names = set()
    for sound in sounds:
        check(isinstance(sound, dict) and set(sound) <= {'name', 'sound', 'seed', 'dur', 'events', 'loop'},
              'Opsi suara Earshot tidak dikenal')
        name, design = sound.get('name'), sound.get('sound')
        check(isinstance(name, str) and re.fullmatch('[a-z0-9][a-z0-9_-]{0,47}', name) and name not in names,
              'Nama efek harus unik dan menggunakan huruf kecil, angka, tanda hubung atau garis bawah')
        check(isinstance(design, str) and re.fullmatch('[a-zA-Z0-9_/-]+', design)
              and '/' in design and not design.startswith('/'), 'Pilih ID katalog Earshot')
        for key, lo, hi in [('seed', 0, 2**31-1), ('events', 1, 60)]:
            if key in sound:
                check(type(sound[key]) is int and lo <= sound[key] <= hi, 'sfx ' + key)
        if 'dur' in sound:
            check(type(sound['dur']) in (float, int) and .01 <= sound['dur'] <= 60, 'sfx dur 0,01–60 detik')
        check(type(sound.get('loop', False)) is bool, 'sfx loop harus boolean')
        names.add(name)
    for cue in cues:
        check(isinstance(cue, dict) and set(cue) <= {'sound', 'frame', 'end', 'gainDb'}, 'Opsi cue sfx tidak dikenal')
        name, start = cue.get('sound'), cue.get('frame')
        end, gain = cue.get('end', frames), cue.get('gainDb', -18)
        check(isinstance(name, str) and name in names, 'Cue merujuk efek yang belum ditentukan')
        check(type(start) is int and type(end) is int and 0 <= start < end <= frames, 'Cue sfx di luar timeline')
        check(type(gain) in (int, float) and -60 <= gain <= -6, 'gainDb sfx harus -60 sampai -6')


def prepare(doc, folder):
    executable = shutil.which(os.environ.get('ARIQ_EARSHOT', 'earshot'))
    check(executable, 'Earshot belum terpasang. Lihat references/earshot.md')
    spec = doc['sfx']
    frames = doc['frames']
    length = frames * STEP
    with tempfile.TemporaryDirectory(dir=folder) as work:
        root = Path(work)
        bank = root / 'bank'
        source = root / 'earshot.json'
        save(source, {'sounds': [dict({'seed': 0}, **sound) for sound in spec['sounds']]})
        version = subprocess.check_output([executable, '--version'], text=True, timeout=20).strip()
        subprocess.run([executable, 'make', '--spec', str(source), '-o', str(bank), '--format', 'wav'],
                       check=True, timeout=300)
        manifest = json.loads((bank / 'manifest.json').read_text())
        catalogue = {sound['name']: sound for sound in manifest['sounds']}
        clips = {}
        for asset in spec['sounds']:
            name = asset['name']
            entry = catalogue.get(name, {})
            check(entry.get('ok') is True and entry.get('file') == f'{name}.wav'
                  and entry.get('sound') == asset['sound'], 'Earshot tidak menghasilkan efek bersih: ' + name)
            clips[name] = pcm(ff('-i', bank / (name + '.wav'), '-ac', 2, '-ar', RATE, '-f', 's16le', '-'))
            check(clips[name], 'Efek Earshot kosong: ' + name)

        effects = array.array('f', [0]) * (2 * length)
        for cue in spec['cues']:
            start = cue['frame'] * STEP
            end = cue.get('end', frames) * STEP
            clip = clips[cue['sound']]
            count = min(len(clip) // 2, end - start)
            gain = 10 ** (cue.get('gainDb', -18) / 20)
            fade = min(240, count)
            for sample in range(count):
                tail = min(1, (count - 1 - sample) / max(1, fade))
                idx, dest = 2 * sample, 2 * (start + sample)
                for channel in (0, 1):
                    effects[dest + channel] += clip[idx + channel] * gain * tail

        primary = folder / ('mix.wav' if 'audioSync' in doc else 'source.wav')
        dry = folder / ('dialogue.wav' if 'audioSync' in doc else 'source.wav')
        main = pcm(ff('-i', primary, '-ac', 2, '-ar', RATE, '-f', 's16le', '-t', f'{frames/30:.9f}', '-')) if primary.exists() else array.array('h')
        dialogue = pcm(ff('-i', dry, '-ac', 1, '-ar', RATE, '-f', 's16le', '-t', f'{frames/30:.9f}', '-')) if dry.exists() else array.array('h')
        main.extend(array.array('h', [0]) * max(0, 2 * length - len(main)))
        activity = levels(dialogue, frames)
        stem, mix = array.array('h'), array.array('h')
        volume = 1.
        for sample in range(length):
            target = .36 if activity[sample // STEP] >= 128 else 1.
            volume += (target - volume) / (576 if target < volume else 8640)
            for channel in (0, 1):
                idx = 2 * sample + channel
                effect = round(effects[idx] * volume)
                # Reduce the effect at peaks while preserving the original voice sample.
                effect = min(32767,32767 - main[idx],max(-32768,-32768 - main[idx],effect))
                stem.append(effect)
                mix.append(main[idx] + effect)

        save(root / 'sfx-report.json', dict(tool=version, frames=frames, sampleRate=RATE,
             effectsPeak=max(map(abs, stem)), mixPeak=max(map(abs, mix)), catalogue=manifest,
             cues=spec['cues']))
        waveout(root / 'sfx.wav', stem, 2)
        waveout(root / 'soundtrack.wav', mix, 2)
        for name in ('sfx.wav', 'soundtrack.wav', 'sfx-report.json'):
            (root / name).replace(folder / name)
