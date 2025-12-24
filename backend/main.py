from fastapi import FastAPI, Depends
from sqlalchemy import create_engine, Column, Integer, String, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from typing import Optional

# 1. Configuración de la Base de Datos
DATABASE_URL = "sqlite:///./psicologa_janeth.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# 2. Modelo de la base de datos (La memoria)
class PacienteDB(Base):
    __tablename__ = "pacientes"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String)
    email = Column(String, unique=True)
    accesibilidad = Column(String) 
    notas_ia = Column(Text, nullable=True)

# Crear archivo de base de datos físicamente
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Dependencia para conectar a la DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def inicio():
    return {"mensaje": "Cerebro del sistema de Janeth activado y listo"}

@app.post("/registrar/")
def registrar_paciente(nombre: str, email: str, accesibilidad: str, db: Session = Depends(get_db)):
    # --- RAZONAMIENTO DE LA IA ---
    # La IA analiza la necesidad del usuario para adaptar la página
    sugerencia_ia = ""
    if accesibilidad.lower() == "visual":
        sugerencia_ia = f"SISTEMA: Activar modo lectura de voz para {nombre}. Priorizar descripciones de imágenes."
    elif accesibilidad.lower() == "auditiva":
        sugerencia_ia = f"SISTEMA: Activar subtítulos en tiempo real y alertas visuales para {nombre}."
    else:
        sugerencia_ia = "SISTEMA: Interfaz estándar activada."

    # 2. Guardamos al paciente con la instrucción de la IA
    nuevo = PacienteDB(
        nombre=nombre, 
        email=email, 
        accesibilidad=accesibilidad, # Guardamos el dato original
        notas_ia=sugerencia_ia  # Guardamos el razonamiento
    )
    
    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    
    return {
        "status": "success", 
        "mensaje": f"Hola {nombre}, he configurado la página para tus necesidades.",
        "ia_razonamiento": sugerencia_ia
    }

# --- NUEVO: FUNCIÓN PARA QUE JANETH VEA A SUS PACIENTES ---
@app.get("/pacientes/")
def listar_pacientes(db: Session = Depends(get_db)):
    return db.query(PacienteDB).all()