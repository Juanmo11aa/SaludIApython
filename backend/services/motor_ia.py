def calcular_riesgo_ia(edad, imc, presion):
    # Motor de inferencia basado en ponderación
    puntos = (edad * 0.2) + (imc * 1.5) + (presion * 0.4)
    
    if puntos > 110: return "Alto"
    if puntos > 85: return "Medio"
    return "Bajo"