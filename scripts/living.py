# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
def validate(s,sites,cast,presets,msg):
    def require(ok,why):
        if not ok:raise ValueError(msg+'living — '+why)
    a=s['living'];world=s['world']
    require(world in presets and isinstance(a,dict),'gunakan lokasi World Builder')
    require(set(a)<=set('id reset props object change activity route npcs traffic nature'.split()),'opsi tidak dikenal')
    key=a.get('id',world)
    require(isinstance(key,str) and 0<len(key.strip())<=48,'id')
    for k in ['nature','traffic','reset']:
        require(type(a.get(k,False)) is bool,k+' boolean')
    old={} if a.get('reset') else sites.get(key,{})
    require(old.get('world',world)==world,'id dipakai lokasi berbeda')
    state={**old,**a,'world':world}
    sites[key]=state
    state['set']=s.get('set',old.get('set'))
    people=state.get('npcs',[])
    require(isinstance(people,list) and len(people)<=4 and all(x in ('vendor','student','pedestrian','resident') for x in people),'maksimal empat NPC')
    require(people.count('vendor')<=1 and ('vendor' not in people or world=='warung'),'pedagang khusus warung')
    require(not state.get('traffic') or (world in ('terminal','highway','city') and not s['actors'] and not people),'lalu lintas membutuhkan lajur kosong')
    require(not state.get('nature') or not presets[world]['indoor'],'alam di luar ruang')
    props=a.get('props',{})
    require(isinstance(props,dict) and set(props)<={'crate','plant'},'props')
    for p in props.values():
        require(isinstance(p,list) and len(p)==2 and all(type(v) in (int,float) for v in p) and .95<=abs(p[0])<=1.75 and -1<=p[1]<=1,'posisi properti')
    state['props']={**old.get('props',{}),**props}
    if len(state['props'])==2:
        (x,z),(u,v)=state['props'].values()
        require(abs(x-u)>.58 or abs(z-v)>.58,'properti bertumpuk')
    if 'object' in state:
        require(state['object'] in ('door','window','fridge','wardrobe'),'object')
        require(old.get('object',state['object'])==state['object'],'reset sebelum mengganti objek')
    if 'change' in a:require('object' in state and a['change'] in ('open','close'),'pilih objek dan open/close')
    if 'route' in a:require(a['route'] in ('path','avoid','stairs'),'route')
    if 'activity' in a:require(a['activity'] in ('sofa','eat','bed'),'activity')
    actions=set(a)&{'change','activity','route'}
    if actions:
        require(len(actions)==1 and len(s['actors'])==1 and 'motion' not in s,'satu aktor dan satu interaksi')
        actor=s['actors'][0]
        require(not actor.get('vehicle') and actor['prop']=='none' and not actor.get('umbrella'),'bebaskan tangan')
        expected={'sofa':'sit','eat':'sit','bed':'sleep'}.get(a.get('activity'),'idle')
        require(actor['action']==expected,'gunakan action '+expected)
        if 'change' in a or 'route' in a:
            require('role' not in cast[actor['name']],'gunakan skala default')
        if 'route' in a:require('object' not in state and not state['props'] and not s.get('set') and not old.get('set'),'gunakan koridor kosong')
