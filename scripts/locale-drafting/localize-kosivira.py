import json, re, sys, os
from pathlib import Path
sys.path.insert(0,str(Path("work/kosivira-translation-py").resolve()))
import ctranslate2
import sentencepiece
names = ["Kosivira Golden Horizon Limited", "Kosivira Children’s Foundation", "Kosivira Digital Services", "Kosivira AutoParts", "Kosivira Automotive", "Kosivira Fashion", "Kosivira Retail", "Kosivira School", "Kosivira Epoxy", "Kosivira Water", "Kosivira Tech", "Kosivira DetectAid", "Kosivira Connect", "Kosivira Secure", "Kosivira DrivePass", "Kosivira Spring 50cl", "GV-1 Utility Platform", "Horizon Lounge Series", "KX Structural Anchor", "Terra Seeder 400", "HelioGrid 28 MWp", "Out of the Box Initiative Foundation", "Yaba College of Technology", "Miva Open University", "Favour Ezeonyebuchi", "Innoeki Clothings International", "Ageno Mining", "TS Academy", "Blind Date", "DetectAid", "DrivePass", "HelioGrid", "KOSIVIRA", "Kosivira", "Test A", "FormSubmit", "GitHub", "DevOps", "WhatsApp", "LinkedIn", "Facebook", "Instagram", "jane@company.com", "Jane Doe"]
pattern=re.compile("|".join(map(re.escape,names)))
omit=re.compile(r"^(?:@|[a-z]+:|#[0-9a-f]+$|mailto:|tel:|(?:ease.*|popLayout|React|motion|Escape|ShieldCheck|Target|Lightbulb|Handshake)$)|(?:^|\s)(?:flex|grid|absolute|relative|hidden|truncate|border-|block|inline-flex|h-\d|w-\d|mt-\d|pt-\d|max-w-|mx-auto|items-|sm:|xl:|opacity-|object-|group-hover)")
lang=sys.argv[1]
root=Path("work/kosivira-local-models")
packages=sorted((p for p in root.glob("translate-en_"+lang+"*") if p.is_dir()),key=lambda p:p.name)
p=packages[-1] if packages else root / ("en_"+lang)
sp=sentencepiece.SentencePieceProcessor(model_file=str(next(p.glob("*.model"))))
translator=ctranslate2.Translator(str(p/"model"),device="cpu",compute_type="int8",intra_threads=2)
def pass_batch(entries):
    tokens=[sp.encode(x,out_type=str) for x in entries]
    outputs=translator.translate_batch(tokens,beam_size=3,max_batch_size=24,replace_unknowns=True,max_decoding_length=350)
    return [sp.decode(o.hypotheses[0]).replace("▁"," ").strip() for o in outputs]
def preserve(s):
    hits=[]
    def token(m):
        hits.append(m.group())
        return "NASA"+str(len(hits)+671)
    return pattern.sub(token,s),hits
def restore(s,hits):
    for i, name in enumerate(hits):
        s=re.sub(r"NASA[\s\-]*(?:"+str(i+671)+")",lambda _:name,s,flags=re.I)
    return re.sub(r"\s+([,.'])",r"\1",s).strip()
for kind in ["corporate","demos"]:
    keys=json.loads(Path("work/kosivira-"+kind+"-strings.json").read_text(encoding="utf-8"))
    keys=[x for x in keys if not omit.search(x) and x not in names and re.search('[A-Za-z]',x)]
    if kind=="corporate":
        keys += [k for k in ["Chat on WhatsApp","Lagos, Nigeria","Please complete this field.","Please enter a valid email address."] if k not in keys]
    results={}
    for start in range(0,len(keys),40):
        batch=keys[start:start+40]
        bounded=[preserve(k) for k in batch]
        parts=[re.split(r"(?<=[.!?])\s+(?=[A-Z“])", p[0]) for p in bounded]
        flat=iter(pass_batch([sentence for group in parts for sentence in group]))
        outputs=[" ".join(next(flat) for _ in group) for group in parts]
        for k,(_,hits),out in zip(batch,bounded,outputs):
            localized=restore(out,hits)
            if not localized or (hits and (re.search(r'NASA[\s\-]*6[7-9]\d',localized,re.I) or any(n not in localized for n in hits))):
                localized=" ".join(pass_batch(re.split(r"(?<=[.!?])\s+(?=[A-Z“])",k)))
            results[k]=localized.strip() or k
    Path(f"work/kosivira-{kind}-{lang}.json").write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding="utf-8")
    print(lang,kind,len(results),flush=True)


