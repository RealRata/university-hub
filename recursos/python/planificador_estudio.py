"""Planificador de estudio por terminal. Python 3.10+; solo biblioteca estándar.
Uso: python planificador_estudio.py agregar "Álgebra" "Resolver guía 2" 2026-12-05
     python planificador_estudio.py listar
     python planificador_estudio.py completar 1
"""
import argparse, json
from pathlib import Path
from datetime import date
DB = Path(__file__).with_name("tareas_estudio.json")

def cargar():
    return json.loads(DB.read_text(encoding="utf-8")) if DB.exists() else []

def guardar(tareas):
    DB.write_text(json.dumps(tareas, ensure_ascii=False, indent=2), encoding="utf-8")

def main():
    p = argparse.ArgumentParser(description="Organiza materias, entregas y progreso.")
    sub = p.add_subparsers(dest="accion", required=True)
    a = sub.add_parser("agregar"); a.add_argument("materia"); a.add_argument("tarea"); a.add_argument("fecha")
    sub.add_parser("listar")
    c = sub.add_parser("completar"); c.add_argument("id", type=int)
    args = p.parse_args(); tareas = cargar()
    if args.accion == "agregar":
        date.fromisoformat(args.fecha)
        tareas.append({"id": max([t["id"] for t in tareas], default=0)+1, "materia":args.materia, "tarea":args.tarea, "fecha":args.fecha, "hecha":False})
        guardar(tareas); print("Tarea registrada.")
    elif args.accion == "listar":
        for t in sorted(tareas, key=lambda x:x["fecha"]):
            print(f'[{ "x" if t["hecha"] else " "}] #{t["id"]} {t["fecha"]} | {t["materia"]}: {t["tarea"]}')
        print(f"Avance: {sum(t['hecha'] for t in tareas)}/{len(tareas)}")
    else:
        encontrada = next((t for t in tareas if t["id"] == args.id), None)
        if not encontrada: raise SystemExit("No existe ese ID.")
        encontrada["hecha"] = True; guardar(tareas); print("¡Progreso actualizado!")
if __name__ == "__main__": main()
