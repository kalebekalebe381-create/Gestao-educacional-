import numpy as np,sys
from PIL import Image,ImageFilter
from multiprocessing import Pool
import os
os.makedirs('hr',exist_ok=True)
def f(i):
    im=Image.open(f'fr/{i:05d}.jpg').crop((330,540,850,880));a=np.asarray(im).astype(int);l=(a@[3,6,1])//10
    m=np.clip((74-l)*8,0,255).astype('uint8');m[:, :12]=0
    m=np.maximum.accumulate(m,0)
    M=Image.fromarray(m).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2));im.putalpha(M);im.save(f'hr/{i:05d}.png',compress_level=1)
import glob;Pool(3).map(f,range(len(glob.glob('fr/*.jpg'))))
