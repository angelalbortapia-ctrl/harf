import sys;from kit import *
import importlib
MO={}
for m in('gente','cosas','cosas2','cosas3','cosas4'):
  try:MO.update(importlib.import_module(m).G)
  except ModuleNotFoundError as e:
    if e.name!=m:raise
OP={}
try:
  import cosas;OP.update(cosas.OP)
  import cosas2;OP.update(cosas2.OP)
  import cosas3;OP.update(cosas3.OP)
  import cosas4;OP.update(cosas4.OP)
except ImportError:pass
if __name__=='__main__':
  L=sys.argv[2:] or list(MO);escena(int(sys.argv[1]),40);import time
  for n in L:
    t=time.time();limpia()
    try:MO[n]();saca(n,**OP.get(n,{}));print(n,round(time.time()-t,1),flush=True)
    except Exception as e:
      import traceback;print('MAL',n,traceback.format_exc()[-400:],flush=True)
