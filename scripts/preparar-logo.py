#!/usr/bin/env python3
"""
Prepara los recursos del logotipo oficial de D’Villegas Corporativo Law.

USO
---
1. Guardar la imagen oficial del logo (PNG o JPG, la de mayor resolución
   disponible) como:  public/logo-fuente.png
2. Ejecutar:  npm run logo

QUÉ HACE
--------
Sobre la imagen oficial, sin rediseñar nada y sin deformar proporciones:

  - Recorta únicamente el espacio blanco exterior.
  - Genera el lockup completo:      logo-dvillegas-oficial.png / .webp
  - Genera el monograma D’V solo:   monograma-dvillegas-oficial.png / .webp
  - Genera la textura de fondo:     monograma-textura.png  (fondo transparente,
                                    se usa al 5 % de opacidad en las secciones azules)
  - Genera la imagen para redes:    og-image.png  (logo centrado sobre marfil)
  - Genera el favicon:              favicon.png

No modifica colores, no aplica sombras, brillos ni filtros, y no reescala de
forma no proporcional.
"""

import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit('Falta Pillow. Instalar con:  pip install --user Pillow')

RAIZ = Path(__file__).resolve().parent.parent
PUBLIC = RAIZ / 'public'

# Candidatos de archivo fuente, en orden de preferencia.
CANDIDATOS = [
    'logo-fuente.png',
    'logo-fuente.jpg',
    'logo-fuente.jpeg',
    'logo-fuente.webp',
]

# Un píxel se considera "vacío" si todos sus canales superan este valor.
UMBRAL_BLANCO = 243
MARGEN = 6  # píxeles de aire que se conservan alrededor del contenido

MARFIL = (244, 240, 232)


def buscar_fuente() -> Path:
    for nombre in CANDIDATOS:
        ruta = PUBLIC / nombre
        if ruta.exists():
            return ruta
    sys.exit(
        'No se encontró la imagen oficial.\n'
        'Guardar el logo como  public/logo-fuente.png  y volver a ejecutar.'
    )


def perfil_de_tinta(img: Image.Image):
    """Devuelve (filas, columnas) con la cantidad de píxeles con tinta."""
    ancho, alto = img.size
    pixeles = img.load()
    filas = [0] * alto
    columnas = [0] * ancho
    for y in range(alto):
        for x in range(ancho):
            r, g, b = pixeles[x, y][:3]
            if r < UMBRAL_BLANCO or g < UMBRAL_BLANCO or b < UMBRAL_BLANCO:
                filas[y] += 1
                columnas[x] += 1
    return filas, columnas


def recortar_vacio(img: Image.Image, filas, columnas) -> Image.Image:
    ys = [i for i, v in enumerate(filas) if v > 0]
    xs = [i for i, v in enumerate(columnas) if v > 0]
    if not ys or not xs:
        sys.exit('La imagen parece estar en blanco.')
    izq = max(0, min(xs) - MARGEN)
    der = min(img.width, max(xs) + 1 + MARGEN)
    arr = max(0, min(ys) - MARGEN)
    aba = min(img.height, max(ys) + 1 + MARGEN)
    return img.crop((izq, arr, der, aba))


def separar_monograma(img: Image.Image, filas):
    """
    El logo es un lockup vertical: monograma arriba, wordmark abajo.
    Se busca la banda horizontal vacía más ancha del tercio central-superior
    y se corta ahí. Si no se encuentra, devuelve None.
    """
    alto = len(filas)
    inicio_busqueda = int(alto * 0.35)
    fin_busqueda = int(alto * 0.80)

    mejor = None  # (longitud, inicio, fin)
    actual = None
    for y in range(inicio_busqueda, fin_busqueda):
        if filas[y] == 0:
            if actual is None:
                actual = y
        else:
            if actual is not None:
                largo = y - actual
                if mejor is None or largo > mejor[0]:
                    mejor = (largo, actual, y)
                actual = None
    if actual is not None:
        largo = fin_busqueda - actual
        if mejor is None or largo > mejor[0]:
            mejor = (largo, actual, fin_busqueda)

    if mejor is None or mejor[0] < alto * 0.015:
        return None

    corte = mejor[1] + mejor[0] // 2
    return img.crop((0, 0, img.width, corte))


