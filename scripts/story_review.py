# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Storyboard approval and additional samples for editorial review."""
from plan import check, save
from production import fingerprint

def samples(doc):
    frames = set()
    for index, shot in enumerate(doc['shots']):
        start, end = shot['start'], shot['end']
        if index:
            frames.update(range(max(0, start-4), min(doc['frames'], start+7)))
        action = shot.get('motion') or any(
            a.get('prop', 'none') != 'none' or a.get('vehicle', 'none') != 'none'
            or a.get('action') in ('walk', 'run', 'sit', 'write', 'wave', 'point')
            for a in shot['actors'])
        if action:
            for fraction in (.25, .5, .75):
                center = start + round((end-start-1)*fraction)
                frames.update(range(max(start, center-2), min(end, center+3)))
    return frames

def snapshot(folder, doc):
    from studio import breakdown
    inputs = ('story.json', 'source.wav', 'ambience.wav', 'transcript.srt')
    board = breakdown(dict(doc, qaFrames=sorted(samples(doc) | {s['start'] for s in doc['shots']})))
    for row, shot in zip(board['shots'], doc['shots']):
        row.update(caption=shot['caption'], cast=shot['actors'])
    return dict(board=board, characters=doc['characters'], subtitles=doc.get('subtitles', []),
                inputs={name:fingerprint(folder/name) for name in inputs if (folder/name).is_file()})

def review(folder, doc, command):
    import json
    storyboard = folder/'preproduction.json'
    approval = folder/'storyboard-approval.json'
    current = snapshot(folder, doc)
    if command == 'storyboard':
        save(storyboard,current)
        print(storyboard)
        return
    check(storyboard.is_file() and json.loads(storyboard.read_text()) == current,
          'Storyboard belum tersedia atau berubah. Jalankan storyboard dan tinjau ulang.')
    if command == 'approve-storyboard':
        save(approval, dict(storyboard=fingerprint(storyboard)))
        print(approval)
        return
    check(approval.is_file() and json.loads(approval.read_text()) == dict(storyboard=fingerprint(storyboard)),
          'Setujui storyboard melalui approve-storyboard sebelum QA.')
