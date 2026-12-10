import json
from rdkit import Chem
from rdkit.Chem import AllChem, Descriptors, rdMolDescriptors
AA=[("Gly","グリシン","NCC(=O)O","中性","−H",6.0),
("Ala","アラニン","N[C@@H](C)C(=O)O","中性","−CH₃",6.0),
("Val","バリン","N[C@@H](C(C)C)C(=O)O","中性","−CH(CH₃)₂",6.0),
("Leu","ロイシン","N[C@@H](CC(C)C)C(=O)O","中性","−CH₂CH(CH₃)₂",6.0),
("Ile","イソロイシン","CC[C@H](C)[C@H](N)C(O)=O","中性","−CH(CH₃)CH₂CH₃",6.0),
("Pro","プロリン","OC(=O)[C@@H]1CCCN1","中性","側鎖が N とつながって環になる",6.3),
("Phe","フェニルアラニン","N[C@@H](Cc1ccccc1)C(=O)O","中性","−CH₂−C₆H₅(ベンゼン環)",5.5),
("Trp","トリプトファン","N[C@@H](Cc1c[nH]c2ccccc12)C(=O)O","中性","−CH₂−(インドール環)",5.9),
("Met","メチオニン","N[C@@H](CCSC)C(=O)O","中性","−CH₂CH₂−S−CH₃",5.7),
("Ser","セリン","N[C@@H](CO)C(=O)O","中性","−CH₂OH",5.7),
("Thr","トレオニン","C[C@@H](O)[C@H](N)C(O)=O","中性","−CH(OH)CH₃",5.6),
("Cys","システイン","N[C@@H](CS)C(=O)O","中性","−CH₂SH",5.1),
("Tyr","チロシン","N[C@@H](Cc1ccc(O)cc1)C(=O)O","中性","−CH₂−C₆H₄−OH",5.7),
("Asn","アスパラギン","N[C@@H](CC(N)=O)C(=O)O","中性","−CH₂CONH₂",5.4),
("Gln","グルタミン","N[C@@H](CCC(N)=O)C(=O)O","中性","−CH₂CH₂CONH₂",5.7),
("Asp","アスパラギン酸","N[C@@H](CC(=O)O)C(=O)O","酸性","−CH₂COOH",2.8),
("Glu","グルタミン酸","N[C@@H](CCC(=O)O)C(=O)O","酸性","−CH₂CH₂COOH",3.2),
("Lys","リシン","NCCCC[C@H](N)C(=O)O","塩基性","−(CH₂)₄NH₂",9.7),
("Arg","アルギニン","N[C@@H](CCCNC(=N)N)C(=O)O","塩基性","−(CH₂)₃NHC(=NH)NH₂",10.8),
("His","ヒスチジン","N[C@@H](Cc1cnc[nH]1)C(=O)O","塩基性","−CH₂−(イミダゾール環)",7.6)]
ESS={"His","Ile","Leu","Lys","Met","Phe","Thr","Trp","Val"}
pat=Chem.MolFromSmarts("[NX3;!$(NC=O);!$(N=*)][CX4][CX3](=O)[OX2H1]")
out=[]
for ab,nm,smi,cl,r,pi in AA:
    m=Chem.AddHs(Chem.MolFromSmiles(smi))
    AllChem.EmbedMolecule(m,randomSeed=7);AllChem.MMFFOptimizeMolecule(m)
    Chem.Kekulize(m,clearAromaticFlags=True)
    c=m.GetConformer();P=c.GetPositions();P=P-P.mean(0)
    hits=m.GetSubstructMatches(pat)
    bb=set(hits[0]);ca=hits[0][1]
    # backbone: N, CA, C, O, OH + H on N, CA, OH
    for i in list(bb):
        for nb in m.GetAtomWithIdx(i).GetNeighbors():
            if nb.GetSymbol()=="H":bb.add(nb.GetIdx())
    if ab=="Pro":pass
    from rdkit.Chem import rdCIPLabeler
    rdCIPLabeler.AssignCIPLabels(m)
    cip=m.GetAtomWithIdx(ca).GetPropsAsDict().get("_CIPCode","")
    at=[[a.GetSymbol(),round(P[a.GetIdx()][0],2),round(P[a.GetIdx()][1],2),round(P[a.GetIdx()][2],2),0 if a.GetIdx() in bb else 1,1 if a.GetIdx()==ca else 0] for a in m.GetAtoms()]
    bd=[[b.GetBeginAtomIdx(),b.GetEndAtomIdx(),int(b.GetBondTypeAsDouble())] for b in m.GetBonds()]
    f=rdMolDescriptors.CalcMolFormula(Chem.RemoveHs(m))
    out.append({"ab":ab,"nm":nm,"cl":cl,"r":r,"pi":pi,"ess":ab in ESS,"cip":cip,"f":f,"mw":round(Descriptors.MolWt(m)),"a":at,"b":bd})
    print(ab,cip,f,len(at),len(bb))
