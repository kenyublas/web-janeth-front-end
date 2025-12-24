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

# 2. Modelo de la base de datos
class PacienteDB(Base):
    __tablename__ = "pacientes"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String)
    email = Column(String, unique=True)
    accesibilidad = Column(String) 
    notas_ia = Column(Text, nullable=True)

# Crear archivo de base de datos
Base.metadata.create_all(bind=engine)

# ESTA ES LA LÍNEA QUE TE FALTABA
app = FastAPI()

# Dependencia para la DB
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
    nuevo = PacienteDB(nombre=nombre, email=email, accesibilidad=accesibilidad)
    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    return {"status": "success", "mensaje": f"Paciente {nombre} guardado"}