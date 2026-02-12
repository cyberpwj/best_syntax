import json
import re
import os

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

def update_vocab():
    json_path = 'chunilmun_data.js'
    txt_path = 'DB/천일문기본 어휘.txt'
    
    print(f"Loading {json_path}...")
    data = load_json_data(json_path, 'CHUNILMUN_DATA')
    
    print(f"Reading {txt_path}...")
    with open(txt_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    # Clear existing vocab
    print("Clearing existing vocab...")
    for chapter in data['chapters']:
        for unit in chapter['units']:
            for point in unit['points']:
                point['vocab'] = []

    # Parse and Accumulate Vocab
    current_unit_id = "01" # Default
    
    # Regex
    unit_pattern = re.compile(r'\*\*(Unit\s*(\d+).*)\*\*')
    
    # We need to map Unit ID to the actual data object
    # Helper to find unit object
    def find_unit_point(target_id):
        # target_id usually 2 digits "01", "02"
        # Search all chapters
        for chapter in data['chapters']:
            for unit in chapter['units']:
                if unit['id'] == target_id:
                    # Return first point
                    return unit['points'][0]
        return None

    vocab_count = 0
    missing_units = set()

    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Check Unit Header
        # "**Unit 01 ...**"
        u_match = unit_pattern.search(line)
        if u_match:
            raw_id = u_match.group(2)
            current_unit_id = raw_id.zfill(2) # "1" -> "01"
            # print(f"Found Unit Header: {current_unit_id}")
            continue
            
        # Check Vocab Line
        # "* **word** meaning"
        if line.startswith('* **'):
            try:
                # Remove '* '
                content = line[2:]
                # Split by '**' 
                # **word** meaning -> ["", "word", " meaning"]
                parts = content.split('**')
                if len(parts) >= 3:
                    word = parts[1].strip()
                    meaning = parts[2].strip()
                    
                    point = find_unit_point(current_unit_id)
                    if point:
                        point['vocab'].append({'word': word, 'meaning': meaning})
                        vocab_count += 1
                    else:
                        missing_units.add(current_unit_id)
            except Exception as e:
                print(f"Error parsing line: {line} - {e}")
                
    save_json_data(json_path, 'CHUNILMUN_DATA', data)
    print(f"Updated vocab for Chunilmun Basic.")
    print(f"Total words added: {vocab_count}")
    if missing_units:
        print(f"Warning: Could not find units for IDs: {sorted(list(missing_units))}")

if __name__ == "__main__":
    update_vocab()
