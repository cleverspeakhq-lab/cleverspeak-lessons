import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import os
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','b1u1l1','assets')+os.sep
# (file, eye search box, mouth search box) in source pixels
CH={
 'isla':('isla_base',(95,90,145,118),(105,118,140,140)),
 'zoe':('zoe_front',(70,70,140,102),(85,103,125,125)),
 'alex':('alex_front',(220,140,380,210),(250,215,330,275)),
 'leo':('leo_front',(220,160,360,215),(250,220,320,275)),
}
def detect(name):
    f,eb,mb=CH[name]
    im=np.asarray(Image.open(A+f+'.png').convert('RGBA')).astype(int)
    r,g,b,a=im[...,0],im[...,1],im[...,2],im[...,3]
    white=(r>200)&(g>200)&(b>190)&(a>200)
    m=np.zeros_like(white);x0,y0,x1,y1=eb;m[y0:y1,x0:x1]=white[y0:y1,x0:x1]
    lab,n=ndi.label(m);sizes=ndi.sum(m,lab,range(1,n+1))
    idx=np.argsort(sizes)[::-1][:2]+1
    eyes=[]
    for i in idx:
        ys,xs=np.where(lab==i);eyes.append((xs.min(),ys.min(),xs.max(),ys.max(),int(sizes[i-1])))
    eyes.sort()
    dark=(r+g+b<240)&(a>200);red=(r>180)&(g<150)&(b<140)&(a>200)
    mm=np.zeros_like(dark);x0,y0,x1,y1=mb;mm[y0:y1,x0:x1]=(dark|red)[y0:y1,x0:x1]
    lab,n=ndi.label(mm);sizes=ndi.sum(mm,lab,range(1,n+1));i=np.argmax(sizes)+1
    ys,xs=np.where(lab==i);mouth=(xs.min(),ys.min(),xs.max(),ys.max())
    # skin: most common colour in face area between eyes and mouth
    fy0=eyes[0][3]+1;fy1=mouth[1];fx0=eyes[0][0];fx1=eyes[1][2]
    reg=im[fy0:fy1,fx0:fx1].reshape(-1,4);reg=reg[(reg[:,3]>250)&(reg[:,0]>200)&(reg[:,1]>130)]
    q=(reg[:,:3]//8)*8;vals,cnt=np.unique(q,axis=0,return_counts=True);skin=tuple(int(v)+4 for v in vals[np.argmax(cnt)])
    return dict(eyes=eyes,mouth=mouth,skin=skin)
if __name__=='__main__':
    for k in CH:print(k,detect(k))
