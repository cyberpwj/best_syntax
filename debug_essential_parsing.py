import re
import json

TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문핵심.txt'

def parse_essential(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    data = {"chapters": []}
    
    current_chapter = None
    current_unit = None
    current_point = None
    
    # Regex
    chapter_pat = re.compile(r'####\s*\*\*(.*)\*\*')
    unit_pat = re.compile(r'\*\*Unit\s+(\d+)\s+(.*)\*\*')
    
    # Sentence patterns
    # 1. **[원문]** ...
    # **[변형]** ...
    # **[해석]** ...
    
    # We need a state machine
    current_sent_obj = {}
    
    # Helper to finalize unit
    def ensure_chapter():
        nonlocal current_chapter
        if not current_chapter:
            # Create a default chapter if none encountered
            current_chapter = {"name": "Chapter (Default)", "units": []}
            data["chapters"].append(current_chapter)
    
    def ensure_unit(u_id, u_name):
        nonlocal current_unit, current_point
        ensure_chapter()
        
        # New unit
        current_unit = {
            "id": u_id,
            "name": f"Unit. {u_id} {u_name}",
            "points": []
        }
        current_chapter["units"].append(current_unit)
        
        # In Chunilmun, Unit usually has one point which mimics the unit
        current_point = {
            "id": "01",
            "name": f"Unit. {u_id} {u_name}",
            "sentences": [], # Paraphrased info
            "translations": [], # Paraphrased translation
            "original_sentences": [],
            "original_translations": [] # Not in TXT, leave empty
        }
        current_unit["points"].append(current_point)

    # To handle multi-line sentences, we can buffer lines.
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line: 
            i+=1
            continue
            
        # Chapter
        m_chap = chapter_pat.match(line)
        if m_chap:
            current_chapter = {"name": m_chap.group(1).strip(), "units": []}
            data["chapters"].append(current_chapter)
            current_unit = None
            i += 1
            continue
            
        # Unit
        m_unit = unit_pat.match(line)
        if m_unit:
            u_id = m_unit.group(1).strip()
            # Pad ID
            if len(u_id) == 1: u_id = "0" + u_id
            u_name = m_unit.group(2).strip()
            ensure_unit(u_id, u_name)
            i += 1
            continue
            
        # Sentence Start: Number. **[원문]**
        # Pattern: ^(\d+)\.\s*\*\*\[원문\]\*\*\s*(.*)
        m_sent = re.match(r'^(\d+)\.\s*\*\*\[원문\]\*\*\s*(.*)', line)
        if m_sent:
            idx = int(m_sent.group(1))
            orig_text = m_sent.group(2).strip()
            
            # Look ahead for 변형 and 해석
            para_text = ""
            trans_text = ""
            
            # Read next lines for 변형/해석
            # The structure seems consistent: 원문 -> 변형 -> 해석
            # But handle multi-line? Assuming single line for now based on snippet
            
            j = i + 1
            while j < len(lines):
                s_line = lines[j].strip()
                if not s_line:
                    j += 1
                    continue
                    
                if s_line.startswith("**[변형]**"):
                     # **[변형]** **Content** usually
                     # Remove markers
                     content = s_line.replace("**[변형]**", "").strip()
                     # Remove bold markers around content
                     if content.startswith("**") and content.endswith("**"):
                         content = content[2:-2].strip()
                     para_text = content
                     j += 1
                     continue
                
                if s_line.startswith("**[해석]**"):
                     content = s_line.replace("**[해석]**", "").strip()
                     trans_text = content
                     j += 1
                     if j < len(lines) and not re.match(r'^\d+\.', lines[j].strip()) and not lines[j].strip().startswith("####") and not lines[j].strip().startswith("**Unit"):
                         # Possible multiline translation? Or next sentence?
                         pass
                     break # Done with this sentence block
                
                # If we encounter next sentence or unit or chapter, break
                if re.match(r'^\d+\.', s_line) or s_line.startswith("####") or s_line.startswith("**Unit"):
                    break
                
                j += 1
            
            # Add to current point
            if current_point:
                current_point["sentences"].append(para_text)
                current_point["original_sentences"].append(orig_text)
                current_point["translations"].append(trans_text)
                current_point["original_translations"].append("") # Empty
            else:
                print(f"Warning: Sentence {idx} found outside Unit")
                
            i = j
            continue
            
        i += 1
        
    return data

result = parse_essential(TXT_PATH)
print(f"Total Chapters: {len(result['chapters'])}")
total_sents = 0
for c in result['chapters']:
    print(f"Chapter: {c['name']}")
    for u in c['units']:
        p = u['points'][0]
        cnt = len(p['sentences'])
        total_sents += cnt
        # print(f"  - {u['name']}: {cnt}")

print(f"Total Sentences Parsed: {total_sents}")

# Check first and last
if result['chapters']:
    first_u = result['chapters'][0]['units'][0]
    print(f"First Sent: {first_u['points'][0]['original_sentences'][0]}")
    
    last_u = result['chapters'][-1]['units'][-1]
    last_s = last_u['points'][0]['original_sentences'][-1]
    print(f"Last Sent: {last_s}")
