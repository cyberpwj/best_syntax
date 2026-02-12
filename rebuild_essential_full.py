import re
import json
import os

# Updated Paths
SENTENCE_TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문핵심 수정.txt'
VOCAB_TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문핵심 어휘.txt'
JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_essential_data.js'

def rebuild_essential_full():
    print("Rebuilding Essential Data Full (500 Sentences + Vocab)...")
    
    print(f"Reading {SENTENCE_TXT_PATH}...")
    with open(SENTENCE_TXT_PATH, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    data = {"chapters": []}
    
    current_chapter = None
    current_unit = None
    current_point = None
    
    unit_point_map = {}
    parsed_ids = set()
    
    # Robust Regex
    chapter_pat = re.compile(r'####\s*\*\*(.*)\*\*')
    # Support optional dot after number: Unit 01 or Unit 01.
    unit_pat = re.compile(r'\*\*Unit\s+(\d+)\.?\s+(.*)\*\*') 
    unit_plain_pat = re.compile(r'^Unit\s+(\d+)\.?\s+(.*)') 
    
    def ensure_chapter(name="Chapter (Default)"):
        nonlocal current_chapter
        if not current_chapter or current_chapter["name"] != name:
            current_chapter = {"name": name, "units": []}
            data["chapters"].append(current_chapter)
    
    def ensure_unit(u_id, u_name):
        nonlocal current_unit, current_point
        if not current_chapter:
            ensure_chapter()
            
        current_unit = {
            "id": u_id,
            "name": f"Unit. {u_id} {u_name}",
            "points": []
        }
        current_chapter["units"].append(current_unit)
        
        current_point = {
            "id": "01",
            "name": f"Unit. {u_id} {u_name}",
            "sentences": [], 
            "translations": [], 
            "original_sentences": [],
            "original_translations": [],
            "vocab": []
        }
        current_unit["points"].append(current_point)
        unit_point_map[u_id] = current_point 
        unit_point_map[int(u_id)] = current_point 

    i = 0
    total_parsed = 0
    
    while i < len(lines):
        line = lines[i].strip()
        if not line: 
            i+=1
            continue
            
        # Chapter
        m_chap = chapter_pat.match(line)
        if m_chap:
            chap_name = m_chap.group(1).strip()
            ensure_chapter(chap_name)
            current_unit = None
            i += 1
            continue
            
        # Unit
        m_unit = unit_pat.match(line)
        if not m_unit:
             m_unit = unit_plain_pat.match(line.replace('**', '')) 
             
        if m_unit:
            u_id = m_unit.group(1).strip()
            if len(u_id) == 1: u_id = "0" + u_id
            u_name = m_unit.group(2).strip()
            ensure_unit(u_id, u_name)
            i += 1
            continue
            
        # Sentence Header
        is_sentence_start = False
        sent_idx = -1
        
        m_a = re.match(r'^\*\*(\d+)\*\*\s*$', line)
        if m_a:
            sent_idx = int(m_a.group(1))
            is_sentence_start = True
            i += 1 
            
        if not is_sentence_start:
             m_b = re.match(r'^(\d+)\.\s*', line) 
             if m_b:
                 sent_idx = int(m_b.group(1))
                 is_sentence_start = True
                 if "**[" not in line:
                     i += 1
        
        if is_sentence_start:
            parsed_ids.add(sent_idx)
            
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
                
                # Check break
                if s_line.startswith("####") or s_line.startswith("**Unit") or s_line.startswith("Unit "):
                    break
                if re.match(r'^\*\*(\d+)\*\*\s*$', s_line):
                    break
                if re.match(r'^\d+\.\s*', s_line) and "**[" not in s_line:
                    break
                if re.match(r'^\d+\.\s*\*\*\[', s_line) and j > i: 
                     break

                # Extract
                def extract_tag(tag, text):
                    if tag in text:
                        parts = text.split(tag, 1)
                        content = parts[1].strip()
                        if len(content) > 4 and content.startswith("**") and content.endswith("**"):
                            content = content[2:-2].strip()
                        return content
                    return None

                val = extract_tag("**[원문]**", s_line)
                if val is not None: orig_text = val
                
                val = extract_tag("**[원문해석]**", s_line)
                if val is not None: orig_trans = val
                
                val = extract_tag("**[변형]**", s_line)
                if val is not None: para_text = val
                
                val = extract_tag("**[변형해석]**", s_line)
                if val is not None: para_trans = val
                
                j += 1
                
            if not current_point:
                ensure_unit("00", "Intro") 
                
            current_point["sentences"].append(para_text)
            current_point["original_sentences"].append(orig_text)
            current_point["translations"].append(para_trans)
            current_point["original_translations"].append(orig_trans)
            
            total_parsed += 1
            i = j
            continue
            
        i += 1

    print(f"Parsed {total_parsed} sentences.")
    
    missing = sorted(list(set(range(1, 501)) - parsed_ids))
    if missing:
        print(f"WARNING: IDs missing from range 1-500: {missing}")
    else:
        print("SUCCESS: All 500 sentence IDs found.")
    
    # --- 2. Parse Vocab ---
    print("Parsing Vocab...")
    with open(VOCAB_TXT_PATH, 'r', encoding='utf-8') as f:
        v_lines = f.readlines()
        
    current_vocab_unit_id = None
    
    # Robust patterns for vocab units
    v_unit_pat = re.compile(r'\*\*Unit\s+(\d+)\.?\s+(.*)\*\*') 
    v_unit_pat_b = re.compile(r'^Unit\s+(\d+)\.?\s+(.*)') 
    
    v_item_pat = re.compile(r'\*\s+\*\*(.*?)\*\*\s+(.*)') 
    
    vocab_count = 0
    
    for v_line in v_lines:
        v_line = v_line.strip()
        if not v_line: continue
        
        m_vu = v_unit_pat.match(v_line)
        if not m_vu:
             m_vu = v_unit_pat_b.match(v_line)
             
        if m_vu:
            current_vocab_unit_id = m_vu.group(1).strip()
            if len(current_vocab_unit_id) == 1: current_vocab_unit_id = "0" + current_vocab_unit_id
            continue
            
        m_item = v_item_pat.match(v_line)
        if m_item and current_vocab_unit_id:
            word = m_item.group(1).strip()
            meaning = m_item.group(2).strip()
            
            # Find target 
            target_point = unit_point_map.get(current_vocab_unit_id)
            if not target_point:
                try: target_point = unit_point_map.get(int(current_vocab_unit_id))
                except: pass
                
            if target_point:
                target_point["vocab"].append({"word": word, "meaning": meaning})
                vocab_count += 1
    
    print(f"Parsed {vocab_count} vocab items.")
                
    # --- 3. Save ---
    with open(JS_PATH, 'w', encoding='utf-8') as f:
        json_str = json.dumps(data, indent=2, ensure_ascii=False)
        f.write(f"window.CHUNILMUN_ESSENTIAL_DATA = {json_str};")
        
    print(f"Done. Saved to {JS_PATH}")

if __name__ == "__main__":
    rebuild_essential_full()
