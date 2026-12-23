import subprocess,sys,re,json
from concurrent.futures import ThreadPoolExecutor
opt=sys.argv[1] if len(sys.argv)>1 else '{}'; G=int(sys.argv[2]) if len(sys.argv)>2 else 3000; seed=int(sys.argv[3]) if len(sys.argv)>3 else 77
def run(n): return n,subprocess.run(['node','tools/v3/sim.js',str(n),str(G),str(seed+n),opt],capture_output=True,text=True,cwd='/home/claude/OnceUponATime').stdout
T={};info={}
with ThreadPoolExecutor(2) as ex:
    for n,o in ex.map(run,[4,3,2]):
        for l in o.split('\n'):
            if 'coins_fin' in l: info[n]=' '.join(x for x in l.split() if x.split('=')[0] in('coins_fin','complete','objets','xp_fin','defausse','quetes','eveil','marque','perdue','pref2','pref3'))
            m=re.match(r'^([RVPLOAC]) (.*)',l)
            if m:
                for it in m.group(2).split('|'):
                    k=re.match(r'\s*(.+?) (-?[\d.]+)/(-?\d+)%(?: n(\d+))?',it)
                    if k: T.setdefault(m.group(1),{}).setdefault(k.group(1),{})[n]=(float(k.group(2)),int(k.group(3)),int(k.group(4) or 0))
for n in(2,3,4):print(n,info.get(n))
for c in 'RVPLOAC':
    d=T.get(c,{});rows=[]
    for k,v in d.items():
        a=[v[n][0] for n in(2,3,4) if n in v];rows.append((sum(a)/len(a),k,' '.join(f'{x:+.1f}' for x in a)))
    rows.sort(reverse=True);mean=sum(r[0] for r in rows)/max(1,len(rows))
    print(f'== {c} moyenne {mean:+.2f}');print('\n'.join(f'  {r[0]-mean:+.2f} {r[1]:<15} [{r[2]}]' for r in rows))
