import re
import os
import json

def parse_txt(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Split by **NUMBER**
    # Pattern: **\d+**\nEnglish\nKorean
    # We can perform a split or findall
    
    # Let's find all blocks
    entries = {}
    
    # Normalize newlines
    content = content.replace('\r\n', '\n')
    
    lines = content.split('\n')
    current_num = None
    buffer = []
    
    data = {} # num -> {en, ko}
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
            
        # Check for **NUMBER**
        match = re.match(r'\*\*(\d+)\*\*', line)
        if match:
            current_num = int(match.group(1))
            # Expect next line to be English
            if i + 1 < len(lines):
                english = lines[i+1].strip()
                # Expect next line to be Korean
                if i + 2 < len(lines):
                    korean = lines[i+2].strip()
                    
                    data[current_num] = {'en': english, 'ko': korean}
                    i += 3 # Skip marker, en, ko
                else:
                    print(f"Warning: incomplete entry for {current_num} at end of file")
                    i += 2
            else:
                 print(f"Warning: incomplete entry for {current_num} at end of file")
                 i += 1
        else:
            # Just skip lines that don't match marker if we are not inside (or maybe previous logic handled it)
            i += 1

    return data

def analyze_js(filepath):
    # This is a JS file, not JSON. content is `window.CHUNILMUN_DATA = { ... }`
    # We can try to parse it as JSON if we strip the assignment
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    start_idx = content.find('{')
    end_idx = content.rfind('}') + 1
    json_str = content[start_idx:end_idx]
    
    # JS object keys might not be quoted, but usually in this project they are from previous views.
    # Let's check if we can simply load it.
    # Looking at previous view_file, keys ARE quoted: "chapters": ...
    # So it should be valid JSON
    
    try:
        data = json.loads(json_str)
    except json.JSONDecodeError as e:
        print(f"JSON Error: {e}")
        return None
        
    count = 0
    for chapter in data.get('chapters', []):
        for unit in chapter.get('units', []):
            for point in unit.get('points', []):
                count += len(point.get('sentences', []))
    
    return count

txt_file = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 원문해석.txt'
js_file = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'

txt_data = parse_txt(txt_file)
js_count = analyze_js(js_file)

print(f"TXT entries found: {len(txt_data)}")
print(f"Max TXT index: {max(txt_data.keys()) if txt_data else 0}")
print(f"JS sentences found: {js_count}")

# Verify continuity
missing = []
for k in range(1, len(txt_data) + 1):
    if k not in txt_data:
        missing.append(k)
if missing:
    print(f"Missing in TXT sequence: {missing}")
