# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Optional offline eSpeak NG bridge. Run in an isolated process per utterance."""
import ctypes as C
import sys, json, os
from pathlib import Path

class Event(C.Structure):
    _fields_=[('kind',C.c_int),('uid',C.c_uint),('position',C.c_int),
              ('length',C.c_int),('ms',C.c_int),('sample',C.c_int),
              ('user',C.c_void_p),('phoneme',C.c_char*8)]

def main():
    import espeakng_loader as loader
    lib=C.CDLL(loader.get_library_path())
    rate=lib.espeak_Initialize(2,0,os.fsencode(Path(loader.get_data_path()).parent),1)
    if rate<=0:raise RuntimeError('eSpeak NG initialization failed')
    lib.espeak_ng_SetRandSeed(190)
    data=json.load(sys.stdin)
    chunks=[];phones=[]
    @C.CFUNCTYPE(C.c_int,C.POINTER(C.c_short),C.c_int,C.POINTER(Event))
    def collect(samples,n,events):
        if samples and n:chunks.append(C.string_at(samples,n*2))
        i=0
        while events and events[i].kind:
            e=events[i]
            if e.kind==7:phones.append([e.ms,e.phoneme.decode('ascii','ignore')])
            i+=1
        return 0
    lib.espeak_SetSynthCallback(collect)
    if lib.espeak_SetVoiceByName(data['voice'].encode()):raise ValueError('Voice tidak tersedia')
    for code,key in [(1,'speed'),(3,'pitch')]:
        if lib.espeak_SetParameter(code,data[key],0):raise ValueError(key)
    text=data['text'].encode('utf8')
    lib.espeak_Synth.argtypes=[C.c_char_p,C.c_size_t,C.c_uint,C.c_int,C.c_uint,C.c_uint,C.c_void_p,C.c_void_p]
    if lib.espeak_Synth(text,len(text)+1,0,1,0,1,None,None):raise ValueError('Sintesis gagal')
    lib.espeak_Terminate()
    sys.stdout.buffer.write((json.dumps([rate,phones])+'\n').encode()+b''.join(chunks))

if __name__=='__main__':main()
