import json, urllib.request, urllib.error, time
RKEY='rnd_qdAMO1KSAz3OO8Gsg361PRaPHzu6'
SID='srv-dcrmduqvcj2c73for2vg'
def api(method, path, data=None):
    req=urllib.request.Request('https://api.render.com'+path, method=method,
        data=json.dumps(data).encode() if data else None,
        headers={'Authorization':'Bearer '+RKEY,'Accept':'application/json','Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(req) as r: return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        try: return e.code, json.load(e)
        except: return e.code, {'body': e.read().decode()}
vars=[
 {'key':'PCLOUD_CODE','value':'kZ4A867ZjmsakbpCVIuGEjYSWGUryJmyG71X'},
 {'key':'PCLOUD_FOLDER','value':'3187456675'},
 {'key':'ADMIN_KEY','value':'DARK2026'},
 {'key':'POLLINATIONS_API_KEY','value':'sk_JPMQK9xka5VFzrd2tvepCmlB3mJrp9cd'},
 {'key':'NTC_KEY','value':'ntc_live_5rguyBszzNBj3ADSARztlJGLVqLoHjlG'},
 {'key':'NTC_EMAIL','value':'moneyaddict@gmail.com'},
 {'key':'NTC_DID','value':'dev-6dc5e04b9a'},
]
print('env set:', api('PUT', f'/v1/services/{SID}/env-vars', vars))
print('deploy:', api('POST', f'/v1/services/{SID}/deploys', {}))