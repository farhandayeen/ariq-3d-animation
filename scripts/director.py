# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Resolve shot intent separately from editable story settings."""
from math import isfinite

MOVES=('auto','static','push','pull','arc','crane','tilt','track','pan','dollyZoom')
SIZES=('auto','establish','full','medium','close','two')
BEATS=('auto','reveal','dialogue','reaction','tension','action','resolve')

def resolve(s):
    d=s['director']
    actors=s['actors']
    pair=len(actors)==2
    first=actors[0] if actors else {}
    moving=s.get('motion') or s.get('living',{}).get('route') or first.get('vehicle') or first.get('action') in ('walk','run','sprint','jog')
    rest=first.get('action') in ('sleep','lie')
    beat=d.get('beat','auto')
    if beat=='auto':
        if not actors:beat='reveal'
        elif moving or rest:beat='action'
        elif pair or s.get('caption') or first.get('action') in ('talk','chat'):beat='dialogue'
        elif first.get('expression') or first.get('pose') in (3,10,11,22,24):beat='reaction'
        else:beat='resolve'
    size=d.get('size','auto')
    if size=='auto':
        if not actors:size='establish'
        elif rest or moving:size='two' if pair else 'full'
        elif beat=='reaction':size='close'
        elif beat=='dialogue':size='two' if pair and 'target' not in d else 'medium'
        elif beat=='tension':size='medium'
        else:size='two' if pair else 'full'
    move=d.get('move','auto')
    if move=='auto':
        move={'reveal':'crane','dialogue':'static','reaction':'push','tension':'dollyZoom',
              'action':'track' if moving else 'static','resolve':'pull'}[beat]
    target=d.get('target',s.get('speaker') or first.get('name'))
    return dict(beat=beat,move=move,size=size,target=target,
                angle=d.get('angle','eye'),ease=d.get('ease','smooth'),
                power=d.get('power',1),side=d.get('side','right'),fov=d.get('fov',32),
                margin=d.get('margin',.11 if s.get('caption') or s.get('demoLabel') else .065),hold=d.get('hold',0))

def validate(d,s,previous,msg):
    def require(ok,text):
        if not ok:raise ValueError(msg+'director — '+text)
    require(isinstance(d,dict),'perlu objek')
    enums=dict(move=MOVES,size=SIZES,beat=BEATS,angle=('eye','low','high','overhead'),
               ease=('linear','smooth','in','out'),side=('left','right'))
    ranges=dict(power=(.1,1.5),fov=(24,52),margin=(.03,.15),hold=(0,.4))
    require(set(d)<=set(enums)|set(ranges)|{'target','resetAxis'},'opsi tidak dikenal')
    for k,v in enums.items():
        if k in d:require(d[k] in v,k+' tidak dikenal')
    for k,(lo,hi) in ranges.items():
        if k in d:require(type(d[k]) in (int,float) and isfinite(d[k]) and lo<=d[k]<=hi,f'{k} harus {lo}–{hi}')
    require(type(d.get('resetAxis',False)) is bool,'resetAxis boolean')
    names=[a['name'] for a in s['actors']]
    if 'target' in d:require(d['target'] in names,'target harus hadir')
    spec=resolve(s)
    if not names:require(spec['size']=='establish' and spec['move']!='track','shot kosong memerlukan establish tanpa track')
    if spec['size']=='two':require(len(names)==2,'two membutuhkan dua pemeran')
    if spec['size'] in ('medium','close'):
        require(not s.get('motion') and not s.get('living',{}).get('route') and
                all(not a.get('vehicle') and a['action'] not in ('sleep','lie') for a in s['actors']),
                'gunakan full atau two untuk gerak terkunci, kendaraan atau kasur')
    if len(names)==2 and previous and previous.get('world')==s['world'] and 'director' in previous and not d.get('resetAxis'):
        prior=[a['name'] for a in previous['actors']]
        require(prior!=names[::-1],'pertahankan urutan aktor atau gunakan resetAxis')
