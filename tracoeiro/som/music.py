"""Traçoeiro's TV music and sound effects: original tunes, played with GeneralUser GS."""
import fluidsynth,numpy as np,subprocess,os,random
SR=44100;OUT=os.path.dirname(os.path.abspath(__file__))+'/'
BASE=os.environ.get('SF2','GeneralUser.sf2')      # npm pack generaluser
N=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def m(s):
    n=N[s[0]];i=1
    while s[i] in '#b':n+=1 if s[i]=='#' else -1;i+=1
    return n+12*(int(s[i:])+1)
class Song:
    def __init__(s,bpm,beats,prog,rev=.35,swing=0):s.b=60/bpm;s.n=beats;s.ev=[];s.prog=prog;s.rev=rev;s.r=random.Random(7)   # prog: name->(channel, program, volume, pan)
    def at(s,who,step,dur,p,v=90):                    # step and dur in sixteenths
        ch=9 if who=='dr' else s.prog[who][0];p=m(p) if isinstance(p,str) else p
        t=max(0,step*s.b/4+s.r.uniform(-.004,.004));s.ev.append((t,1,ch,p,int(max(1,min(127,v+s.r.randint(-5,5))))));s.ev.append((t+dur*s.b/4*.94,0,ch,p,0))
    def render(s,loop=True,tail=0):
        ev=s.ev;parts={};mix=getattr(s,'mix',{})
        for e in ev:
            w='tr' if e[2]==9 and e[3] in(80,81) else 'dr' if e[2]==9 else next(k for k,x in s.prog.items() if x[0]==e[2]);parts.setdefault(w,[]).append(e)
        t=0
        for w,p in parts.items():s.ev=p;t=t+s.stem(loop,tail)*10**(mix.get(w,0)/20)
        s.ev=ev;return t
    def stem(s,loop,tail):
        L=s.n*s.b;fs=fluidsynth.Synth(gain=.55,samplerate=SR);sf=fs.sfload(BASE)
        fs.set_reverb(.45,.3,.6,s.rev);fs.program_select(9,sf,128,0);fs.cc(9,7,s.prog.get('dr',(9,0,100,64))[2]);fs.cc(9,91,30)
        for w,(ch,pr,vol,pan) in s.prog.items():
            if w!='dr':fs.program_select(ch,sf,0,pr);fs.cc(ch,7,vol);fs.cc(ch,10,pan);fs.cc(ch,91,50)
        reps=3 if loop else 1;ev=sorted([(t+k*L,o,c,p,v) for k in range(reps) for t,o,c,p,v in s.ev],key=lambda e:(e[0],e[1]));end=int(SR*(L*reps+tail));out=[];pos=0
        for t,o,c,p,v in ev:
            q=min(end,int(t*SR))
            if q>pos:out.append(fs.get_samples(q-pos));pos=q
            fs.noteon(c,p,v) if o else fs.noteoff(c,p)
        if end>pos:out.append(fs.get_samples(end-pos))
        fs.delete();a=np.concatenate(out).reshape(-1,2).astype(np.float32)/32768
        if loop:
            x=int(L*SR);h=int(.25*SR);c=int(.05*SR);y=a[x:2*x].copy();f=np.linspace(0,1,c)[:,None];y[-c:]=y[-c:]*np.sqrt(1-f)+a[x-c:x]*np.sqrt(f)      # the end melts into what comes just before the start
            return np.concatenate([y[-h:],y,y[:h]])      # a quarter second of the loop's own tail and head on each side: no gap, whatever the decoder adds
        return a
def lufs(a):
    r=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128','-f','null','-'],input=a.astype(np.float32).tobytes(),capture_output=True).stderr.decode();return float(r.split('I:')[-1].split('LUFS')[0])
