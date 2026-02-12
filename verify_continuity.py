import json
import re

BASIC_TXT = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 원문해석.txt'
BASIC_JS = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'
ESSENTIAL_TXT = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문핵심.txt'
ESSENTIAL_JS = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_essential_data.js'

def load_text(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read().replace('\r\n', '\n')

def load_js(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    start_idx = content.find('{')
    end_idx = content.rfind('}') + 1
    return json.loads(content[start_idx:end_idx])

# Parse Basic TXT
def parse_basic_txt(content):
    data = {}
    lines = content.split('\n')
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        match = re.match(r'\*\*(\d+)\*\*', line)
        if match:
            num = int(match.group(1))
            if i + 1 < len(lines):
                en = lines[i+1].strip()
                data[num] = en
                i += 3
            else: i += 1
        else: i += 1
    return data

# Parse Essential TXT
def parse_essential_txt(content):
    data = {}
    # Pattern: 1. **[원문]** English...
    # Paraphrased in JS usually? Or Original?
    # JS sentences usually store paraphrased in this project context?
    # Wait, earlier we updated Basic with Original. The JS 'sentences' field might contain Paraphrased if available or Original if not.
    # In Essential, we have explicit [변형].
    
    # regex for num
    lines = content.split('\n')
    for line in lines:
        line = line.strip()
        match = re.match(r'^(\d+)\.\s*\*\*\[원문\]\*\*\s*(.*)', line)
        if match:
            num = int(match.group(1))
            en = match.group(2)
            data[num] = en
    return data

def check_continuity(name, js_path, txt_data, is_basic=True):
    print(f"Checking {name}...")
    js_data = load_js(js_path)
    
    # Collect all JS sentences in order
    js_sents = []
    for chapter in js_data.get('chapters', []):
        for unit in chapter.get('units', []):
            for point in unit.get('points', []):
                # We need to decide what to compare.
                # If we updated Basic, 'original_sentences' is populated.
                # If not, we might be comparing with 'sentences'.
                # Let's try original_sentences first if exists, else sentences.
                
                src_list = point.get('original_sentences')
                if not src_list or (len(src_list) > 0 and src_list[0] == ""):
                     src_list = point.get('sentences', [])
                
                js_sents.extend(src_list)

    print(f"  JS count: {len(js_sents)}")
    print(f"  TXT count: {len(txt_data)}")
    
    # Compare by index (1-based)
    mismatches = 0
    first_mismatch = None
    
    limit = min(len(js_sents), len(txt_data))
    for i in range(limit):
        txt_sent = txt_data[i+1] # TXT is 1-based dict
        js_sent = js_sents[i]
        
        # Simple normalization for comparison
        t_norm = "".join(txt_sent.split()).lower()
        j_norm = "".join(js_sent.split()).lower()
        
        # In Basic, we updated JS original_sentences from TXT, so they should match exactly if indices align.
        # But if JS skipped some sentences, then JS[i] might match TXT[i+k].
        
        if t_norm != j_norm:
            # Check if empty (sometimes JS has empty placeholder?)
            if not j_norm: continue 
            
            # Special case: Essential TXT lines might have trailing descriptions in parenthesis or slight diffs
            if name == "Essential":
                 if j_norm in t_norm or t_norm in j_norm: continue

            mismatches += 1
            if first_mismatch is None:
                first_mismatch = (i+1, txt_sent, js_sent)
                print(f"  First mismatch at #{i+1}")
                print(f"    TXT: {txt_sent}")
                print(f"    JS : {js_sent}")
    
    if mismatches == 0:
        print("  Sequence aligns perfectly up to JS end.")
        return len(js_sents) + 1 # Start adding from here
    else:
        print(f"  Found {mismatches} mismatches in overlapping region.")
        return first_mismatch[0] # Problem starts here

basic_txt_c = load_text(BASIC_TXT)
basic_dict = parse_basic_txt(basic_txt_c)

essential_txt_c = load_text(ESSENTIAL_TXT)
essential_dict = parse_essential_txt(essential_txt_c)

next_basic = check_continuity("Basic", BASIC_JS, basic_dict)
next_essential = check_continuity("Essential", ESSENTIAL_JS, essential_dict)

print(f"Next Basic Index to Add: {next_basic}")
print(f"Next Essential Index to Add: {next_essential}")
