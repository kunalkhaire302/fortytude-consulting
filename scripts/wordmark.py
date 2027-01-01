"""Generate outlined lettering from local OFL Geist with fonttools and brotli."""
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from pathlib import Path
font=TTFont("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")
def line(text,size,y,weight,spacing):
    face=instantiateVariableFont(font,{"wght":weight})
    gs=face.getGlyphSet()
    scale=size/face['head'].unitsPerEm
    pen=SVGPathPen(gs,ntos=lambda v:str(round(v,2)))
    x=0
    for ch in text:
        g=gs[face.getBestCmap()[ord(ch)]]
        g.draw(TransformPen(pen,(scale,0,0,-scale,x,y)))
        x+=scale*g.width+spacing
    print(text,x)
    return pen.getCommands()
Path('scripts/wordmark.path').write_text(line('Fortytude',26,21,675,-1.08)+line('CONSULTING',9.5,37.1,615,3.62))

