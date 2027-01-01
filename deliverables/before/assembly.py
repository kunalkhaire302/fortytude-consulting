"""Offline, original Fortytude illustration. Run with Blender's bpy 4.5 module."""
import bpy as b, math, random, sys, os
from mathutils import Vector
random.seed(7)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=10 if 'proof' in sys.argv else 42
s.cycles.use_denoising=True
s.cycles.max_bounces=7
s.cycles.transparent_max_bounces=8
s.render.film_transparent=True
s.render.resolution_x=s.render.resolution_y=800 if 'proof' in sys.argv else 1800
s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG'
s.render.filepath=os.path.abspath('.qa/assembly.png')
s.view_settings.view_transform='Khronos PBR Neutral'
s.world=b.data.worlds.new('Softbox')
s.world.use_nodes=True
s.world.node_tree.nodes['Background'].inputs[0].default_value=(.72,.74,.77,1)
s.world.node_tree.nodes['Background'].inputs[1].default_value=.6
def material(name,c,metal=0,rough=.3,light=0,glass=0,grain=False):
    m=b.data.materials.new(name)
    m.use_nodes=True
    tree=m.node_tree
    p=tree.nodes['Principled BSDF']
    for key,val in [('Base Color',(*c,1)),('Metallic',metal),('Roughness',rough),('Emission Color',(*c,1)),('Emission Strength',light),('Transmission Weight',glass)]:
        p.inputs[key].default_value=val
    if grain:
        n=tree.nodes.new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value=235
        bump=tree.nodes.new('ShaderNodeBump')
        bump.inputs['Distance'].default_value=.008
        bump.inputs['Strength'].default_value=.32
        tree.links.new(n.outputs['Fac'],bump.inputs['Height'])
        tree.links.new(bump.outputs['Normal'],p.inputs['Normal'])
    return m
