import json
import re

def update_start_original_answers():
    txt_path = 'DB/어법끝start원문답지.txt'
    json_path = 'exam_data.js'
    
    print(f"Reading {txt_path}...")
    try:
        with open(txt_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
    except Exception as e:
        print(f"Error reading text file: {e}")
        return

    # Parsing Logic
    # Structure:
    # **[Unit 01] ...**
    # **Point 01 ...**
    # 1. Answer text...
    
    answers_map = {} # {unit_id: {point_id: {sent_num: answer_text}}}
    
    current_unit_id = None
    current_point_id = None
    
    unit_pattern = re.compile(r'\[Unit\s*(\d+)\]')
    point_pattern = re.compile(r'Point\s*(\d+)')
    sent_pattern = re.compile(r'^(\d+)\.\s*(.*)')

    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Unit
        u_match = unit_pattern.search(line)
        if u_match:
            current_unit_id = u_match.group(1).zfill(2)
            if current_unit_id not in answers_map:
                answers_map[current_unit_id] = {}
            current_point_id = None
            continue
            
        # Point
        p_match = point_pattern.search(line)
        if p_match:
            if current_unit_id:
                current_point_id = p_match.group(1).zfill(2)
                answers_map[current_unit_id][current_point_id] = {}
            continue
            
        # Sentence
        s_match = sent_pattern.match(line)
        if s_match and current_unit_id and current_point_id:
            num = int(s_match.group(1))
            text = s_match.group(2)
            answers_map[current_unit_id][current_point_id][num] = text
            
    # Load JSON
    print(f"Loading {json_path}...")
    try:
        with open(json_path, 'r', encoding='utf-8') as f:
            content = f.read()
        # Strip window.EXAM_DATA = ... ;
        content = content.replace("window.EXAM_DATA = ", "").strip().rstrip(';')
        data = json.loads(content)
    except Exception as e:
        print(f"Error loading JSON: {e}")
        return

    # Merge
    print("Merging Translations...")
    count = 0
    # Data structure: data is list of units
    
    global_idx = 1 # Sentence numbering in exam_data is usually per point but maybe we need to map correctly?
    # exam_data sentences are just list of strings.
    # The text file uses Global Numbering (1...229)
    # But usually per point restart?
    # Actually looking at the file: 
    # Unit 01 Point 01: 1..10
    # Point 02: 11..20
    # So it uses CONTINUOUS numbering across points/units?
    
    # Let's verify standard exam_data sentences counts.
    # We should iterate exam_data, keep a global counter, and fetch from answers_map.
    # Wait, answers_map I built is dict[unit][point][num].
    # So I need to know which 'num' corresponds to the sentence in json.
    
    # Based on file content:
    # Point 01: 1..10
    # Point 02: 11..20
    # So yes, continuous numbering.
    
    current_global_num = 1
    
    for unit in data:
        u_id = unit['id']
        for point in unit['points']:
            p_id = point['id']
            
            # Prepare translations list
            translations = []
            
            for _ in point['sentences']:
                # Find translation for current_global_num
                # However, my parsed map uses hierarchal keys, but expects the key to be the number in the text file.
                # So I can look up answers_map[u_id][p_id][current_global_num]
                
                trans = ""
                if u_id in answers_map and p_id in answers_map[u_id]:
                    if current_global_num in answers_map[u_id][p_id]:
                        trans = answers_map[u_id][p_id][current_global_num]
                    else:
                        # Fallback: maybe the text file numbering resets or I missed something?
                        # Let's just try to grab by order if mismatch?
                        # But text file clearly has 11. 12..
                        pass
                
                translations.append(trans)
                if trans: count += 1
                current_global_num += 1
            
            point['original_translations'] = translations

    # Save
    with open(json_path, 'w', encoding='utf-8') as f:
        f.write(f"window.EXAM_DATA = {json.dumps(data, indent=2, ensure_ascii=False)};")
        
    print(f"Updated Original Translations for Start. Total mapped: {count}")

if __name__ == "__main__":
    update_start_original_answers()