def recortar_lateral(img: Image.Image) -> Image.Image:
    """Quita el blanco lateral sobrante de un recorte (p. ej. el monograma)."""
    filas, columnas = perfil_de_tinta(img)
    return recortar_vacio(img, filas, columnas)


def con_fondo_transparente(img: Image.Image) -> Image.Image:
    """
    Convierte el blanco del fondo en transparencia con una rampa suave.
    Solo se usa para la textura decorativa al 5 % de opacidad: conserva los
    colores originales del logo y evita bordes duros.
    """
    img = img.convert('RGBA')
    pixeles = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, _ = pixeles[x, y]
            minimo = min(r, g, b)
            if minimo >= UMBRAL_BLANCO:
                alfa = 0
            elif minimo <= UMBRAL_BLANCO - 40:
                alfa = 255
            else:
                alfa = int((UMBRAL_BLANCO - minimo) * 255 / 40)
            pixeles[x, y] = (r, g, b, alfa)
    return img


def guardar(img: Image.Image, nombre: str, webp: bool = True):
    destino = PUBLIC / nombre
    img.save(destino, optimize=True)
    print(f'  ✓ {nombre}  ({img.width}×{img.height})')
    if webp:
        base = destino.with_suffix('.webp')
        img.save(base, format='WEBP', quality=92, method=6)
        print(f'  ✓ {base.name}')


def redimensionar_alto(img: Image.Image, alto: int) -> Image.Image:
    """Redimensiona conservando exactamente la proporción."""
    ancho = round(img.width * alto / img.height)
    return img.resize((ancho, alto), Image.LANCZOS)


def main():
    fuente = buscar_fuente()
    print(f'Fuente: {fuente.name}')

    original = Image.open(fuente).convert('RGB')
    filas, columnas = perfil_de_tinta(original)

    completo = recortar_vacio(original, filas, columnas)
    print(f'Recortado: {original.size} → {completo.size}')

    # 1. Lockup completo (máx. 1400 px de ancho, sin ampliar)
    lockup = completo
    if lockup.width > 1400:
        alto = round(lockup.height * 1400 / lockup.width)
        lockup = lockup.resize((1400, alto), Image.LANCZOS)
    guardar(lockup, 'logo-dvillegas-oficial.png')

    # 2. Monograma
    filas_c, _ = perfil_de_tinta(completo)
    monograma = separar_monograma(completo, filas_c)
    if monograma is None:
        print('  ! No se detectó la separación monograma/wordmark.')
        print('    Se usa el lockup completo como versión compacta.')
        monograma = completo
    else:
        monograma = recortar_lateral(monograma)
    if monograma.height > 800:
        monograma = redimensionar_alto(monograma, 800)
    guardar(monograma, 'monograma-dvillegas-oficial.png')

    # 3. Textura decorativa (fondo transparente)
    textura = con_fondo_transparente(redimensionar_alto(monograma, 520))
    guardar(textura, 'monograma-textura.png', webp=False)

    # 4. Imagen para redes sociales
    og = Image.new('RGB', (1200, 630), MARFIL)
    logo_og = lockup.copy()
    escala = min(760 / logo_og.width, 420 / logo_og.height)
    logo_og = logo_og.resize(
        (round(logo_og.width * escala), round(logo_og.height * escala)), Image.LANCZOS
    )
    og.paste(logo_og, ((1200 - logo_og.width) // 2, (630 - logo_og.height) // 2))
    guardar(og, 'og-image.png', webp=False)

    # 5. Favicon
    favicon = Image.new('RGB', (64, 64), (255, 255, 255))
    mono = monograma.copy()
    escala = min(56 / mono.width, 56 / mono.height)
    mono = mono.resize((round(mono.width * escala), round(mono.height * escala)), Image.LANCZOS)
    favicon.paste(mono, ((64 - mono.width) // 2, (64 - mono.height) // 2))
    guardar(favicon, 'favicon.png', webp=False)

    print('\nListo. El sitio toma los archivos oficiales automáticamente.')
    print('Para el favicon, cambiar en index.html:')
    print('  <link rel="icon" type="image/png" href="/favicon.png" />')


if __name__ == '__main__':
    main()
