import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from mh import *
print(BONES)
for b in ['upperarm_l','lowerarm_l','hand_l','thigh_l','calf_l','foot_l','spine_01','neck_01']: print(b, head(BV,b).round(2), _r[b].get('parent') if '_r' in globals() else '')
print(BV[:13380].min(0),BV[:13380].max(0), set(BG))
