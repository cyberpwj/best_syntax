import re
import json

TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문핵심.txt'
JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_essential_data.js'

def rebuild_essential():
    print("Rebuilding Essential Data...")
    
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
            
        # Pattern: ^(\d+)\.\s*\*\*\[원문\]\*\*\s*(.*)
        m_sent = re.match(r'^(\d+)\.\s*\*\*\[원문\]\*\*\s*(.*)', line)
        if m_sent:
            orig_text = m_sent.group(2).strip()
            
            para_text = ""
            trans_text = ""
            
            j = i + 1
            while j < len(lines):
                s_line = lines[j].strip()
                if not s_line:
                    j += 1
                    continue
                    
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
                
                if re.match(r'^\d+\.', s_line) or s_line.startswith("####") or s_line.startswith("**Unit"):
                    break
                
                j += 1
            
            if current_point:
                current_point["sentences"].append(para_text)
                current_point["original_sentences"].append(orig_text)
                current_point["translations"].append(trans_text)
                current_point["original_translations"].append("") 
            
            i = j
            continue
            
        i += 1
    
    # Save
    with open(JS_PATH, 'w', encoding='utf-8') as f:
        json_str = json.dumps(data, indent=2, ensure_ascii=False)
        f.write(f"window.CHUNILMUN_ESSENTIAL_DATA = {json_str};")
        
    print(f"Rebuilt Essential Data. Total Chapters: {len(data['chapters'])}")

if __name__ == "__main__":
    rebuild_essential()
