import re
import json

TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 원문해석.txt'
JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'

def parse_txt(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = content.replace('\r\n', '\n')
    lines = content.split('\n')
    data = {}
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
            
        match = re.match(r'\*\*(\d+)\*\*', line)
        if match:
            num = int(match.group(1))
            if i + 2 < len(lines):
                en = lines[i+1].strip()
                ko = lines[i+2].strip()
                data[num] = {'en': en, 'ko': ko}
                i += 3
            else:
                i += 1
        else:
            i += 1
    return data

def update_js(js_path, txt_data):
    with open(js_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract JSON part
    prefix = "window.CHUNILMUN_DATA = "
    start_idx = content.find('{')
    end_idx = content.rfind('}') + 1
    
    json_str = content[start_idx:end_idx]
    
    try:
        data = json.loads(json_str)
    except Exception as e:
        print(f"Error parsing JSON: {e}")
        return

    global_count = 0
    updated_count = 0
    
    for chapter in data.get('chapters', []):
        for unit in chapter.get('units', []):
            for point in unit.get('points', []):
                # Ensure fields exist
                if 'original_sentences' not in point:
                    point['original_sentences'] = []
                if 'original_translations' not in point:
                    point['original_translations'] = []
                
                # Check lengths
                sent_count = len(point.get('sentences', []))
                
                # Resize original arrays if needed (fill with empty strings initially if growing)
                while len(point['original_sentences']) < sent_count:
                    point['original_sentences'].append("")
                while len(point['original_translations']) < sent_count:
                    point['original_translations'].append("")
                
                for i in range(sent_count):
                    global_count += 1
                    
                    if global_count in txt_data:
                        # Update
                        point['original_sentences'][i] = txt_data[global_count]['en']
                        point['original_translations'][i] = txt_data[global_count]['ko']
                        updated_count += 1
                    else:
                        print(f"Warning: No data for sentence #{global_count}")

    print(f"Total processed: {global_count}, Updated: {updated_count}")
    
    # Serialize back to JS
    new_json_str = json.dumps(data, indent=2, ensure_ascii=False)
    new_content = prefix + new_json_str + ";"
    
    with open(js_path, 'w', encoding='utf-8') as f:
        f.write(new_content)

txt_data = parse_txt(TXT_PATH)
update_js(JS_PATH, txt_data)
