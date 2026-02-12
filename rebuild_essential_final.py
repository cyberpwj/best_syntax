import re
import json

TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문핵심.txt'
JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_essential_data.js'

def rebuild_essential():
    print("Rebuilding Essential Data (Final)...")
    
    with open(TXT_PATH, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    data = {"chapters": []}
    
    current_chapter = None
    current_unit = None
    current_point = None
    
    # Regex
    chapter_pat = re.compile(r'####\s*\*\*(.*)\*\*')
    unit_pat = re.compile(r'\*\*Unit\s+(\d+)\s+(.*)\*\*')
    
    def ensure_chapter(name="Chapter (Default)"):
        nonlocal current_chapter
        if not current_chapter:
            current_chapter = {"name": name, "units": []}
            data["chapters"].append(current_chapter)
    
    def ensure_unit(u_id, u_name):
        nonlocal current_unit, current_point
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

    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line: 
            i+=1
            continue
            
        m_chap = chapter_pat.match(line)
        if m_chap:
            current_chapter = {"name": m_chap.group(1).strip(), "units": []}
            data["chapters"].append(current_chapter)
            current_unit = None
            i += 1
            continue
            
        m_unit = unit_pat.match(line)
        if m_unit:
            u_id = m_unit.group(1).strip()
            if len(u_id) == 1: u_id = "0" + u_id
            u_name = m_unit.group(2).strip()
            ensure_unit(u_id, u_name)
            i += 1
            continue
            
        # Check patterns for sentences
        # Type 1: ^100. **[원문]** ...
        match_type1 = re.match(r'^(\d+)\.\s*\*\*\[원문\]\*\*\s*(.*)', line)
        
        # Type 2: ^101. (Number only) -> Next line **[원문]**
        match_type2_num = re.match(r'^(\d+)\.\s*$', line)
        
        idx = -1
        orig_text = ""
        
        processing_block = False
        
        if match_type1:
            idx = int(match_type1.group(1))
            orig_text = match_type1.group(2).strip()
            processing_block = True
            i += 1 # Move to next line for 변형 search
        elif match_type2_num:
            idx = int(match_type2_num.group(1))
            # Look for next line with **[원문]**
            j = i + 1
            found_orig = False
            while j < len(lines):
                ln = lines[j].strip()
                if not ln:
                    j += 1
                    continue
                m_orig = re.match(r'\*\*\[원문\]\*\*\s*(.*)', ln)
                if m_orig:
                    orig_text = m_orig.group(1).strip()
                    found_orig = True
                    i = j + 1 # Move past 원문 line
                break # Stop looking after first non-empty line (or found)
            
            if found_orig:
                processing_block = True
            else:
                # Malformed block?
                i += 1
                continue
        else:
            i += 1
            continue
            
        if processing_block:
            # Look for 변형, 해석
            para_text = ""
            trans_text = ""
            
            # Start search from current i
            j = i
            while j < len(lines):
                s_line = lines[j].strip()
                # Skip empty lines
                if not s_line:
                    j += 1
                    continue
                
                # Check escape conditions (Next Number, Unit, Chapter)
                # But careful not to catch current block parts
                if re.match(r'^\d+\.', s_line) or s_line.startswith("####") or s_line.startswith("**Unit"):
                     break
                
                if s_line.startswith("**[변형]**"):
                     content = s_line.replace("**[변형]**", "").strip()
                     if content.startswith("**") and content.endswith("**"):
                         content = content[2:-2].strip()
                     para_text = content
                     j += 1
                     continue
                
                if s_line.startswith("**[해석]**"):
                     content = s_line.replace("**[해석]**", "").strip()
                     trans_text = content
                     j += 1
                     break
                
                j += 1
            
            # Force add to current unit even if none (use default)
            if not current_point:
                ensure_unit("99", "Misc")
                
            current_point["sentences"].append(para_text)
            current_point["original_sentences"].append(orig_text)
            current_point["translations"].append(trans_text)
            current_point["original_translations"].append("") 
            
            i = j
            continue

    # Save
    with open(JS_PATH, 'w', encoding='utf-8') as f:
        json_str = json.dumps(data, indent=2, ensure_ascii=False)
        f.write(f"window.CHUNILMUN_ESSENTIAL_DATA = {json_str};")
        
    print(f"Rebuilt Essential Data Final. Total Sentences: {sum(len(u['points'][0]['sentences']) for c in data['chapters'] for u in c['units'])}")

if __name__ == "__main__":
    rebuild_essential()
