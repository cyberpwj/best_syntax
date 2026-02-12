import re
import json

TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 정답.txt'
JS_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'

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
        content = f.read()
    
    # Normalize content slightly
    content = content.replace('\r\n', '\n')
    
    # Split by number pattern
    # Use capturing group to keep the delimiters (numbers)
    # Pattern: Line start or Space + Number + Dot + Space
    tokens = re.split(r'(?:^|\n|\s)(\d+)\.\s+', content)
    
    parsed = {}
    
    # tokens[0] is garbage before first match
    # tokens[1] is num, tokens[2] is text
    for i in range(1, len(tokens), 2):
        num_str = tokens[i]
        text_full = tokens[i+1]
        
        try:
            num = int(num_str)
            if num < 1 or num > 1001: continue
            
            # Clean text
            # Remove trailing part if it overlaps with next number pattern? 
            # re.split usually consumes the delimiter, so text_full goes up to next delimiter.
            # But the 'split' regex might match '\n' at the end of text_full?
            # Actually re.split splits AT the match. So text_full is everything BETWEEN matches.
            
            text_clean = text_full.strip()
            
            # Separate EN and KO
            # Strategy: Find the first occurrence of Korean character block towards the end?
            # Or assume format: EN... KO...
            # Bold markers ** ** might be present
            
            text_clean = text_clean.replace('*', '') # Remove bold markers for simple text
            
            # Regex for Korean part
            m = re.search(r'([가-힣].*)$', text_clean, re.DOTALL)
            
            en = ""
            ko = ""
            
            if m:
                ko = m.group(1).strip()
                en = text_clean[:m.start()].strip()
            else:
                # No Korean found? Maybe English only?
                en = text_clean
                ko = "" # Warning
            
            parsed[num] = {"en": en, "ko": ko}
            
        except: pass
        
    return parsed

def update_basic():
    print("Updating Basic Paraphrased Data...")
    js_data = load_js(JS_PATH)
    txt_data = parse_txt(TXT_PATH)
    
    print(f"Found {len(txt_data)} paraphrased sentences in TXT.")
    
    missing_nums = []
    
    # Flatten JS for access (map global_idx -> point)
    # We assume standard order 1..N
    
    # However, Basic JS has 913 + 88 = 1001 sentences now (since we fixed it).
    # We just iterate in order and assign num 1..1001
    
    global_idx = 0
    updated_count = 0
    
    for chapter in js_data.get('chapters', []):
        for unit in chapter.get('units', []):
            for point in unit.get('points', []):
                sents = point.get('sentences', [])
                # Ensure lists exist
                if 'translations' not in point: point['translations'] = []
                
                # Resize translations to match sentences if needed
                while len(point['translations']) < len(sents):
                    point['translations'].append("")
                
                # Iterate sentences in this point
                # Note: sentences might have been populated with originals in fix_basic.py
                # We overwrite them with paraphrased if available.
                
                for i in range(len(sents)):
                    global_idx += 1
                    num = global_idx
                    
                    if num in txt_data:
                        # Update
                        p_data = txt_data[num]
                        
                        # Update sentences (Paraphrased)
                        # Caution: existing content might be original (from previous steps).
                        # We overwrite with paraphrased.
                        sents[i] = p_data["en"]
                        point['translations'][i] = p_data["ko"]
                        updated_count += 1
                    else:
                        missing_nums.append(num)
                        # Leave as is (Original, or empty)
                        
    save_js(JS_PATH, js_data)
    print(f"Updated {updated_count} sentences.")
    
    if missing_nums:
        print(f"Missing {len(missing_nums)} sentences in TXT (Originals kept):")
        # Print ranges for brevity
        ranges = []
        if missing_nums:
            start = missing_nums[0]
            prev = start
            for n in missing_nums[1:]:
                if n != prev + 1:
                    ranges.append(f"{start}-{prev}" if start != prev else f"{start}")
                    start = n
                prev = n
            ranges.append(f"{start}-{prev}" if start != prev else f"{start}")
        print(", ".join(ranges))

if __name__ == "__main__":
    update_basic()
