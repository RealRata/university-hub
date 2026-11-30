"""Resumen de movimientos desde CSV.
Formato esperado: fecha,categoria,tipo,monto,descripcion
tipo debe ser ingreso o gasto. Uso: python resumen_gastos.py movimientos.csv
"""
import csv, sys
from collections import defaultdict
from pathlib import Path
def main(filename):
    totales=defaultdict(float); movimientos=0
    with Path(filename).open(encoding="utf-8-sig",newline="") as f:
        reader=csv.DictReader(f)
        requeridas={"fecha","categoria","tipo","monto"}
        if not requeridas.issubset(reader.fieldnames or []):
            raise SystemExit("Faltan columnas. Requeridas: fecha,categoria,tipo,monto")
        for n,row in enumerate(reader, start=2):
            tipo=row["tipo"].strip().lower()
            if tipo not in {"ingreso","gasto"}: continue
            try: monto=float(row["monto"].replace(",",""))
            except ValueError: print(f"Fila {n}: monto inválido, se omite."); continue
            if monto<0: print(f"Fila {n}: usa montos positivos y especifica tipo."); continue
            totales[(tipo,row["categoria"].strip() or "Sin categoría")]+=monto
            movimientos+=1
    ingresos=sum(v for (t,_),v in totales.items() if t=="ingreso")
    gastos=sum(v for (t,_),v in totales.items() if t=="gasto")
    print(f"Movimientos válidos: {movimientos}\nIngresos: {ingresos:,.2f}\nGastos: {gastos:,.2f}\nBalance: {ingresos-gastos:,.2f}")
    print("\nDesglose:")
    for (tipo,cat),monto in sorted(totales.items()):
        print(f"  {tipo:8} | {cat:24} | {monto:,.2f}")
if __name__=="__main__":
    if len(sys.argv)!=2: raise SystemExit("Uso: python resumen_gastos.py movimientos.csv")
    main(sys.argv[1])
