#!/usr/bin/env python3
"""填写指导：字段变化同步类型、模板、字典；结构通过不代表现场核验完成。"""
import json
from pathlib import Path
from collections import Counter
ROOT = Path(__file__).resolve().parents[1]
errors = []
def check(ok, message):
    if not ok: errors.append(message)
def load(path):
    try: return json.loads(path.read_text())
    except (ValueError, OSError) as e:
        errors.append(f'{path.name}: {e}'); return None
rows = load(ROOT / 'content/candidates.json') or []
check(len(rows) == 20, 'candidate pool must contain 20 entries (current baseline)')
ids = [a['id'] for a in rows]
check(len(ids) == len(set(ids)), 'duplicate candidate IDs')
check(Counter(a['type'] for a in rows) == {'experience': 15, 'quest': 5}, 'expected 15 Experience / 5 Quest')
check(set(a['district'] for a in rows) == {'Little India','Chinatown','Kampong Glam','Sentosa','Civic District'}, 'five district values required')
by_id = {a['id']: a for a in rows}
count = 0
for path in sorted((ROOT / 'content/activities').glob('*.json')):
    a = load(path)
    if not a: continue
    count += 1
    tag = path.name
    required = {'id','version','title','description','district','area','theme','tags','status','type','mode','location','hours','durationMin','cost','image','referenceNotes','xp','completion','verification'}
    check(required <= a.keys(), f'{tag}: missing required fields {required - a.keys()}')
    if not required <= a.keys(): continue
    check(a['id'] == path.stem and a['id'] in by_id, f'{tag}: filename/ID mismatch')
    if a['id'] in by_id:
        for key in ('title','district','type'):
            check(a[key] == by_id[a['id']][key], f'{tag}: candidate mismatch {key}')
    check(isinstance(a['version'], int) and a['version'] > 0, f'{tag}: invalid version')
    check('difficulty' not in a, f'{tag}: difficulty removed in revised baseline')
    check(a['type'] in ('experience','quest'), f'{tag}: invalid type')
    exp = a['type'] == 'experience'
    check(a['mode'] == ('Discover' if exp else 'Explore'), f'{tag}: incorrect mode')
    check(a['xp'] == (15 if exp else 30), f'{tag}: expected type-based 15/30 XP')
    check(a['completion'] == ('self_confirm' if exp else 'rule_answer'), f'{tag}: incorrect completion method')
    check(a['area'] in ('Core','Extended'), f'{tag}: invalid area')
    check(bool(a['title'].strip()) and bool(a['description'].strip()), f'{tag}: empty English copy')
    check(len(a['tags']) <= 3, f'{tag}: use no more than 3 display tags')
    c = a['cost']
    check(c.get('category') in ('Free','Paid','Optional','Unknown'), f'{tag}: invalid cost category')
    check(c.get('status') in ('UNKNOWN','PENDING_VERIFICATION','VERIFIED'), f'{tag}: invalid cost status')
    check(c.get('amount') == 'UNKNOWN' or isinstance(c.get('amount'), (int,float)), f'{tag}: amount must be number or UNKNOWN')
    if c.get('amount') == 0:
        check(c.get('status') == 'VERIFIED' and c.get('category') == 'Free', f'{tag}: unverified zero cost')
    coords = a['location'].get('coordinates')
    if coords != 'UNKNOWN':
        check(isinstance(coords,dict) and isinstance(coords.get('latitude'),(int,float)) and isinstance(coords.get('longitude'),(int,float)), f'{tag}: invalid coordinates')
        if isinstance(coords,dict) and isinstance(coords.get('latitude'),(int,float)) and isinstance(coords.get('longitude'),(int,float)):
            check(-90 <= coords['latitude'] <= 90 and -180 <= coords['longitude'] <= 180 and (coords['latitude'],coords['longitude']) != (0,0), f'{tag}: coordinate range / placeholder invalid')
    if not exp:
        q = a.get('quest',{})
        check(q.get('kind') in ('multiple_choice','visual_matching','short_answer'), f'{tag}: quest kind missing')
        check(1 <= len(q.get('hints',[])) <= 3, f'{tag}: expect 1–3 hints')
        if q.get('kind') in ('multiple_choice','visual_matching'):
            option_ids = [o['id'] for o in q.get('options',[])]
            check(len(option_ids) >= 2 and len(set(option_ids)) == len(option_ids), f'{tag}: invalid options')
            check(q.get('correctOptionId') in option_ids, f'{tag}: unknown correct option')
        if q.get('kind') == 'short_answer': check(bool(q.get('acceptedAnswers')), f'{tag}: accepted answers required')
    if a['status'] in ('Verified','Active'):
        v = a['verification']
        expected_gates = {'locationAndAccess','fieldPlayable','rulesReviewed','costAndRights','independentPlaytest'}
        check(v.get('status') == 'Verified' and set(v.get('gates',{})) == expected_gates and all(x is True for x in v.get('gates',{}).values()), f'{tag}: five release gates missing')
        check(v.get('verifiedDate') not in ('UNKNOWN',None,'') and bool(v.get('sourceUrls')), f'{tag}: dated evidence required')
        check(coords != 'UNKNOWN' and a['hours'] != 'UNKNOWN' and a['image'] != 'UNKNOWN' and c.get('status') == 'VERIFIED', f'{tag}: release-critical values unknown')
if errors:
    print('\n'.join('ERROR: '+e for e in errors)); raise SystemExit(1)
print(f'PASS: {len(rows)} candidate IDs, {count} structured drafts. Structure only; real-world verification remains pending.')
