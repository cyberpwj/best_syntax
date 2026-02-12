import json
import re

BASIC_JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'
BASIC_TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 원문해석.txt'

def load_js(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    start = content.find('{')
    end = content.rfind('}') + 1
    return json.loads(content[start:end])

def save_js(path, data):
    with open(path, 'w', encoding='utf-8') as f:
        json_str = json.dumps(data, indent=2, ensure_ascii=False)
        f.write(f"window.CHUNILMUN_DATA = {json_str};")

def parse_txt(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read().replace('\r\n', '\n')
    data = {}
    lines = content.split('\n')
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        m = re.match(r'\*\*(\d+)\*\*', line)
        if m:
            num = int(m.group(1))
            if i + 2 < len(lines):
                en = lines[i+1].strip()
                ko = lines[i+2].strip()
                data[num] = {"en": en, "ko": ko}
                i += 3
            else: i += 1
        else: i += 1
    return data

def fix_basic():
    js_data = load_js(BASIC_JS_PATH)
    txt_data = parse_txt(BASIC_TXT_PATH)
    
    # Count existing sentences
    current_count = 0
    for c in js_data.get('chapters', []):
        for u in c.get('units', []):
            for p in u.get('points', []):
                current_count += len(p.get('sentences', []))
    
    print(f"Current JS Count: {current_count}")
    
    missing_nums = []
    # Assuming continuity up to current_count is verified (1..913)
    # Validate casually
    last_idx = 0
    sorted_keys = sorted(txt_data.keys())
    if sorted_keys:
        last_idx = sorted_keys[-1]
    
    print(f"TXT Max Index: {last_idx}")
    
    # We need to add from current_count + 1 to last_idx
    to_add = []
    start_add = current_count + 1
    
    for k in range(start_add, last_idx + 1):
        if k in txt_data:
            to_add.append(txt_data[k])
        else:
            print(f"Warning: TXT missing index {k}")
            to_add.append({"en": "", "ko": ""}) # Placeholder

    if not to_add:
        print("Nothing to add.")
        return

    print(f"Adding {len(to_add)} sentences...")
    
    # Create New Chapter and Unit
    new_chapter = {
        "name": "CHAPTER EXTRA (Additional Sentences)",
        "units": [
            {
                "id": "99",
                "name": "Unit. 99 Additional Sentences",
                "points": [
                    {
                        "id": "01",
                        "name": "Unit. 99 Additional Sentences",
                        "sentences": [], # Populate with EN (original) since we have no paraphrase
                        "translations": [], # Populate with KO
                        "original_sentences": [],
                        "original_translations": [],
                        "vocab": []
                    }
                ]
            }
        ]
    }
    
    point = new_chapter["units"][0]["points"][0]
    for item in to_add:
        point["sentences"].append(item["en"])
        point["translations"].append(item["ko"])
        point["original_sentences"].append(item["en"])
        point["original_translations"].append(item["ko"])
    
    js_data["chapters"].append(new_chapter)
    
    save_js(BASIC_JS_PATH, js_data)
    print("Basic Data Updated.")

if __name__ == "__main__":
    fix_basic()
