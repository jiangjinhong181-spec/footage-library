from pathlib import Path
from subprocess import run
import concurrent.futures
import sys
src=Path(sys.argv[1]).resolve()
if not src.is_file(): raise FileNotFoundError(src)
Path('clips').mkdir(exist_ok=True)
cuts=[0,190,536,795,963,1067,1246,1470,1640,1981,2287,2557,2840,3055,3210,3377,3530,3706]
posters=[34,388,757,886,1048,1152,1418,1584,1850,2166,2552,2736,3005,3189,3350,3495,3680]
def make(i):
 s,e=cuts[i:i+2];out='clips/%03d'%(i+16)
 run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s/60),'-i',str(src),'-t',str((e-s)/60),'-map','0:v','-map','0:a','-vf','scale=1440:960:flags=lanczos,setsar=1','-c:v','libx264','-preset','veryfast','-threads','4','-crf','16','-g','30','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',out+'.mp4'],check=True)
 run(['ffmpeg','-nostdin','-v','error','-y','-ss',str((posters[i]-s)/60),'-i',out+'.mp4','-frames:v','1','-vf','scale=600:400','-q:v','2',out+'.jpg'],check=True)
 print(out,flush=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(2) as pool:list(pool.map(make,range(len(posters))))
