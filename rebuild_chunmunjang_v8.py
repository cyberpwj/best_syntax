import sys
import re
import json

OUTPUT_JS = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunmunjang_data_v8.js'
MODIFY_TXT = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천문장기본 변형.txt'
VOCAB_TXT = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천문장기본 어휘.txt'

structure_units = []
units_dict = {} # ID -> Unit Object

print("Parsing Modify TXT V8 (Merged Units)...")
try:
    with open(MODIFY_TXT, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    vocab_db = {}
    
    pat_unit = re.compile(r'Unit\s+(\d+)\.?\s*(.*)\*\*')
    pat_point = re.compile(r'Point\s+(\d+)\s*(.*)\*\*') 
    pat_sid = re.compile(r'^\*\*\s*0*(\d+)\s*\*\*') 
    
    current_unit = None
    current_point = None
    
    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Check Unit
        if 'Unit' in line and ('**' in line or '##' in line):
            m_u = pat_unit.search(line)
            if m_u:
                u_num = int(m_u.group(1))
                u_id = f"unit{u_num:02d}"  # KEY ID
                
                # Check if Unit already exists (Merge)
                if u_id in units_dict:
                    current_unit = units_dict[u_id]
                else:
                    u_name = f"Unit {u_num:02d} {m_u.group(2).strip()}"
                    current_unit = {
                        "id": u_id,
                        "name": u_name,
                        "points": []
                    }
                    units_dict[u_id] = current_unit
                    structure_units.append(current_unit)
                
                current_point = None 
                continue
                
        # Check Point
        if 'Point' in line and ('**' in line or '##' in line):
            m_p = pat_point.search(line)
            if m_p:
                if current_unit:
                    p_num = int(m_p.group(1))
                    p_name_text = m_p.group(2).strip()
                    p_id = f"point{p_num:02d}"
                    p_name = f"Point {p_num:02d} {p_name_text}"
                    
                    current_point = {
                        "id": p_id,
                        "name": p_name,
                        "sentences": [],
                        "translations": [], 
                        "original_sentences": [],
                        "original_translations": [],
                        "vocab": [] 
                    }
                    current_unit['points'].append(current_point)
                continue

        # Check ID
        m_sid = pat_sid.match(line)
        if m_sid:
            if current_point is None:
                continue

            current_point['sentences'].append("")
            current_point['translations'].append("")
            current_point['original_sentences'].append("")
            current_point['original_translations'].append("")
            continue
            
        # Parse Content
        if current_point and len(current_point['sentences']) > 0:
            idx = -1
            if line.startswith('[원문]'):
                current_point['original_sentences'][idx] = line.replace('[원문]', '').strip()
            elif line.startswith('[해석]') or line.startswith('[원문해석]'):
                current_point['original_translations'][idx] = line.replace('[해석]', '').replace('[원문해석]', '').strip()
            elif line.startswith('[변형]'):
                current_point['sentences'][idx] = line.replace('[변형]', '').strip()
            elif line.startswith('[변형해석]'):
                 current_point['translations'][idx] = line.replace('[변형해석]', '').strip()

except Exception as e:
    print(f"Error parsing Modify TXT: {e}")
    sys.exit(1)

# Vocab Parsing
print("Parsing Vocab TXT...")
try:
    with open(VOCAB_TXT, 'r', encoding='utf-8') as f:
        v_lines = f.readlines()
    current_v_points = []
    pat_v_point_range = re.compile(r'Point\s+(\d+)\s*[~-]\s*(\d+)')
    pat_v_point_single = re.compile(r'Point\s+(\d+)')
    vocab_db = {}
    
    for line in v_lines:
        line = line.strip()
        if not line: continue
        
        # Check Point Header
        if 'Point' in line and (line.startswith('*') or line.startswith('#')):
            m_range = pat_v_point_range.search(line)
            m_single = pat_v_point_single.search(line)
            
            if m_range:
                start_p = int(m_range.group(1))
                end_p = int(m_range.group(2))
                current_v_points = list(range(start_p, end_p + 1))
                for p in current_v_points:
                    if p not in vocab_db: vocab_db[p] = []
            elif m_single:
                p_num = int(m_single.group(1))
                current_v_points = [p_num]
                if p_num not in vocab_db: vocab_db[p_num] = []
            continue
            
        if current_v_points:
             # Clean line: remove leading bullets and spaces
            clean_line = line.lstrip('*').strip()
            if not clean_line: continue
            
            # 1. Try "**Word**: Meaning" (Bolded)
            # Regex: **word** : meaning
            m_bold = re.match(r'\*\*\s*(.+?)\s*\*\*:\s*(.+)', clean_line)
            
            # 2. Try "Word meaning" (No Bold, space separator)
            # Regex: word (allow letters/nums/-/') + space + meaning (Korean start)
            m_plain = re.match(r'([a-zA-Z0-9\s\-\'\.]+?)\s+([가-힣].*)', clean_line)
            
            wd = None
            mg = None
            
            if m_bold:
                wd = m_bold.group(1).strip()
                mg = m_bold.group(2).strip()
            elif m_plain:
                wd = m_plain.group(1).strip()
                mg = m_plain.group(2).strip()
            
            if wd and mg:
                for p in current_v_points:
                    vocab_db[p].append({'word': wd, 'meaning': mg})
                
except Exception as e:
    print(f"Error parsing Vocab: {e}")

# Assign Vocab
for unit in structure_units:
    for point in unit['points']:
        try:
            p_num = int(point['id'].replace('point', ''))
            point['vocab'] = list(vocab_db.get(p_num, []))
        except:
            pass

final_data = {
    "chapters": [
        {
            "name": "천문장 기본",
            "units": structure_units
        }
    ]
}

js_content = f"window.CHUNMUNJANG_DATA = {json.dumps(final_data, ensure_ascii=False, indent=4)}; console.log('Loaded Chunmunjang V8 Data');"

with open(OUTPUT_JS, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Successfully wrote to {OUTPUT_JS}")
