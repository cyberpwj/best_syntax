import json
import os
import re
import glob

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

def find_file_by_keyword(keyword, original_dir='DB'):
    # Simple search in DB folder
    for f in os.listdir(original_dir):
        if keyword in f.lower(): # Basic check
             return os.path.join(original_dir, f)
    
    # Try reading content if name check fails (fallback)
    for f in os.listdir(original_dir):
        try:
            path = os.path.join(original_dir, f)
            with open(path, 'r', encoding='utf-8', errors='ignore') as file:
                head = file.read(500)
            if keyword in head:
                return path
        except:
            continue
    return None

def merge_start_original():
    print("Merging Start Originals...")
    json_path = 'exam_data.js'
    data = load_json_data(json_path, 'EXAM_DATA')
    
    # Locate text file
    # User said: 어법끝start원문.txt
    # We look for file containing "Start" in name or content
    txt_path = find_file_by_keyword('start')
    if not txt_path:
        print("Could not find Start original text file.")
        return

    print(f"Using text file: {txt_path}")
    
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    # Parsing Logic for Start Original
    # Structure: [Unit 01] ...
    # Point 01 ...
    # 1. English Sentence
    # (Translation maybe?)
    
    current_unit_id = None
    current_point_id = None
    sentences_buffer = []
    
    # We need to map collected sentences to the JSON structure
    # We'll store them in a dict: dict[unit_id][point_id] = [sent1, sent2...]
    parsed_map = {}
    
    # Parsing Logic for Start Original
    # Structure: [Unit 01] ...
    # Point 01 ...
    # Sentence (no number)
    
    current_unit_id = None
    current_point_id = None
    parsed_map = {}
    
    unit_pattern = re.compile(r'\[Unit\s*(\d+)\]')
    point_pattern = re.compile(r'Point\s*(\d+)')
    
    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Check Unit
        u_match = unit_pattern.search(line)
        if u_match:
            current_unit_id = u_match.group(1).zfill(2) # "01"
            if current_unit_id not in parsed_map:
                parsed_map[current_unit_id] = {}
            current_point_id = None
            continue
            
        # Check Point
        p_match = point_pattern.search(line)
        if p_match:
            if current_unit_id:
                current_point_id = p_match.group(1).zfill(2) # "01"
                parsed_map[current_unit_id][current_point_id] = []
            continue
            
        # Check Sentence
        # Skip Headers or unexpected lines
        if "---" in line or "Unit" in line or "Point" in line:
            continue

        if current_unit_id and current_point_id:
            parsed_map[current_unit_id][current_point_id].append(line)

    # ... Merge ... (rest is same)
    
    # Merge into Data
    for unit in data:
        u_id = unit['id']
        if u_id in parsed_map:
            for point in unit['points']:
                p_id = point['id']
                if p_id in parsed_map[u_id]:
                    originals = parsed_map[u_id][p_id]
                    point['original_sentences'] = originals
                else:
                    point['original_sentences'] = [] 
        else:
             print(f"Unit {u_id} not found in parsed text.")

    save_json_data(json_path, 'EXAM_DATA', data)
    print("Start Data Merged.")

def merge_basic_original():
    print("Merging Basic Originals...")
    json_path = 'chunilmun_data.js'
    data = load_json_data(json_path, 'CHUNILMUN_DATA')
    
    txt_path = find_file_by_keyword('기본')
    if not txt_path:
        txt_path = find_file_by_keyword('basic')
    
    if not txt_path:
        print("Could not find Basic original text file.")
        return

    print(f"Using text file: {txt_path}")
    
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    all_txt_sentences = []
    
    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Check "1. Sentence" or "1 Sentence"
        # Be flexible: allow digits at start
        if re.match(r'^\d+', line):
            # Remove Number and dot/space
            sent = re.sub(r'^\d+[\.\s]*', '', line).strip()
            if len(sent) > 0: 
                 all_txt_sentences.append(sent)

    print(f"Found {len(all_txt_sentences)} sentences in text file.")
    
    sent_idx = 0
    for chapter in data['chapters']:
        for unit in chapter['units']:
            for point in unit['points']:
                count = len(point['sentences'])
                originals_for_point = []
                
                for _ in range(count):
                    if sent_idx < len(all_txt_sentences):
                        originals_for_point.append(all_txt_sentences[sent_idx])
                        sent_idx += 1
                    else:
                        originals_for_point.append("Original missing")
                
                point['original_sentences'] = originals_for_point

    save_json_data(json_path, 'CHUNILMUN_DATA', data)
    print("Basic Data Merged.")

if __name__ == "__main__":
    try:
        merge_start_original()
        merge_basic_original()
    except Exception as e:
        print(f"Error: {e}")
