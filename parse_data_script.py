import re
import json
import os

def parse_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    units = []
    current_unit = None
    current_point = None
    in_vocab = False
    
    # Data structures
    # Unit Object: { "name": "...", "points": [], "vocab": [] }
    # Point Object: { "name": "...", "sentences": [] }
    # Vocab Object: { "word": "...", "meaning": "...", "related_point": None }
    
    vocab_buffer = []

    unit_pattern = re.compile(r'^\[Unit\s+(\d+)\]')
    point_pattern = re.compile(r'^Point\s+(\d+)')
    vocab_header_pattern = re.compile(r'\[Unit\s+\d+\s+Vocabulary\]', re.IGNORECASE)

    for line in lines:
        line = line.strip()
        if not line:
            continue

        # Check Vocab Header
        if vocab_header_pattern.search(line):
            in_vocab = True
            current_point = None # Reset point context when entering vocab (usually at end of unit or start)
            continue

        # Check Unit Header
        unit_match = unit_pattern.match(line)
        if unit_match and "Vocabulary" not in line:
            # Save previous unit if exists
            if current_unit:
                if vocab_buffer:
                    current_unit['vocab'] = vocab_buffer
                    vocab_buffer = []
                units.append(current_unit)
            
            current_unit = {
                "id": unit_match.group(1),
                "name": line,
                "points": [],
                "vocab": []
            }
            current_point = None
            in_vocab = False
            continue

        # Check Point Header
        point_match = point_pattern.match(line)
        if point_match:
            in_vocab = False
            # Check if we have a current unit
            if current_unit is None:
                # Should not happen ideally, but create dummy if needed or skip
                continue
                
            current_point = {
                "id": point_match.group(1),
                "name": line,
                "sentences": []
            }
            current_unit['points'].append(current_point)
            continue

        # Content content
        if in_vocab:
            # Vocab parsing: word meaning, word meaning
            # Split by commas
            parts = [p.strip() for p in line.split(',')]
            for part in parts:
                if not part: continue
                # Split word and meaning (first Korean char)
                kor_match = re.search(r'[가-힣]', part)
                if kor_match:
                    idx = kor_match.start()
                    w = part[:idx].strip()
                    m = part[idx:].strip()
                    vocab_buffer.append({"word": w, "meaning": m})
                else:
                    vocab_buffer.append({"word": part, "meaning": ""})
        
        elif current_point:
            # It's a sentence
            current_point['sentences'].append(line)

    # Append last unit
    if current_unit:
        if vocab_buffer:
            current_unit['vocab'] = vocab_buffer
        units.append(current_unit)

    return units

def map_vocab_to_points(units):
    # Try to find which point a vocab word belongs to
    for unit in units:
        vocab_list = unit.get('vocab', [])
        points = unit.get('points', [])
        
        for v in vocab_list:
            word = v['word'].lower()
            found = False
            for point in points:
                # Check all sentences in point
                for sent in point['sentences']:
                    # Simple check: is word in sentence ignoring case
                    # Remove punctuation for better check
                    sent_clean = re.sub(r'[^\w\s]', '', sent.lower())
                    
                    # Check exact word match (basic)
                    if f" {word} " in f" {sent_clean} ":
                        v['related_point'] = point['name']
                        found = True
                        break # Found the first point it appears in
                if found: break
            
            if not found:
                v['related_point'] = "General" # Or just the Unit name

    return units

def main():
    base_dir = "d:/Antigravity/TranslationTest/어법끝 Start - 해석 paraphrasing/"
    target_file = base_dir + "변형문장.txt"
    json_path = base_dir + "exam_data.js" # Saving as JS for easier import in frontend without server
    
    if not os.path.exists(target_file):
        print("File not found.")
        return

    units = parse_file(target_file)
    units = refine_units(units) # Add some cleaning if needed
    units = map_vocab_to_points(units)
    
    # Wrap in a JS variable
    js_content = f"window.EXAM_DATA = {json.dumps(units, ensure_ascii=False, indent=2)};"
    
    with open(json_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"Data saved to {json_path}")

def refine_units(units):
    # Clean up sentence formatting if needed
    for u in units:
        for p in u['points']:
            # Remove empty strings from sentences
             p['sentences'] = [s for s in p['sentences'] if s]
    return units

if __name__ == "__main__":
    main()
