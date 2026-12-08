import sys, json
WPS_MIN, WPS_MAX = 2.1, 2.9      # source video: ~70 words / 28s = 2.5 wps
def check(name, target, beats, endcard):
    errs=[]
    body=sum(b[2] for b in beats)
    if abs(body+endcard-target)>0.05: errs.append(f"total {body+endcard:.2f}s != target {target}")
    if not 3.0<=endcard<=3.6: errs.append(f"endcard {endcard}s outside 3.0-3.6")
    avg=body/len(beats)
    if not 1.3<=avg<=2.6: errs.append(f"avg beat {avg:.2f}s outside 1.3-2.6")
    run=0
    for k,t,d,w in beats:
        run = run+1 if t=="B" else 0
        if run>2: errs.append(f"{k}: >2 consecutive B-roll beats")
    if beats[0][1]!="A": errs.append("must open on A-roll (face)")
    if beats[-1][1]!="A": errs.append("must close body on A-roll (CTA to camera)")
    words=sum(b[3] for b in beats); wps=words/body
    if not WPS_MIN<=wps<=WPS_MAX: errs.append(f"{words} words / {body:.1f}s = {wps:.2f} wps outside {WPS_MIN}-{WPS_MAX}")
    if beats[0][2]>1.8: errs.append("hook beat >1.8s")
    return name,body,len(beats),round(avg,2),words,round(wps,2),errs
# (key, A=on-camera/B=designed cutout scene, seconds, words)
v1_30=[("hook","A",1.3,5),("judge","B",2.5,6),("twist","B",1.7,6),("setup","A",0.9,3),("list1","B",1.3,3),("list2","B",1.3,3),("list3","B",1.4,6),
 ("number","A",2.1,5),("evidence","B",3.0,9),("pain","A",2.5,7),("ui","B",1.4,0),("claim","A",3.0,10),("stakes","B",2.0,5),("cta","A",2.7,6)]
v1_40=v1_30[:-1]+[("case","B",3.0,9),("cta","A",2.7,6)]
v1_50=v1_40[:-1]+[("case2","B",3.0,9),("case3","B",3.0,9),("cta","A",2.7,6)]
for n,t,b in [("30s v1",30,v1_30),("40s v1",40,v1_40),("50s v1",50,v1_50)]:
    print(check(n,t,b,3.5))
print("---- v2: linked list = ONE beat (3 sub-shots); 40/50 get interleaved A/B beats; durations rebalanced")
L=("list","B",4.0,12)   # 3 sub-shots x ~1.33s, joined by one red line
base=[("hook","A",1.3,5),("judge","B",2.5,6),("twist","B",1.7,6),("setup","A",0.9,3),L,("number","A",2.1,5),
 ("evidence","B",3.0,9),("pain","A",2.5,7),("ui","B",1.4,0),("claim","A",3.0,10),("stakes","B",2.0,5),("cta","A",2.7,6)]
v2_30=base
ins40=[("case","B",3.0,8),("proofA","A",2.6,7)]
v2_40=base[:10]+ins40+base[10:]
ins50=ins40+[("case2","B",3.0,8),("proofB","A",2.6,7)]
v2_50=base[:10]+ins50+base[10:]
for n,t,b in [("30s v2",30,v2_30),("40s v2",40,v2_40),("50s v2",50,v2_50)]:
    print(check(n,t,b,3.5))
print("---- v3: durations solved to hit targets exactly; words = 2.5 wps")
def W(k,t,d): return (k,t,d,round(2.5*d) if k!="ui" else 0)
core_a=[W("hook","A",1.3),W("judge","B",2.4),W("twist","B",1.6),W("setup","A",0.9),W("list","B",3.9),W("number","A",2.0),
        W("evidence","B",2.8),W("pain","A",2.4),W("ui","B",1.3),W("claim","A",2.8)]
core_b=[W("stakes","B",1.9),W("cta","A",3.2)]
x40=[W("case","B",3.0),W("proofA","A",2.8),W("stat","B",2.0),W("proofB","A",2.2)]
x50=x40+[W("case2","B",3.0),W("proofC","A",2.8),W("stat2","B",2.2),W("insight","A",2.0)]
for n,t,x in [("30s v3",30,[]),("40s v3",40,x40),("50s v3",50,x50)]:
    r=check(n,t,core_a+x+core_b,3.5); print(r)
    print("   timeline:",' '.join(f"{b[0]}({b[2]})" for b in core_a+x+core_b))