def save(name,a,target,kb=96):
    if len(a)<SR*1.2:g=10**(target/20)/np.abs(a).max()
    else:g=10**((target-lufs(a))/20)
    a=a*g;pk=np.abs(a).max();a=np.tanh(a*1.0)/1.0 if pk>.9 else a
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k',OUT+name+'.mp3'],input=a.astype(np.float32).tobytes(),check=True)
    print(name,'%.2fs'%(len(a)/SR),'peak %.2f'%min(pk,np.tanh(pk)),os.path.getsize(OUT+name+'.mp3')//1024,'KB');return a
# ---- the baião engine: zabumba, triangle, bass, sanfona ----
def zab(s,bars,v=100,off=0,light=False):
    for b in range(bars):
        k=off+b*8
        s.at('dr',k,2,87 if not light else 86,v);s.at('dr',k+3,3,87,v+12 if not light else v-8);s.at('dr',k+6,1,37,v-22)
        if not light:s.at('dr',k+2,1,37,v-42);s.at('dr',k,1,41,v-20)
        if b%4==3 and not light:s.at('dr',k+7,1,37,v-30);s.at('dr',k+5,1,41,v-20)
def tri(s,bars,v=70,off=0):
    for i in range(bars*2):
        k=off+i*4
        for j,(n,d) in enumerate([(80,0),(80,-16),(81,8),(80,-14)]):s.at('dr',k+j,1,n,v+d)
CH={'G':['G3','B3','D4','F4'],'C':['C4','E4','G4'],'F':['F3','A3','C4'],'D':['D3','F#3','A3','C4']}
RT={'G':('G2','D2'),'C':('C2','G2'),'F':('F2','C2'),'D':('D2','A2')}
def comp(s,chs,v=62,off=0,who='sf',tr=0):
    for b,c in enumerate(chs):
        for st,d in ((2,1),(3,2),(6,1.6)):
            for p in CH[c]:s.at(who,off+b*8+st,d,m(p)+tr,v+(6 if st==3 else 0))
def bass(s,chs,v=96,off=0,tr=0):
    for b,c in enumerate(chs):
        r,f=RT[c];s.at('bs',off+b*8,2.6,m(r)+tr,v);s.at('bs',off+b*8+3,2.6,m(r)+tr,v+4);s.at('bs',off+b*8+6,1.8,m(f)+tr,v-6)
A=[[(0,2,'B4'),(2,1,'D5'),(3,2,'D5'),(5,1,'E5'),(6,2,'D5')],[(0,3,'F5'),(3,2,'E5'),(5,1,'D5'),(6,2,'B4')],
   [(0,2,'C5'),(2,1,'E5'),(3,2,'E5'),(5,1,'G5'),(6,2,'E5')],[(0,3,'D5'),(3,2,'C5'),(5,1,'B4'),(6,2,'G4')],
   [(0,2,'B4'),(2,1,'D5'),(3,2,'D5'),(5,1,'E5'),(6,2,'D5')],[(0,3,'F5'),(3,2,'E5'),(5,1,'D5'),(6,2,'C5')],
   [(0,2,'B4'),(2,1,'D5'),(3,2,'B4'),(5,1,'A4'),(6,2,'G4')],[(0,5,'G4')]]
B=[[(0,3,'E5'),(3,3,'G5'),(6,2,'E5')],[(0,1,'D5'),(1,1,'E5'),(2,1,'D5'),(3,5,'C5')],[(0,3,'D5'),(3,3,'F5'),(6,2,'D5')],[(0,1,'C5'),(1,1,'D5'),(2,1,'C5'),(3,5,'B4')],
   [(0,2,'A4'),(2,1,'C5'),(3,2,'C5'),(5,1,'D5'),(6,2,'F#5')],[(0,3,'E5'),(3,2,'D5'),(5,1,'C5'),(6,2,'A4')],[(0,2,'B4'),(2,1,'D5'),(3,2,'B4'),(5,1,'A4'),(6,2,'G4')],[(0,3,'G4'),(6,1,'A4'),(7,1,'B4')]]
CA=['G','G','C','C','G','F','G','G'];CB=['C','C','G','G','D','D','G','G']
MIX=[m(x)%12 for x in('G4','A4','B4','C5','D5','E5','F5')]
def third(p,ch):                                       # the note a third below, from the scale (F# over D)
    sc=[6 if q==5 and ch=='D' else q for q in MIX];p2=p-3 if (p-3)%12 in sc else p-4;return p2
def mel(s,who,ph,chs,off,v,tr=0,oct=0,h=False):
    for b,bar in enumerate(ph):
        for st,d,p in bar:
            p=m(p);s.at(who,off+b*8+st,d,p+tr+oct,v)
            if h:s.at(who,off+b*8+st,d,third(p,chs[b])+tr+oct,v-14)
def baiao(bpm,tr=0,full=False):
    s=Song(bpm,64,{'sf':(0,21,74,50),'ac':(1,21,92,78),'pf':(2,72,84,40),'bs':(3,32,112,64),'vl':(4,25,62,88),'rb':(5,110,70,30),'dr':(9,0,108,64)})
    for i,(ph,ch) in enumerate([(A,CA),(A,CA),(B,CB),(A,CA)]):
        o=i*64;zab(s,8,96,o);tri(s,8,66,o);bass(s,ch,96,o,tr);comp(s,ch,58,o,'sf',tr)
        if i in(0,3) or full:mel(s,'pf',ph,ch,o,88,tr,12)
        if i in(1,2,3) or full:mel(s,'ac',ph,ch,o,86,tr,0,True)
        if full or i==3:mel(s,'rb',ph,ch,o,70,tr,0)
        if full:
            for k in range(32):s.at('dr',o+k*2,1,54,58 if k%2 else 40)
            for b in range(8):
                for st,n in((0,68),(3,67),(6,67)):s.at('dr',o+b*8+st,1,n,56)
    s.mix=dict(dr=6,tr=15,bs=-4,ac=-1,pf=1,rb=3,sf=2);return s
# ---- drawing: a viola picking pattern that stays out of the way ----
DC=['D','D','C','C','G','G','D','D'];VP={'D':('D3','A3','D4','F#4','A4'),'C':('C3','G3','C4','E4','G4'),'G':('G2','D3','G3','B3','D4')}
def draw():
    s=Song(94,64,{'vl':(0,25,100,54),'vn':(1,24,74,80),'bs':(3,32,104,64),'pf':(2,72,60,36),'dr':(9,0,84,64)},.45)
    for r in range(4):
        for b,c in enumerate(DC):
            k=r*64+b*8;q=VP[c]
            for st,i in enumerate([0,2,3,1,4,2,3,1] if b%2==0 else [0,3,2,1,3,4,2,3]):s.at('vl',k+st,2.4,q[i],84 if st in(0,3,6) else 62)
            s.at('bs',k,2.6,m(q[0])-(0 if c=='G' else 12),84);s.at('bs',k+3,4,m(q[0])-(0 if c=='G' else 12),80)
        zab(s,8,66,r*64,True);tri(s,8,42,r*64)
        if r%2:
            for st,d,p in [(16,6,'E5'),(22,2,'D5'),(24,6,'C5'),(32,3,'B4'),(35,3,'D5'),(38,6,'G5'),(48,3,'F#5'),(51,3,'E5'),(54,8,'D5')]:s.at('pf',r*64+st,d,p,66)
    s.mix=dict(dr=9,tr=15,bs=-5,pf=2);return s
def drawx():
    s=Song(94,64,{'sf':(0,21,70,76),'rb':(1,110,72,44),'dr':(9,0,96,64)},.4);C={'D':['A3','D4','F#4'],'C':['G3','C4','E4'],'G':['G3','B3','D4']}
    for r in range(4):
        for b,c in enumerate(DC):
            k=r*64+b*8
            for st,d in((2,1),(3,2),(6,1.5)):
                for p in C[c]:s.at('sf',k+st,d,p,58)
            s.at('dr',k,2,41,70);s.at('dr',k+3,2,41,84);s.at('dr',k+6,1,37,70);[s.at('dr',k+j,1,70,44 if j%2 else 58) for j in range(8)]
        ln=[(0,3,'A4'),(3,3,'D5'),(6,2,'F#5'),(8,6,'E5'),(16,3,'E5'),(19,3,'G5'),(22,2,'E5'),(24,6,'D5'),(32,3,'D5'),(35,3,'B4'),(38,2,'D5'),(40,6,'C5'),(48,2,'A4'),(50,1,'C5'),(51,2,'A4'),(53,1,'G4'),(54,8,'F#4')]
        if r%2==0:[s.at('rb',r*64+st,d,p,66) for st,d,p in ln]
    return s
# ---- the secret card: on tiptoe ----
def card():
    s=Song(100,32,{'pz':(0,45,112,56),'fg':(1,70,92,74),'cl':(2,71,70,40),'dr':(9,0,86,64)},.5)
    root=['A2','A2','D3','A2','F2','E2','A2','E2'];alt=['E3','E3','A3','E3','C3','B2','E3','G#2']
    for b in range(8):
        k=b*16
        for st,p in((0,root[b]),(4,alt[b]),(8,root[b]),(12,alt[b])):s.at('pz',k+st,1.6,p,92)
        for st in(2,6,10,14):s.at('dr',k+st,1,80,54)
        s.at('dr',k+12,1,77,50);s.at('dr',k+14,1,76,44)
    L=[(0,1,'A3'),(2,1,'C4'),(4,1,'E4'),(6,1,'D#4'),(8,3,'E4'),(16,1,'A3'),(18,1,'C4'),(20,1,'E4'),(22,1,'G4'),(24,3,'F#4'),(32,1,'F4'),(34,1,'E4'),(36,1,'D4'),(38,1,'C#4'),(40,3,'D4'),(48,1,'C4'),(50,1,'B3'),(52,1,'A3'),(54,1,'G#3'),(56,3,'A3'),
       (64,1,'C4'),(66,1,'C4'),(68,1,'A3'),(70,1,'C4'),(72,3,'F4'),(80,1,'E4'),(82,1,'D4'),(84,1,'B3'),(86,1,'G#3'),(88,3,'E3'),(96,1,'A3'),(98,1,'C4'),(100,1,'E4'),(102,1,'C4'),(104,3,'A3'),(116,1,'B3'),(118,1,'G#3'),(120,3,'E3')]
    for st,d,p in L:s.at('fg',st,d,m(p)-12,86);st>=64 and s.at('cl',st,d,m(p)+12,62)
    s.mix=dict(dr=6,tr=20,fg=-2);return s
# ---- the vote: a clock and a heartbeat, quiet enough to argue over ----
def vote():
    s=Song(84,32,{'st':(0,44,60,64),'pz':(1,45,96,46),'fg':(2,70,76,82),'dr':(9,0,96,64)},.55)
    for b in range(8):
        k=b*16;c=[('A2','E3'),('A2','E3'),('Bb2','F3'),('A2','E3'),('A2','E3'),('F2','C3'),('E2','B2'),('E2','B2')][b]
        for p in c:s.at('st',k,16.6,p,64)
        for q in range(4):s.at('dr',k+q*4,1,76 if q%2 else 77,58)
        for st,v in((0,92),(2,66),(8,88),(10,62)):s.at('dr',k+st,2,87,v)
        for st,p in ((4,'A3'),(7,'Bb3'),(10,'A3')) if b%2==0 else ((4,'E3'),(7,'F3'),(10,'E3'),(14,'G#3')):s.at('pz',k+st,1.6,p,76)
    for st,d,p in [(48,4,'E3'),(52,4,'D3'),(56,6,'C3'),(112,4,'B2'),(116,4,'D3'),(120,6,'G#2')]:s.at('fg',st,d,p,70)
    s.mix=dict(fg=-7,st=-1,dr=2);return s
def guess():
    s=Song(126,32,{'st':(0,44,80,64),'pz':(1,45,96,50),'dr':(9,0,104,64)},.5)
    for b,(c,z) in enumerate([(('A3','C4','E4'),'A2'),(('A3','C4','E4'),'A2'),(('Bb3','D4','F4'),'Bb2'),(('Bb3','D4','F4'),'Bb2'),(('B3','D4','G#4'),'B2'),(('B3','D4','G#4'),'B2'),(('C4','E4','A4'),'C3'),(('B3','E4','G#4'),'E2')]):
        k=b*16
        for p in c:s.at('st',k,16.4,p,60+b*4)
        for i in range(8):s.at('pz',k+i*2,1.2,m(z)+(12 if i%2 else 0),76+b*2);s.at('dr',k+i*2,1,76 if i%2 else 77,50)
        for st,v in((0,100),(2,74),(8,100),(10,74)):s.at('dr',k+st,2,87,v)
    return s
def roll():
    s=Song(120,8,{'st':(0,44,74,64),'dr':(9,0,100,64)},.35)
    for i in range(64):s.at('dr',i/2,.6,38,44+(i%4==0)*10);i%2==0 and s.at('dr',i/2,.6,41,52)
    for p in('E3','B3','D4','G#4'):s.at('st',0,33,p,62)
    return s
def hit(prog,evs,beats,tail,bpm=120,rev=.4):
    s=Song(bpm,beats,prog,rev)
    for e in evs:s.at(*e)
    return s.render(False,tail)
P=lambda a:{'dr':(9,0,110,64),**a}
if __name__=='__main__':
    save('sala',baiao(104).render(),-19);save('fim',baiao(124,2,True).render(),-18)
    a,b=draw().render(),drawx().render();g=-21;save('traco',a,g);save('traco2',b,-24)
    save('carta',card().render(),-20);save('voto',vote().render(),-23);save('palpite',guess().render(),-20);save('rufo',roll().render(),-20)
    AC={'ac':(0,21,110,64),'tb':(1,56,84,50),'pf':(2,72,84,80)}
    ev=[('ac',i,1,p,100) for i,p in enumerate(['G4','B4','D5','F5'])]+[('pf',i,1,m(p)+12,86) for i,p in enumerate(['G4','B4','D5','F5'])]+[(w,4,7,p,104) for w in('ac','tb') for p in('G3','D4','G4','B4','D5')]+[('pf',4,7,'G6',86),('dr',4,8,49,96),('dr',4,2,87,120),('dr',6,1,37,90),('dr',7,2,87,118),('dr',8,2,87,122)]
    save('pegou',hit(P(AC),ev,4,1.2),-16)
    LG={'fg':(0,70,118,60),'tb':(1,57,86,76),'st':(2,44,90,64)}
    ev=[]
    for i,p in enumerate(['E4','Eb4','D4','Db4']):ev+=[('fg',i*2,1,p,108),('fg',i*2+1,.8,m(p)-1,96),('dr',i*2,1,78,96),('dr',i*2+1,1,79,88)]
    ev+=[(w,8,8,p,108) for w,ps in(('tb',('A2','C3','Eb3','F#3')),('st',('A2','C3','Eb3','A3')),('fg',('A2',))) for p in ps]+[('dr',8,2,87,124),('dr',8,8,57,84)]
    save('escapou',hit(P(LG),ev,5,1.2),-16)
    PZ={'pz':(0,45,120,64),'vl':(1,25,110,64)}
    save('entrou',hit(P(PZ),[('vl',0,2,'G4',96),('vl',1,2,'B4',96),('vl',2,6,'D5',104),('dr',2,2,81,70)],1.5,.3,120),-5)
    save('vez',hit(P(PZ),[('dr',0,1,68,112),('dr',1.5,2,67,120),('pz',0,1,'D5',90),('pz',1.5,2,'A5',96)],1,.35,120),-6)
    save('linha',hit(P(PZ),[('dr',0,2,73,96),('pz',1,2,'D4',84)],1,.2,140),-9)
    save('carimbo',hit(P(PZ),[('dr',0,2,41,127),('dr',0,1,37,120),('dr',0,1,77,110),('pz',0,2,'A3',100)],1,.3,120),-4)
    save('tique',hit(P({}),[('dr',0,1,75,100)],.5,.1,120),-9)
    save('votacao',hit(P({'tb':(1,57,100,64)}),[('dr',0,2,87,120),('dr',3,2,87,124),('dr',6,2,87,127),('dr',6,8,49,90),('tb',0,2,'A2',100),('tb',3,2,'A2',104),('tb',6,6,'E3',110),('tb',6,6,'Bb3',104)],3,1,120),-17)
