# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json,re
from pathlib import Path
CAT=json.loads((Path(__file__).resolve().parents[1]/'references/world-pro.json').read_text())
ROOMS={'home':['living','bath','garage'],'school':['class','books','food']}
OUT={'road','field','river','play','fuel'}
def resolve(doc,write=False):
    sites={}
    for i,s in enumerate(doc['shots'],1):
        def check(ok,msg):
            if not ok:raise ValueError(f'Shot {i} worldPro — {msg}')
        check('siteState' not in s,'siteState dihitung otomatis')
        if 'worldPro' not in s:continue
        a=s['worldPro']
        check(isinstance(a,dict) and set(a)<=set('id place view seed floors roof sign accent door lamp awning fan traffic wind rain reset'.split()),'opsi tidak dikenal')
        check(s['world']=='studio' and not any(k in s for k in ('living','builder')),'gunakan world studio tanpa living atau builder')
        key=a.get('id')
        check(isinstance(key,str) and re.fullmatch(r'[A-Za-z0-9_-]{1,48}',key),'id')
        check(type(a.get('reset',False)) is bool,'reset')
        old={} if a.get('reset') else sites.get(key,{})
        place=a.get('place',old.get('place'))
        check(isinstance(place,str) and place in CAT['places'],'place wajib pada kunjungan pertama')
        title,color,kind=CAT['places'][place]
        base=dict(place=place,seed=1,floors=1,roof='tile',sign=title,accent=color)
        for k in base:
            check(k not in old or k not in a or a[k]==old[k],f'{k} berubah tanpa reset')
            base[k]=a.get(k,old.get(k,base[k]))
        check(type(base['seed']) is int and 0<=base['seed']<2**32,'seed')
        check(type(base['floors']) is int and 1<=base['floors']<=3,'floors')
        check(base['roof'] in ('flat','tile'),'roof')
        check(isinstance(base['sign'],str) and 0<len(base['sign'].strip())<=22,'sign')
        check(isinstance(base['accent'],str) and re.fullmatch('#[0-9a-fA-F]{6}',base['accent']),'accent')
        view=a.get('view',old.get('view','outside'))
        check(view=='outside' or (kind not in OUT and view in ROOMS.get(kind,[kind])),'ruangan tidak tersedia')
        if old and (old['view']=='outside')!=(view=='outside'):
            check(old['door'],'buka pintu sebelum melintasi ambang')
        for k in ('door','lamp','awning','fan'):
            check(type(a.get(k,False)) is bool,k)
            check(k not in a or kind not in OUT,'interaksi memerlukan bangunan')
            check(k!='fan' or k not in a or view!='outside','kipas hanya di dalam')
            check(k!='awning' or k not in a or view=='outside','kanopi hanya di luar')
            base[k]=a.get(k,old.get(k,False))
        fleet=a.get('traffic',old.get('traffic',[]))
        check(isinstance(fleet,list) and len(fleet)<=6 and all(v in CAT['vehicles'] for v in fleet),'traffic')
        check(not fleet or kind in ('road','fuel'),'traffic hanya di jalan atau SPBU')
        weather=s.get('weather',old.get('weather','clear'))
        check('rain' not in a or weather=='rain','rain memerlukan weather rain')
        rain=a.get('rain',old.get('rain',1) if old.get('weather')=='rain' else 1) if weather=='rain' else 0
        wind=a.get('wind',old.get('wind',0))
        for v,l,h in [(rain,0,1),(wind,-1,1)]:check(type(v) in (int,float) and l<=v<=h,'intensitas')
        frames=s['end']-s['start']
        phase=old.get('fanPhase',0)
        if old.get('fan'):phase+=6*(s['start']-old['lastFrame'])/30
        endPhase=phase+6*(frames-1)/30*(int(old.get('fan',False))+int(base['fan']))/2
        state=dict(base,fanPhase=endPhase,lastFrame=s['end']-1,view=view,kind=kind,traffic=fleet,weather=weather,time=s.get('time',old.get('time','noon')),rain=rain,wind=wind)
        if write:
            s['siteState']=dict(state,fanStart=phase,previous={k:old.get(k,False if k in ('fan','awning','door','lamp') else state[k]) for k in ('fan','awning','door','lamp','wind','rain')})
            s.update(time=state['time'],weather=weather)
        sites[key]=state
    return sites
