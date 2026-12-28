"""Rabisco's TV music: an original bossa. Uses the player in ../../tracoeiro/som/music.py and the GeneralUser GS instruments (SF2=path)."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/../../tracoeiro/som')
import music as M
from music import *
class S2(Song):                                        # swing, other sound banks and drum kits, late or early players
    def __init__(s,bpm,bars,prog,rev=.3,swing=0,kit=0,seed=7):
        s.bank={k:(v[4] if len(v)>4 else 0) for k,v in prog.items()};super().__init__(bpm,bars*4,{k:v[:4] for k,v in prog.items()},rev);s.sw=swing;s.kit=kit;s.r=random.Random(seed)
    def warp(s,x):
        b,f=divmod(x,4);d=s.sw;return b*4+(f*(2+d)/2 if f<2 else 2+d+(f-2)*(2-d)/2)
    def at(s,who,step,dur,p,v=90,hum=.006):
        ch=9 if who=='dr' else s.prog[who][0];p=m(p) if isinstance(p,str) else p
        a=s.warp(step);z=s.warp(step+dur*.92);j=s.r.uniform(-hum,hum);v=int(max(1,min(127,v+s.r.randint(-6,6))));t=max(0,a*s.b/4+j)
        s.ev+=[(t,1,ch,p,v),(max(t+.03,z*s.b/4+j),0,ch,p,0)]
    def stem(s,loop,tail):
        real=fluidsynth.Synth.program_select;inv={v[0]:s.bank[k] for k,v in s.prog.items() if k!='dr'};kit=s.kit
        def ps(self,ch,sf,b,pr):return real(self,ch,sf,128,kit) if ch==9 else real(self,ch,sf,inv.get(ch,0),pr)
        fluidsynth.Synth.program_select=ps
        try:return super().stem(loop,tail)
        finally:fluidsynth.Synth.program_select=real
def tune(s,who,bars,off=0,v=88,tr=0,acc=True):
    for b,bar in enumerate(bars):
        for st,d,p in bar:s.at(who,(off+b)*16+st,d,m(p)+tr,v+(7 if acc and st%8==0 else 0))
def L(t):                                              # "0 2 A5, 2 2 C6" -> notes
    return [(float(a),float(b),c) for a,b,c in (x.split() for x in t.split(',') if x.strip())]
def strum(s,who,bar,ps,hits,v=72):
    for st,d,k in hits:
        for i,p in enumerate(ps if k>0 else ps[::-1]):s.at(who,bar*16+st+i*.09,d,p,v+(6 if k>0 else -10)-i*2,.002)
# ============ 3. Bossa: nylon guitar, flute ============
GC={'D':['F#4','A4','C#5','E5'],'Gm6':['Bb3','D4','E4','G4'],'F#m7':['A3','C#4','E4','A4'],'B7':['A3','D#4','F#4','C5'],'Em7':['G3','B3','D4','F#4'],'A7':['G3','C#4','E4','B4'],'G':['B3','D4','F#4','A4'],'C7':['Bb3','E4','G4','D5'],'Dm':['A3','C#4','F#4','A4']}
GB={'D':('D3','A2'),'Gm6':('G2','D3'),'F#m7':('F#2','C#3'),'B7':('B2','F#2'),'Em7':('E2','B2'),'A7':('A2','E2'),'G':('G2','D3'),'C7':('C3','G2')}
def bossa(draw,fest=False):
    P={'gt':(0,24,112,50),'fl':(1,73,88,72),'bs':(2,32,104,64),'ep':(3,4,64,88),'vb':(4,11,72,36),'dr':(9,0,96,64),'tb':(5,57,88,56),'pf':(6,72,70,28)}
    A=['D','Gm6','D','Gm6','F#m7','B7','Em7','A7'];B=['G','C7','F#m7','B7','Em7','A7','D','A7']
    ch=A+B;s=S2(152 if fest else 136 if not draw else 124,16,P,.4,0,40)
    if not draw:
        ma=[L('0 5 F#5,6 2 E5,8 2 F#5,10 6 A5'),L('0 3 Bb5,4 2 A5,6 5 G5,12 3 E5'),L('0 5 F#5,6 2 E5,8 2 D5,10 5 F#5'),L('0 3 E5,4 2 D5,6 9 Bb4'),L('2 1.5 A5,4 2 A5,6 4 C#6,10 2 A5,12 3 F#5'),L('0 3 D#5,4 2 F#5,6 9 A5'),L('2 1.5 G5,4 2 G5,6 4 B5,10 2 G5,12 3 E5'),L('0 3 C#5,4 2 E5,6 9 G5')]
        mb=[L('0 5 B5,6 2 A5,8 2 B5,10 6 D6'),L('0 5 Bb5,6 2 A5,8 2 G5,10 5 E5'),L('0 5 A5,6 2 G#5,8 2 A5,10 6 C#6'),L('0 5 A5,6 2 F#5,8 7 D#5'),L('0 2 G5,2 2 F#5,4 2 E5,6 4 B4,10 2 E5,12 3 G5'),L('0 2 F#5,2 2 E5,4 2 C#5,6 4 A4,10 2 C#5,12 3 E5'),L('0 9 F#5,12 2 E5,14 2 F#5'),L('0 3 G5,4 2 E5,6 7 C#5')]
        tune(s,'fl',ma,0,84);tune(s,'fl',mb,8,86);tune(s,'vb',mb[:4],8,50)
        if fest:
            tune(s,'pf',ma,0,74,12);tune(s,'vb',ma,0,70);tune(s,'tb',mb,8,78,-12);tune(s,'pf',mb[4:],12,70,12)
    else:
        for b,t in {1:'6 2 E5,8 2 G5,10 5 Bb5',3:'6 2 D5,8 2 E5,10 5 G5',5:'6 2 F#5,8 2 A5,10 5 C6',7:'6 2 E5,8 2 G5,10 5 B5',9:'6 2 G5,8 2 E5,10 5 D5',11:'6 2 A5,8 2 F#5,10 5 D#5',13:'6 2 G5,8 2 E5,10 5 C#5',15:'4 2 A4,6 2 C#5,8 2 E5,10 5 G5'}.items():tune(s,'vb',[L(t)],b,64)
    for b,c in enumerate(ch):
        r,f=GB[c];k=b*16
        for st,d,n,v in((0,5,r,84),(6,2,f,70),(8,5,f,84),(14,2,r if b+1>=16 else GB[ch[b+1]][0],70)):s.at('bs',k+st,d,n,v)
        for st,d in ((0,2),(4,2),(6,3),(10,2),(14,2)) if b%2==0 else ((2,2),(4,2),(8,2),(10,3),(14,2)):
            for i,p in enumerate(GC[c]):s.at('gt',k+st+i*.05,d,p,70-(8 if st%4 else 0),.003)
        if b%2==0 or not draw:
            for p in GC[c][:3]:s.at('ep',k,15,p,42)
        for i in range(8):s.at('dr',k+i*2,1,70,54 if i%2 else 40)
        for st in((0,6,12) if b%2==0 else (4,10)):s.at('dr',k+st,1,37,66 if not draw else 50)
        for st in(0,6,8,14):s.at('dr',k+st,1,36,52 if st%8==0 else 36)
        if fest:                                       # a small street samba joins in for the winner
            for st,v in((4,104),(12,112)):s.at('dr',k+st,3,87,v)
            s.at('dr',k,2,86,84);s.at('dr',k+8,2,86,80)
            for i in range(16):s.at('dr',k+i,1,54,(66 if i%4 in(0,3) else 40))
            for st,n in((0,68),(3,67),(6,67),(8,68),(10,68),(13,67)) if b%2==0 else ((2,68),(4,67),(7,67),(10,68),(12,67),(14,67)):s.at('dr',k+st,1,n,60)
            if b%8==7:[s.at('dr',k+st,1,38,56+st*3) for st in(8,10,11,12,13,14,15)]
    return s
def escolha():                                         # somebody is choosing a word: guitar, bass and a little question
    s=S2(124,8,{'gt':(0,24,112,50),'bs':(2,32,104,64),'vb':(4,11,72,36),'dr':(9,0,96,64)},.4,0,40);ch=['Em7','A7','Em7','A7','F#m7','B7','Em7','A7']
    for b,c in enumerate(ch):
        k=b*16;rt,f=GB[c]
        for st,d in ((0,2),(6,2),(12,2)) if b%2==0 else ((4,2),(10,3)):
            for i,p in enumerate(GC[c]):s.at('gt',k+st+i*.05,d,p,66,.003)
        for st,d,n in((0,5,rt),(6,2,f),(8,5,f)):s.at('bs',k+st,d,n,76)
        for i in range(8):s.at('dr',k+i*2,1,70,46 if i%2 else 34)
        for st in(4,12):s.at('dr',k+st,1,37,48)
    for b,t in {1:'6 2 B4,8 2 C#5,10 4 E5',3:'6 2 C#5,8 2 E5,10 4 G5',5:'6 2 D#5,8 2 F#5,10 4 A5',7:'4 2 A5,6 2 G5,8 2 E5,10 4 C#5'}.items():tune(s,'vb',[L(t)],b,60)
    return s
def resposta():                                        # the word is out: run up, land, let it ring
    s=S2(130,4,{'gt':(0,24,112,50),'fl':(1,73,92,72),'bs':(2,32,104,64),'vb':(4,11,84,36),'tb':(5,57,80,60),'dr':(9,0,100,64)},.45,0,40)
    tune(s,'fl',[L('0 2 E5,2 2 G5,4 2 B5,6 4 D6,10 2 C#6,12 4 B5'),L('0 2 A5,2 2 B5,4 2 C#6,6 3 E6,10 2 C#6,12 3 A5'),L('0 14 F#6')],0,88);tune(s,'vb',[L('0 2 E5,2 2 G5,4 2 B5,6 4 D6'),L('0 2 A5,2 2 B5,4 2 C#6,6 3 E6'),L('0 2 D5,2 2 F#5,4 2 A5,6 2 B5,8 8 E6')],0,76)
    for b,c in enumerate(['Em7','A7']):
        k=b*16;rt,f=GB[c]
        for st,d in((0,2),(6,2),(10,3)):
            for i,p in enumerate(GC[c]):s.at('gt',k+st+i*.05,d,p,76,.003)
        for st,d,n in((0,5,rt),(6,2,f),(8,5,f),(14,2,rt)):s.at('bs',k+st,d,n,86)
        for i in range(8):s.at('dr',k+i*2,1,70,54 if i%2 else 40)
        for st in(0,6,12):s.at('dr',k+st,1,37,64)
        s.at('dr',k+4,3,87,92);s.at('dr',k+12,3,87,100)
    for i,p in enumerate(['D3','A3','D4','F#4','B4','E5']):s.at('gt',32+i*.35,26,p,84,.002)
    s.at('bs',32,20,'D2',96);[s.at('tb',32,10,p,70) for p in('F#3','A3','B3','E4')];s.at('dr',32,3,87,112);s.at('dr',32,8,49,62)
    return s
if __name__=='__main__':
    M.OUT=os.path.dirname(os.path.abspath(__file__))+'/'
    for n,s,mix,vol in [('sala',bossa(0),dict(fl=2,bs=-3,ep=5,dr=6,vb=2),-19),('escolha',escolha(),dict(bs=-4,dr=6,vb=4),-22),('desenho',bossa(1),dict(gt=-2,bs=-4,ep=5,dr=6,vb=3),-22),('fim',bossa(0,True),dict(gt=1,fl=2,pf=-2,bs=-3,ep=4,dr=3,vb=0,tb=-3),-18)]:
        s.mix=mix;save(n,s.render(),vol)
    s=resposta();s.mix=dict(dr=4,bs=-3,vb=1,tb=-4);save('resposta',s.render(False,1),-17)
