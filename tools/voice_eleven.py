"""ElevenLabs narrator. The key is NOT in this file: the cloud environment adds it to requests to api.elevenlabs.io.
python3 tools/voice_eleven.py voices [text]                 list the account's voices (optionally only those matching text)
python3 tools/voice_eleven.py library [text]                search Spanish (Mexican) voices in the public library
python3 tools/voice_eleven.py credits                       plan and credits left
python3 tools/voice_eleven.py say <ep dir> <voice id> [model=eleven_multilingual_v2] [lines=all] [out=voice.es.wav] [stability=0.4] [speed=1.05]
Spends about 1 credit per character: try 4-5 lines first (lines=5)."""
import sys,os,json,subprocess,urllib.request,urllib.parse,urllib.error
B="https://api.elevenlabs.io";R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")
def call(p,d=None):
    q=urllib.request.Request(B+p,data=json.dumps(d).encode() if d else None,headers={"Content-Type":"application/json","xi-api-key":os.environ.get("ELEVENLABS_API_KEY","added-by-environment")})
    try:return urllib.request.urlopen(q,timeout=120).read()
    except urllib.error.HTTPError as e:sys.exit(f"ElevenLabs answered {e.code}: {e.read().decode(errors='ignore')[:400]}")
c,a=(sys.argv[1:2] or [""])[0],sys.argv[2:]
if c in("voices","library"):
    s=urllib.parse.quote(" ".join(a))
    v=json.loads(call(f"/v2/voices?page_size=100&search={s}" if c=="voices" else f"/v1/shared-voices?page_size=30&language=es&accent=mexican&search={s}"))["voices"]
    for q in v:print(q["voice_id"],"|",q["name"],"|",q.get("labels") or {k:q.get(k) for k in("gender","age","accent","use_case","descriptive","free_users_allowed","usage_character_count_1y")})
elif c=="credits":
    q=json.loads(call("/v1/user/subscription"));print({k:q.get(k) for k in("tier","character_count","character_limit")})
elif c=="say":
    ep,v=a[:2];o=dict(q.split("=",1) for q in a[2:]);L=[q.strip() for q in open(ep+"/script.es.txt",encoding="utf8") if q.strip()];n=o.get("lines","all");L=L if n=="all" else L[:int(n)]
    t=" ".join(L);out=os.path.join(ep,o.get("out","voice.es.wav"));print(len(t),"characters")
    b=call(f"/v1/text-to-speech/{v}?output_format=mp3_44100_128",dict(text=t,model_id=o.get("model","eleven_multilingual_v2"),voice_settings=dict(stability=float(o.get("stability",.4)),similarity_boost=.8,style=.3,use_speaker_boost=True,speed=float(o.get("speed",1.05)))))
    open(out+".mp3","wb").write(b);subprocess.run(["ffmpeg","-v","error","-y","-i",out+".mp3",out+".raw.wav"],check=True);subprocess.run([sys.executable,R+"/tools/tighten.py",out+".raw.wav",out],check=True);os.remove(out+".mp3");os.remove(out+".raw.wav")
else:print(__doc__)
