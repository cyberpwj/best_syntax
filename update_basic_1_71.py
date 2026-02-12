import re
import json
import os

# Paths
BASIC_JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'
SENTENCE_TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 수정(1-71).txt'
VOCAB_TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 어휘.txt'

def load_js(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    json_str = content.replace('window.CHUNILMUN_DATA = ', '').strip()
    if json_str.endswith(';'):
        json_str = json_str[:-1]
    return json.loads(json_str)

def save_js(path, data):
    with open(path, 'w', encoding='utf-8') as f:
        json_str = json.dumps(data, indent=2, ensure_ascii=False)
        f.write(f"window.CHUNILMUN_DATA = {json_str};")

def update_basic():
    print("Updating Chunilmun Basic (Units 1-7)...")
    
    # Check file existence
    if not os.path.exists(BASIC_JS_PATH):
        print("Error: JS file not found.")
        return

    data = load_js(BASIC_JS_PATH)
    
    # Map Units
    unit_map = {}
    for chapter in data.get('chapters', []):
        for unit in chapter.get('units', []):
            if unit.get('points'):
                unit_map[unit['id']] = unit['points'][0]
                try: unit_map[int(unit['id'])] = unit['points'][0]
                except: pass
    
    print(f"Existing Units mapped: {len(unit_map)}")
                
    # Parse Sentences
    print(f"Reading {SENTENCE_TXT_PATH}...")
    with open(SENTENCE_TXT_PATH, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    current_unit_id = None
    target_point = None
    
    unit_pat = re.compile(r'\*\*Unit\s+(\d+)\s+(.*)\*\*') 
    
    i = 0
    updated_sentences = 0
    
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
            
        m_unit = unit_pat.match(line)
        if m_unit:
            u_id = m_unit.group(1).strip()
            if len(u_id) == 1: u_id = "0" + u_id
            
            if u_id in unit_map:
                target_point = unit_map[u_id]
                # Reset data for this unit
                target_point["sentences"] = []
                target_point["original_sentences"] = []
                target_point["translations"] = []
                target_point["original_translations"] = []
            else:
                target_point = None
                print(f"Unit {u_id} not found in existing data.")
            i += 1
            continue
            
        # Check Sentence
        is_sent_start = False
        
        m_a = re.match(r'^\*\*(\d+)\*\*\s*$', line)
        if m_a:
            is_sent_start = True
            i += 1
        elif re.match(r'^(\d+)\.\s*', line) and "**[" not in line:
             is_sent_start = True
             # Do not increment i for Type B yet, need to parse content
        
        if is_sent_start and target_point:
            orig_text = ""
            orig_trans = ""
            para_text = ""
            para_trans = ""
            
            j = i
            while j < len(lines):
                s_line = lines[j].strip()
                if not s_line:
                    j += 1
                    continue
                
                if s_line.startswith("####") or s_line.startswith("**Unit") or s_line.startswith("Unit "):
                    break
                if re.match(r'^\*\*(\d+)\*\*\s*$', s_line):
                    break
                    
                def extract(tag, txt):
                    if tag in txt:
                        parts = txt.split(tag, 1)
                        c = parts[1].strip()
                        if c.startswith("**") and c.endswith("**") and len(c)>4:
                            c = c[2:-2].strip()
                        return c
                    return None
                    
                val = extract("**[원문]**", s_line)
                if val: orig_text = val
                
                val = extract("**[원문해석]**", s_line)
                if val: orig_trans = val
                
                val = extract("**[변형]**", s_line)
                if val: para_text = val
                
                val = extract("**[변형해석]**", s_line)
                if val: para_trans = val
                
                j += 1
            
            target_point["sentences"].append(para_text)
            target_point["original_sentences"].append(orig_text)
            target_point["translations"].append(para_trans)
            target_point["original_translations"].append(orig_trans)
            
            updated_sentences += 1
            i = j
            continue
            
        i += 1
        
    print(f"Updated {updated_sentences} sentences.")
    
    # Parse Vocab
    print(f"Reading {VOCAB_TXT_PATH}...")
    with open(VOCAB_TXT_PATH, 'r', encoding='utf-8') as f:
        v_lines = f.readlines()
        
    v_unit_pat = re.compile(r'\*\*Unit\s+(\d+)\.?\s+(.*)\*\*')
    v_unit_pat_b = re.compile(r'^Unit\s+(\d+)\.?\s+(.*)')
    v_item_pat = re.compile(r'\*\s+\*\*(.*?)\*\*\s+(.*)')
    
    target_vocab_point = None
    updated_vocab_units = set()
    
    for v_line in v_lines:
        v_line = v_line.strip()
        if not v_line: continue
        
        m_vu = v_unit_pat.match(v_line)
        if not m_vu: m_vu = v_unit_pat_b.match(v_line)
        
        if m_vu:
            vid = m_vu.group(1).strip()
            if len(vid) == 1: vid = "0" + vid
            
            if int(vid) <= 7:
                if vid in unit_map:
                    target_vocab_point = unit_map[vid]
                    if vid not in updated_vocab_units:
                        target_vocab_point["vocab"] = []
                        updated_vocab_units.add(vid)
                else:
                    target_vocab_point = None
            else:
                target_vocab_point = None
            continue
            
        if target_vocab_point:
             m_item = v_item_pat.match(v_line)
             if m_item:
                 word = m_item.group(1).strip()
                 meaning = m_item.group(2).strip()
                 target_vocab_point["vocab"].append({"word": word, "meaning": meaning})

    print(f"Updated Vocab for Units: {sorted(list(updated_vocab_units))}")
    save_js(BASIC_JS_PATH, data)
    print("Done.")

if __name__ == "__main__":
    update_basic()
