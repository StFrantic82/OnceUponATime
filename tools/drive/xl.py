import json
from openpyxl import Workbook
from openpyxl.styles import Font,Alignment,PatternFill
from openpyxl.formatting.rule import CellIsRule
from openpyxl.utils import get_column_letter as CL
D=json.load(open("/home/claude/drive/data.json"));E,F=D["en"],D["fr"];fr={t["n"]:t for t in F["tiles"]}
wb=Workbook();wb.remove(wb.active)
COL={"Charm":"6AA84F","Strength":"FF0000","Cunning":"F1C232","Intelligence":"3C78D8","Magic":"9900FF"};SIDE={"Good":"3D85C6","Bad":"990000"}
def sheet(name,heads,rows,widths,fill,cf=None):
    w=wb.create_sheet(name);w.append(heads)
    for r in rows:w.append(r)
    for r in w.iter_rows(min_row=1,max_row=len(rows)+1,max_col=len(heads)):
        for c in r:
            c.font=Font(name="Calibri",size=10,bold=c.row==1 or heads[c.column-1] in("Name","Chapter","Writer","Tag"),color="FFFFFF" if c.row==1 else "000000");c.alignment=Alignment(horizontal="center",vertical="center",wrap_text=True)
            if c.row==1:c.fill=PatternFill("solid",fgColor=fill)
    for i,x in enumerate(widths):w.column_dimensions[CL(i+1)].width=x
    w.freeze_panes="A2";w.sheet_properties.tabColor=fill
    if cf:
        for k,v in COL.items():w.conditional_formatting.add(cf,CellIsRule(operator="equal",formula=[f'"{k}"'],font=Font(color=v,bold=True)))
        for k,v in SIDE.items():w.conditional_formatting.add(cf,CellIsRule(operator="equal",formula=[f'"{k}"'],font=Font(color=v)))
    return w
tg=lambda t:[E["tags"][x] for x in t["g"]];sd=lambda t:[E["L"][x] for x in t["s"]];pad=lambda l,n:l+[None]*(n-len(l))
T={k:[t for t in E["tiles"] if t["t"]==k] for k in "CLOA"}
for k,n,top,fill in(("C","Commons",2,"667078"),("L","Legendaries",7,"B8860B")):
    nt=2 if k=="C" else 3;last="DEFG"[nt-1+1]if nt==2 else "H"
    rows=[[t["k"],t["name"],fr[t["n"]]["name"]]+pad(tg(t),3)+pad(sd(t),2)+[f'={top}-COUNTA(D{i}:H{i})'] for i,t in enumerate(T[k],2)]
    sheet(n,["Copies","Name","Nom (FR)","Tag 1","Tag 2","Tag 3","Side 1","Side 2","VP"],rows,[8,26,30,13,13,13,10,10,7],fill,f"D2:H{len(rows)+1}")
rows=[[1,t["name"],fr[t["n"]]["name"],E["tags"][t["g"]],t["text"],fr[t["n"]]["text"]] for t in T["O"]]
sheet("Items",["Copies","Name","Nom (FR)","Tag","Scoring","Décompte (FR)"],rows,[8,26,28,13,34,36],"B5552B",f"D2:D{len(rows)+1}")
rows=[[1,t["name"],fr[t["n"]]["name"],t["text"],fr[t["n"]]["text"]] for t in T["A"]]
sheet("Adventures",["Copies","Name","Nom (FR)","Scoring","Décompte (FR)"],rows,[8,28,28,46,48],"6B4A8A")
N={"*":"Any tile","P":"Any character","C":"Common","L":"Legendary","O":"Item","A":"Adventure","X":"Item or Adventure","G":"Good","B":"Bad","":None}
rows=[[int(v)]+[N[x] for x in s]+[f"=COUNTA(B{i}:E{i})"] for i,(v,s) in enumerate(E["ch"].items(),2)]
sheet("Chapters",["Chapter","Top","Left","Right","Bottom","Spaces"],rows,[10,18,18,18,18,9],"7A3A24",f"B2:E11")
sheet("Writers",["Writer","Goal","Objectif (FR)"],[[a,b,c[1]] for (a,b),c in zip(E["wr"],F["wr"])],[28,44,48],"2F4D3A")
rows=[]
for i,k in enumerate(["R","C","F","I","M"],2):
    f=lambda s,c,a="":f"=SUMPRODUCT(({s}!{c}=$A{i})*{s}!{a})"
    rows.append([E["tags"][k],f("Commons","$D$2:$F$60","$A$2:$A$60"),f("Legendaries","$D$2:$F$60","$A$2:$A$60"),f"=COUNTIF(Items!$D$2:$D$60,$A{i})",f"=SUM(B{i}:D{i})"])
for i,k in enumerate(["Good","Bad"],7):
    rows.append([k,f"=SUMPRODUCT((Commons!$G$2:$H$60=$A{i})*Commons!$A$2:$A$60)",f"=SUMPRODUCT((Legendaries!$G$2:$H$60=$A{i})*Legendaries!$A$2:$A$60)",None,f"=SUM(B{i}:D{i})"])
rows.append(["Tiles in the bag","=SUM(Commons!$A$2:$A$60)","=SUM(Legendaries!$A$2:$A$60)","=SUM(Items!$A$2:$A$60)","=SUM(B9:D9)+SUM(Adventures!$A$2:$A$60)"])
sheet("Balance",["Tag","Commons","Legendaries","Items","Total"],rows,[18,12,13,10,10],"444444","A2:A8")
wb.save("/home/claude/drive/tiles.xlsx")
