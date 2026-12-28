# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import hashlib,json,re
from pathlib import Path
CAT=json.loads((Path(__file__).resolve().parents[1]/'references/evolution.json').read_text())

def ensure(ok,msg):
    if not ok:raise ValueError('Character DNA — '+msg)

def scale(ch):
    return CAT['ages'][ch['dna']['ageGroup']][0]

def resolve(ch,ids):
    d=ch['dna']
    ensure(isinstance(d,dict) and set(d)<=set('id seed ageGroup head cut outfit gear'.split()),'opsi tidak dikenal')
    key=d.get('id')
    ensure(isinstance(key,str) and re.fullmatch('[a-zA-Z0-9_-]{1,48}',key) and key not in ids,'id kosong, ganda atau tidak valid')
    ids.add(key)
    seed=d.setdefault('seed',0)
    ensure(type(seed) is int and 0<=seed<2**32,'seed')
    def pick(field,items):
        raw=hashlib.sha256(f'{key}/{seed}/{field}'.encode()).digest()
        return items[int.from_bytes(raw[:4],'big')%len(items)]
    age=d.setdefault('ageGroup','child')
    ensure(isinstance(age,str) and age in CAT['ages'] and 'role' not in ch,'gunakan ageGroup tanpa role')
    head=d.setdefault('head',{})
    ensure(isinstance(head,dict) and set(head)<={'shape','cheek','jaw'},'head')
    ensure(head.setdefault('shape','softAngular') in ('softAngular','round','square'),'shape')
    for k in ('jaw','cheek'):
        x=head.setdefault(k,pick(k,[.32,.48,.65,.78]))
        ensure(type(x) in (int,float) and 0<=x<=1,k)
    gear=d.setdefault('gear',[])
    ensure(isinstance(gear,list) and all(g in CAT['gear'] for g in gear) and len(set(gear))==len(gear),'gear')
    ensure(not ('hijab' in gear and 'cap' in gear),'pilih satu penutup kepala')
    default='tuft' if age=='baby' else pick('cut',CAT['cuts'][:8])
    ensure(d.setdefault('cut',ch.get('style',default)) in CAT['cuts'],'cut')
    outfit=d.setdefault('outfit',{})
    ensure(isinstance(outfit,dict) and set(outfit)<={'top','bottom','shoes'},'outfit')
    for k in ('top','bottom','shoes'):
        opts=CAT[k if k=='shoes' else k+'s']
        ensure(outfit.setdefault(k,pick(k,opts)) in opts,k)
    ch.setdefault('anatomy','soft' if age in ('baby','toddler') else 'balanced')
    ch.setdefault('hair','#DFD8CC' if age=='senior' else pick('hair',['#291D29','#402629','#56372B','#211C29']))
    ch.setdefault('shirt','#FFF5DE' if outfit['top']=='schoolUniform' else pick('shirt',['#168886','#D44D5D','#3569B5','#EC9234']))
    ch.setdefault('skin',pick('skin',['#F5AD78','#CA7951','#FFC48C','#A85C42']))
    ch.setdefault('iris',pick('iris',['#352030','#53312B','#205451']))
