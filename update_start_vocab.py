import json
import re

def load_json_data(filepath, variable_name):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    # Strip "window.VAR = " and ";"
    prefix = f"{variable_name} = "
    if content.startswith("window."):
        content = content.replace(f"window.{variable_name} = ", "", 1)
    elif content.startswith(prefix):
         content = content.replace(prefix, "", 1)
    
    content = content.strip().rstrip(';')
    return json.loads(content)

def save_json_data(filepath, variable_name, data):
    content = f"window.{variable_name} = {json.dumps(data, indent=2, ensure_ascii=False)};"
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

def update_start_vocab():
    json_path = 'exam_data.js'
    txt_path = 'DB/어법끝start어휘.txt'
    
    print(f"Loading {json_path}...")
    data = load_json_data(json_path, 'EXAM_DATA')
    
    # 1. Clear existing vocab
    print("Clearing existing vocab in EXAM_DATA...")
    for unit in data:
        for point in unit['points']:
            point['vocab'] = []

    # 2. Read Text File
    print(f"Reading {txt_path}...")
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    # Parsing Logic
    # Structure:
    # **[Unit 01] ...**
    # **Point 01 ...**
    # * **word** meaning
    
    current_unit_id = None
    current_point_id = None
    
    unit_pattern = re.compile(r'\[Unit\s*(\d+)\]')
    point_pattern = re.compile(r'Point\s*(\d+)')
    vocab_pattern = re.compile(r'^\*\s*\*\*(.*)\*\*\s*(.*)')

    count = 0 
    
    # Helper to find vocab list
    def find_vocab_list(u_id, p_id):
         for unit in data:
             if unit['id'] == u_id:
                 for point in unit['points']:
                     if point['id'] == p_id:
                         return point['vocab']
         return None

    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Unit
        u_match = unit_pattern.search(line)
        if u_match:
            current_unit_id = u_match.group(1).zfill(2)
            current_point_id = None
            continue
            
        # Point
        p_match = point_pattern.search(line)
        if p_match:
            current_point_id = p_match.group(1).zfill(2)
            continue
            
        # Vocab
        v_match = vocab_pattern.match(line)
        if v_match and current_unit_id and current_point_id:
            word = v_match.group(1).strip()
            meaning = v_match.group(2).strip()
            
            vocab_list = find_vocab_list(current_unit_id, current_point_id)
            if vocab_list is not None:
                vocab_list.append({'word': word, 'meaning': meaning})
                count += 1
            else:
                pass
                # print(f"Warning: Could not find Point {current_point_id} in Unit {current_unit_id}")

    # 3. Save
    save_json_data(json_path, 'EXAM_DATA', data)
    print(f"Updated vocab for Eobeopkkeut Start. Total words: {count}")

if __name__ == "__main__":
    update_start_vocab()