json.dump(out,open('/tmp/aa/aa.json','w'),ensure_ascii=False,separators=(',',':'))

# ---------- 2D 構造式(炭素はすべて C で書く・ベンゼン環は六角形の略図・OH は必ず書く) ----------
from rdkit.Geometry import Point2D
from rdkit.Chem import rdDepictor
out2=[]
for k,(ab,nm,smi,cl,r,pi) in enumerate(AA):
    m=Chem.MolFromSmiles(smi)
    h=m.GetSubstructMatches(pat)[0];N,CA,C=h[0],h[1],h[2]
    cb=[nb.GetIdx() for nb in m.GetAtomWithIdx(CA).GetNeighbors() if nb.GetIdx() not in (N,C)]
    cm={N:Point2D(-1.5,0),CA:Point2D(0,0),C:Point2D(1.5,0)}
    if cb:cm[cb[0]]=Point2D(0,-1.5)
    rdDepictor.Compute2DCoords(m,coordMap=cm)
    P=m.GetConformer().GetPositions()
    ri=m.GetRingInfo();bz=set()
    for ring in ri.AtomRings():
        if len(ring)==6 and all(m.GetAtomWithIdx(i).GetSymbol()=="C" and m.GetAtomWithIdx(i).GetIsAromatic() for i in ring):bz|=set(ring)
    bb={N,CA,C}|{nb.GetIdx() for nb in m.GetAtomWithIdx(C).GetNeighbors()}
    mk=Chem.Mol(m);Chem.Kekulize(mk,clearAromaticFlags=True)
    A=[]
    for a in m.GetAtoms():
        i=a.GetIdx();nh=a.GetTotalNumHs();x,y=P[i][0],P[i][1]
        nbs=[P[n.GetIdx()] for n in a.GetNeighbors()];dx=sum(q[0]-x for q in nbs)
        pre=1 if (nh and a.GetDegree()==1 and dx>0.3) else 0
        if i==CA:nh=0
        A.append([a.GetSymbol(),nh,round(x,3),round(y,3),0 if i in bb else 1,1 if i==CA else 0,1 if i in bz else 0,pre])
    B=[]
    for b in mk.GetBonds():
        i,j=b.GetBeginAtomIdx(),b.GetEndAtomIdx();o=int(b.GetBondTypeAsDouble());cx=cy=None
        if o==2:
            for ring in sorted(ri.AtomRings(),key=len):
                if i in ring and j in ring:cx=round(sum(P[t][0] for t in ring)/len(ring),3);cy=round(sum(P[t][1] for t in ring)/len(ring),3);break
        B.append([i,j,o]+([cx,cy] if cx is not None else []))
    # α炭素の H(上)と、グリシンは側鎖の H(下)
    ca=len(A);A.append(["H",0,round(P[CA][0],3),1.1,0,0,0,0]);B.append([CA,ca,1])
    if ab=="Gly":A.append(["H",0,round(P[CA][0],3),-1.1,1,0,0,0]);B.append([CA,ca+1,1])
    out[k]["d2"]={"a":A,"b":B}
json.dump(out,open('/tmp/aa/aa.json','w'),ensure_ascii=False,separators=(',',':'))
print('2D ok')
