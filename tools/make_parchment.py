# parchment texture, 760 px: soft stains, fibres, grain, browned edges
# python3 tools/make_parchment.py -> assets/parchment.jpg
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, zoom
r=np.random.default_rng(7);N=760
def noise(s): 
    a=G(r.standard_normal((N,N)),s,mode='wrap');return a/a.std()
cloud=.55*noise(90)+.35*noise(38)+.2*noise(14)
grain=noise(.8);mid=noise(3)
fib=G(r.standard_normal((N,N)),(0.7,9),mode='wrap');fib/=fib.std();fib2=G(r.standard_normal((N,N)),(9,.7),mode='wrap');fib2/=fib2.std()
y,x=np.mgrid[0:N,0:N]/(N-1);d=np.minimum(np.minimum(x,1-x),np.minimum(y,1-y))+.018*noise(16)+.008*noise(4)
edge=np.clip(1-d/.16,0,1)**1.7
base=np.array([253,247,231.]);dark=np.array([214,180,124.])
t=np.clip(.09+.075*cloud+.022*fib+.022*fib2+.022*mid,0,.45)[...,None]
im=base*(1-t)+dark*t; im=im*(1-.38*edge[...,None])+np.array([204,164,106.])*(.38*edge[...,None])
im+=grain[...,None]*2.4
# a few specks
for _ in range(28):
    cx,cy,s=r.random()*N,r.random()*N,r.random()*1.6+.6;m=np.exp(-(((np.arange(N)-cx)**2)[None]+((np.arange(N)-cy)**2)[:,None])/(2*s*s))[...,None];im=im*(1-.3*m)+np.array([110,72,36.])*.3*m
Image.fromarray(np.clip(im,0,255).astype('uint8')).save('/home/claude/OnceUponATime/assets/parchment.jpg',quality=84)