dark=material('Graphite',(.032,.035,.037),.76,.38,grain=True)
ink=material('Ceramic',(.006,.008,.009),.48,.33)
edge=material('Titanium',(.245,.26,.26),.93,.21)
steel=material('Aluminium',(.56,.59,.58),.83,.23)
white=material('Enamel',(.95,.96,.92),.15,.26,.16)
glass=material('Quartz',(.83,.91,.88),.02,.095,0,.96)
lime=material('Signal',(.51,.98,.018),.06,.17,.44,.32)
light=material('Indicator',(.47,1,.003),.02,.17,1.25)
smoke=material('Smoked glass',(.19,.21,.2),.22,.15,0,.54)
def poly(points,z,h,m,bevel=0):
    n=len(points)
    verts=[(x,y,z+v*h/2) for v in (-1,1) for x,y in points]
    faces=[list(range(n))[::-1],list(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh=b.data.meshes.new('Mill')
    mesh.from_pydata(verts,[],faces)
    mesh.materials.append(m)
    obj=b.data.objects.new(m.name,mesh)
    s.collection.objects.link(obj)
    if bevel:
        mod=obj.modifiers.new('Chamfer','BEVEL')
        mod.width=bevel
        mod.segments=4
        mod.harden_normals=True
        obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    return obj
def rect(w,d,r):
    return [(i*(w/2-r)+r*math.cos(a),j*(d/2-r)+r*math.sin(a)) for k,(i,j) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for a in [(k+t/12)*math.pi/2 for t in range(13)]]
def plate(w,z,h,m,r=.17,bevel=.022):
    return poly(rect(w,w,r),z,h,m,min(bevel,h*.47))
def box(x,y,z,w,d,h,m):
    poly([(x+i*w/2,y+j*d/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],z,h,m)
def dot(x,y,z,r,h,m):
    poly([(x+r*math.cos(t*math.pi/16),y+r*math.sin(t*math.pi/16)) for t in range(32)],z,h,m)
def wire(path,r,m):
    curve=b.data.curves.new('Trace','CURVE')
    curve.dimensions='3D'
    curve.bevel_depth=r
    curve.bevel_resolution=2
    spline=curve.splines.new('POLY')
    spline.points.add(len(path)-1)
    for q,xyz in zip(spline.points,path): q.co=(*xyz,1)
    curve.materials.append(m)
    s.collection.objects.link(b.data.objects.new('Path',curve))
def rim(w,z,m,r=.007):
    pts=rect(w,w,.14)
    wire([(x,y,z) for x,y in pts+[pts[0]]],r,m)
def fittings(w,z):
    for x in [-w,w]:
        for y in [-w,w]:
            for i,(r,m) in enumerate([(.084,ink),(.068,steel),(.055,edge),(.026,ink)]):
                dot(x,y,z+i*.004,r,.008,m)
def traces(z,side,m):
    for k in range(4):
        for i in range(-8,9):
            v=i*.16
            x=random.uniform(.48,1.1)
            points=[(v*.54,.3),(v*.54,x),(v,x+abs(v*.46)),(v,side)]
            coords=[(a*math.cos(k*math.pi/2)-d*math.sin(k*math.pi/2),a*math.sin(k*math.pi/2)+d*math.cos(k*math.pi/2),z) for a,d in points]
            wire(coords,.006,m)
            dot(*coords[-1],.025,.006,m)
# Base with connectors
plate(4.06,-1.55,.09,ink)
plate(4.18,-1.47,.102,edge)
plate(4.2,-1.30,.25,dark)
plate(4.17,-1.167,.027,steel)
plate(4.14,-1.138,.038,ink)
rim(3.98,-1.115,edge)
traces(-1.113,1.87,edge)
fittings(1.81,-1.11)
for i in range(50):
    v=-1.75+i*.071
    box(v,-2.102,-1.31,.034,.01,.15,ink)
    if i<22: box(2.101,v,-1.31,.012,.032,.13,edge)
    if 38<i<44: box(2.103,v,-1.31,.015,.035,.05,light)
# Glass circuit board
plate(4.05,-.56,.2,glass)
rim(4.02,-.47,steel)
rim(4.01,-.653,edge)
rim(3.86,-.456,white)
traces(-.454,1.78,steel)
fittings(1.77,-.455)
plate(1.92,-.435,.046,smoke)
# Signal layer
plate(3.96,.30,.235,lime)
rim(3.94,.2,light,.012)
rim(3.91,.41,light,.012)
rim(3.72,.422,white)
for i in range(-14,15):
    for j in range(-14,15):
        if max(abs(i),abs(j))>=10: dot(i*.119,j*.119,.419,.012,.003,light)
# Graphite model
plate(3.47,1.04,.08,ink)
plate(3.65,1.116,.085,edge)
plate(3.68,1.183,.06,ink)
plate(3.7,1.366,.313,dark,.19,.048)
rim(3.58,1.522,edge,.008)
rim(3.40,1.524,ink,.006)
fittings(1.53,1.525)
for i in range(26):
    x=-1.43+i*.048
    box(x,-1.852,1.342,.022,.009,.109,ink)
for i in range(3):box(1.851,-1.41+i*.11,1.34,.013,.064,.047,light)
for i in range(20):box(1.851,.2+i*.062,1.34,.01,.023,.144,ink)
# Stamped F, shared proportions with the brand package
for coords in [[(8,2),(40,2),(34,12),(2,12)],[(2,16),(31,16),(25,26),(13,26),(13,38),(2,38)]]:
    poly([((x-19)*.041,(20-y)*.041) for x,y in reversed(coords)],1.532,.014,white,.004)
for obj in s.collection.objects:
    heights=[v.co.z for v in obj.data.vertices] if obj.type=='MESH' else [p.co.z for p in obj.data.splines[0].points]
    height=sum(heights)/len(heights)
    obj.location.z = .16 if height>.9 else (.055 if height>0 else (-.045 if height>-.8 else -.14))
for x,y,z,power,size in [(-5,-4,8,780,5),(4,5,5,950,4),(2,-5,1,160,4),(-4,3,1,280,3)]:
    b.ops.object.light_add(type='AREA',location=(x,y,z))
    ob=b.context.object
    ob.data.energy=power
    ob.data.shape='DISK'
    ob.data.size=size
    ob.rotation_euler=(-ob.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(7.6,-10,5.65))
s.camera=b.context.object
s.camera.rotation_euler=(-s.camera.location).to_track_quat('-Z','Y').to_euler()
s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=6.55
b.ops.render.render(write_still=True)

