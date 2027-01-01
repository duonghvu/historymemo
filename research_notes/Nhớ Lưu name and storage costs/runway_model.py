import math
VOICE_GB_YR=0.075; VIDEO_GB_YR=4.7; PV=0.85; PVID=0.15
AVG=PV*VOICE_GB_YR+PVID*VIDEO_GB_YR
MIN_MO=PV*(75/0.225/12)+PVID*(4700/15/12)   # recorded minutes/user/month
TX=MIN_MO*0.003; NOTES=MIN_MO/3; AI=NOTES*0.0004
print(f"avg GB/user/yr {AVG:.4f}; min/mo {MIN_MO:.1f}; tx ${TX:.4f}; ai ${AI:.4f}")
VERCEL=20; WS_SEAT=14
def ws(tb):  # Standard 1 seat 2TB + 10TB packs at $300
    extra=max(0,tb-2); return WS_SEAT+300*math.ceil(extra/10)
def ws_b2(tb_total, tb_hot): # hot (last 90d) in workspace, rest on B2
    return ws(tb_hot)+max(0,tb_total-tb_hot)*1000*0.00695 if tb_hot>0 else WS_SEAT
def r2(tb): return max(0,tb*1000-10)*0.0185
def ws_b2_cost(tb, N):
    hot=N*AVG*0.25/1000; cold=max(0,tb-hot); return ws(hot)+cold*6.95
for N in [100,1000,10000,100000]:
    print(f"\nN={N}")
    for y in [1,5,10,20]:
        tb=N*AVG*y/1000
        print(f"  yr{y}: {tb:,.2f} TB  WS ${ws(tb):,.0f}  WS+B2 ${ws_b2_cost(tb,N):,.0f}  R2 ${r2(tb):,.0f}  R2-IA ${tb*1000*0.01:,.0f}  B2 ${tb*1000*0.00695:,.0f}  GCSArch ${tb*1000*0.0012:,.0f}")
    var=N*(TX+AI)
    print(f"  variable tx+ai /mo ${var:,.0f}")
    # runway: month-by-month with N users from month 1, no revenue
    for budget in [1000,5000]:
        out=[]
        for name,f in [("WS",lambda tb:ws(tb)),("WS+B2",lambda tb:ws_b2_cost(tb,N)),("R2",lambda tb:r2(tb)+WS_SEAT)]:
            spent=0;m=0
            while spent<budget and m<600:
                m+=1; tb=N*AVG*m/12/1000
                spent+=f(tb)+VERCEL+var
            out.append(f"{name}:{m if m<600 else '>600'}mo")
        print(f"  runway ${budget}: "+", ".join(out))
    # month-12 total costs
    tb=N*AVG/1000
    for name,s in [("WS",ws(tb)),("WS+B2",ws_b2_cost(tb,N)),("R2",r2(tb)+WS_SEAT)]:
        tot=s+VERCEL+var
        # break-even paying users: net per payer
        for price,lab in [(25000/26000,"25k VND"),(3.99,"$3.99")]:
            for fee,fl in [(0.05,"web5%"),(0.15,"store15%")]:
                net=price*(1-fee)
                pass
        be_vnd=tot/(25000/26000*0.85); be_usd=tot/(3.99*0.85)
        print(f"  m12 {name}: storage ${s:,.0f} total ${tot:,.0f}/mo -> break-even payers @25k₫(15%fee) {be_vnd:,.0f} ({be_vnd/N:.1%}), @$3.99 {be_usd:,.0f} ({be_usd/N:.1%})")
# legacy
print()
for lab,p in [("WS addon",0.03),("R2 std",0.0185),("R2 IA",0.01),("B2",0.00695),("Wasabi",0.00799),("GCS Coldline",0.004),("GCS Archive",0.0012),("S3 DeepArch",0.00099),("VNG Gold",1000/26000),("VNG InstArch",530/26000)]:
    one=1*240*p; voice20=0.075/12*sum(range(1,241))*p; vid20=4.7/12*sum(range(1,241))*p; vid1=4.7*240*p
    print(f"{lab:13s} $/TBmo {p*1000:6.2f}  1GBx20y ${one:6.2f}  voice-user 20y ${voice20:6.2f}  video-user 20y ${vid20:8.2f}  1yr-video kept20y ${vid1:6.2f}")
print("$300 buys TB:", {k:round(300/v,1) for k,v in {"WS addon":30,"R2":18.5,"B2":6.95,"Wasabi":7.99,"GCS Std":20,"GCS Arch":1.2,"S3 DA":0.99}.items()})
for mbps,lab in [(1.5,"720p1.5"),(0.8,"480p0.8"),(2.0,"720p2.0")]:
    mbmin=mbps*60/8; print(lab, f"{mbmin:.2f} MB/min; heavy user GB/yr {4.7*mbmin/15:.2f}")
print("opus24 MB/min", 24*60/8/1000, "opus16", 16*60/8/1000)
