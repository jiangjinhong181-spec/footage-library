"""Render the three design-site shots at 1920x1080, silent H.264."""
import argparse
import json
import math
from pathlib import Path
import subprocess
import cv2 as cv
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS = 1920, 1080, 30
cv.setNumThreads(2)


def ease(t):
    return .5 - .5 * math.cos(math.pi * min(1, max(0, t)))


def browser(args):
    y, x = np.mgrid[:H, :W] / 1.2
    u = (x + .23*y + 12*np.sin(y/220+x/240))/223
    a = 194 + 29*np.sin(2*np.pi*u) + 12*np.sin(4*np.pi*u+.65)
    a += 11*np.cos((y+x)/173) + 7*np.cos(x/74)
    a += 19*np.cos(2*np.pi*u+.5)*np.sin((y-460)/180)
    bg = Image.fromarray(np.stack([a-10,a-5,.72*a+71],2).clip(0,255).astype('uint8'))
    bg = bg.filter(ImageFilter.GaussianBlur(6))
    mask = Image.new('L',(1814,886))
    ImageDraw.Draw(mask).rounded_rectangle((0,0,1813,885),45,255)
    shadow = Image.new('L',bg.size)
    shadow.paste(mask,(53,109))
    bg.paste('#1f2038',(0,0,W,H),shadow.filter(ImageFilter.GaussianBlur(29)).point(lambda v:v*.48))
    bar = Image.new('RGB',(1814,72),'white')
    d = ImageDraw.Draw(bar)
    d.rectangle((0,0,1814,35),'#e2e7f5')
    d.rounded_rectangle((96,4,419,41),12,'white')
    for x, color in zip((27,48,69),('#ef736b','#f5c24f','#61bf62')):
        d.ellipse((x-6,12,x+6,24),color)
    for x, sign in [(33,-1),(63,1)]:
        d.line([(x-sign*4,47),(x+sign*4,54),(x-sign*4,61)],'#626978',2)
    d.text((115,20),args.title,'#171819',font=ImageFont.truetype(args.font,21),anchor='lm')
    d.rounded_rectangle((96,38,1770,68),15,'#f2f4fa')
    d.text((118,52),args.url,'#3b4657',font=ImageFont.truetype(args.font,19),anchor='lm')
    bg.paste(bar,(53,79),mask.crop((0,0,1814,72)))
    lower = mask.crop((0,72,1814,886))
    # Input is a screen capture. Keep the chrome outside the recording.
    with subprocess.Popen(['ffmpeg','-v','error','-i',args.video,'-an','-vf',
            'fps=30,scale=1814:814:flags=lanczos','-pix_fmt','rgb24','-f','rawvideo','-'],
            stdout=subprocess.PIPE) as cap:
        while data := cap.stdout.read(1814*814*3):
            out = bg.copy()
            out.paste(Image.frombytes('RGB',(1814,814),data),(53,151),lower)
            yield out
        if cap.wait():
            raise RuntimeError('Could not decode screen capture')


def matrix(args):
    entries = json.loads(args.items.read_text(encoding='utf8'))
    if not 1 <= len(entries) <= 10:
        raise ValueError('Provide 1 to 10 [name, square PNG] pairs')
    logos = [Image.open(args.items.parent / p).convert('RGBA').resize((240,240),
             Image.Resampling.LANCZOS) for _,p in entries]
    flip = args.shot == '082'
    for j in range(round(args.seconds * FPS)):
        scene = Image.new('RGB',(W,H),args.background)
        for i, ((label,_), icon) in enumerate(zip(entries, logos)):
            row,col = divmod(i,5)
            col -= (min(5,len(entries)-5*row)-1)/2
            delay = (i%5)*.62 + row*.28
            if flip:
                u = 1 - (1-min(1,j/11))**3
                theta = math.pi*1.04*(1-min(1,max(0,(j-delay)/9)))**1.7
                X,Y = col*310,(row-.5)*343
                center = -278+1078*u
                points = []
                for x,y in [(-100,-100),(100,-100),(100,100),(-100,100)]:
                    z = 1220/(1220+(x+X*.38)*math.sin(theta))
                    dx = X*(.43+.57*u)+x*math.cos(theta)+y*.33*math.sin(theta)
                    points.append((1.2*(center+.79*dx*z),1.2*(370+.79*(Y+y)*z)))
                points = np.float32(points)
                left,top = np.floor(points.min(0)).astype(int)
                width,height = np.ceil(points.max(0)).astype(int)-(left,top)
                if width < 3 or left+width < 0:
                    continue
                mat = cv.getPerspectiveTransform(np.float32([[0,0],[239,0],[239,239],[0,239]]),
                                                points-np.float32([left,top]))
                tile = Image.fromarray(cv.warpPerspective(np.asarray(icon),mat,(int(width),int(height)),
                                                         flags=cv.INTER_CUBIC))
                scene.paste(tile,(int(left),int(top)),tile)
                alpha = ease((j-7-delay)/5)
                pos = (1.2*(center+.79*X),1.2*(482+.79*Y))
            else:
                alpha = ease((j/FPS-.04*i)/.39)
                x,y = round(960+355*col),round(306+359*row+54*(1-alpha))
                tile = icon.resize((140,140),Image.Resampling.LANCZOS)
                scene.paste(tile,(x-70,y-70),tile.getchannel('A').point(lambda v:v*alpha))
                pos = (x,y+134)
            font = ImageFont.truetype(args.font,35)
            if font.getlength(label)>274:
                font = ImageFont.truetype(args.font,max(10,int(35*274/font.getlength(label))))
            ImageDraw.Draw(scene,'RGBA').text(pos,label,(255,255,255,round(255*alpha)),font=font,anchor='mm')
        yield scene


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('shot',choices=['082','083','084'])
    p.add_argument('output')
    p.add_argument('--items',type=Path,default=Path('sites.json'))
    p.add_argument('--font',required=True)
    p.add_argument('--seconds',type=float,default=3)
    p.add_argument('--background',default='#18191d')
    p.add_argument('--video')
    p.add_argument('--title',default='Site of Sites')
    p.add_argument('--url',default='siteofsites.co')
    args = p.parse_args()
    if args.shot=='083' and not args.video:
        p.error('083 requires --video')
    frames = browser(args) if args.shot=='083' else matrix(args)
    with subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-s','1920x1080',
            '-pix_fmt','rgb24','-r','30','-i','-','-an','-c:v','libx264','-preset','medium',
            '-pix_fmt','yuv420p','-crf','18','-movflags','+faststart',args.output],stdin=subprocess.PIPE) as proc:
        for frame in frames:
            proc.stdin.write(frame.tobytes())
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError('Encode failed')
