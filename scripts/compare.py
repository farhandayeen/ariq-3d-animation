# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Compare matching QA frames and save paired contact sheets without extra dependencies."""
import argparse
from pathlib import Path
from ariq import load, montage, digest, save

def compare(before, after, strict):
    a,b=[load(p/'timeline.json') for p in (before,after)]
    if a['qaFrames']!=b['qaFrames'] or a['frames']!=b['frames'] or a['shots']!=b['shots']:
        raise SystemExit('Timeline tidak cocok')
    changed=[]
    pairs=[]
    for i in a['qaFrames']:
        x,y=[folder/'qa'/f'{i:08}.jpg' for folder in (before,after)]
        if digest(x)!=digest(y):changed.append(i)
        pairs.extend([x,y])
    for j in range(0,len(pairs),36):
        montage(pairs[j:j+36],after/f'compare-{j//36:03}.jpg')
    result=dict(samples=len(pairs)//2,changed=changed)
    save(after/'compare.json',result)
    print(result)
    if strict and changed:raise SystemExit('Regresi visual')

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('before',type=Path)
    p.add_argument('after',type=Path)
    p.add_argument('--strict',action='store_true')
    args=p.parse_args()
    compare(args.before,args.after,args.strict)
