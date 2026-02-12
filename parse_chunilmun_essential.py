import re
import json
import os

def parse_essential_data(text_file_path, vocab_file_path, output_path):
    # Data structure
    data = {
        "chapters": []
    }
    
    current_chapter = None
    current_unit = None
    current_point = None # We will create one point per unit to match Chunilmun Basic structure if needed

    # Helper to find or create chapter
    def get_or_create_chapter(name):
        for ch in data["chapters"]:
            if ch["name"] == name:
                return ch
        new_ch = {"name": name, "units": []}
        data["chapters"].append(new_ch)
        return new_ch

    # Helper to find or create unit
    def get_or_create_unit(chapter, name, unit_id):
        for u in chapter["units"]:
            if u["name"] == name:
                return u, u["points"][0]
        # Create a single point for this unit that holds everything
        new_point = {
            "id": "01", # Fixed ID as '01' for single-point unit structure
            "name": name,
            "sentences": [],
            "translations": [],
            "vocab": [], # Will be populated later
            "original_sentences": [] # Keep original for reference if needed, though user said use paraphrased
        }
        new_unit = {
            "id": unit_id,
            "name": name,
            "points": [new_point] 
        }
        chapter["units"].append(new_unit)
        return new_unit, new_point

    # --- Parse Sentences Text File ---
    with open(text_file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    # Regex patterns
    chapter_pattern = re.compile(r'####\s*\*\*(CHAPTER\s*\d+.*)\*\*')
    unit_pattern = re.compile(r'\*\*(Unit\s*\d+.*)\*\*')
    
    # Sentence patterns
    # 1. **[원문]** ...
    # **[변형]** ...
    # **[해석]** ...
    # Note: numbers are usually "1. **[원문]**"
    
    # We need to maintain state
    # We will assume the file is ordered sequentially: Chapter -> Unit -> Sentences
    
    chapter_name = "Default Chapter" # Fallback
    unit_name = "Default Unit"
    unit_id = "01"
    
    # Temporary storage for the current sentence block being parsed
    current_block = {} 
    
    # We iterate line by line
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        # Check for Chapter
        chk_chapter = chapter_pattern.search(line)
        if chk_chapter:
            chapter_name = chk_chapter.group(1).strip()
            # print(f"Found Chapter: {chapter_name}")
            continue
            
        # Check for Unit
        chk_unit = unit_pattern.search(line)
        if chk_unit:
            unit_name = chk_unit.group(1).strip()
            # Extract ID from Unit name e.g. "Unit 01" -> "01"
            m = re.search(r'Unit\s*(\d+)', unit_name)
            if m:
                unit_id = m.group(1)
            else:
                unit_id = "00"
            # print(f"Found Unit: {unit_name} ({unit_id})")
            continue

        # Check for Original Sentence Start: "1. **[원문]**"
        if "**[원문]**" in line:
            # If we were processing a block, save it if complete, else discard (shouldn't happen if structure is rigid)
            # Actually we handle saving when we find "해석" or the next "원문" - but structure implies order: 원문 -> 변형 -> 해석
            
            # Reset block
            current_block = {'original': None, 'paraphrased': None, 'translation': None}
            
            # Extract text
            # Remove "1. " and "**[원문]** "
            # Handles "1. **[원문]** text"
            # Split by ]** or ]
            parts = line.split('**[원문]**')
            if len(parts) > 1:
                content = parts[1].strip()
                current_block['original'] = content
            continue
            
        if "**[변형]**" in line:
            parts = line.split('**[변형]**')
            if len(parts) > 1:
                content = parts[1].strip()
                # Remove bold markers if present **Text** -> Text
                content = content.replace('**', '')
                current_block['paraphrased'] = content
            continue
            
        if "**[해석]**" in line:
            parts = line.split('**[해석]**')
            if len(parts) > 1:
                content = parts[1].strip()
                current_block['translation'] = content
                
                # Check if we have paraphrased content to save (User wants Paraphrased used as the sentence)
                if current_block.get('paraphrased'):
                    # Add to data structure
                    ch = get_or_create_chapter(chapter_name)
                    u, p = get_or_create_unit(ch, unit_name, unit_id)
                    
                    p['sentences'].append(current_block['paraphrased'])
                    p['translations'].append(current_block['translation'])
                    p['original_sentences'].append(current_block.get('original', ''))
            continue

    # --- Parse Vocab Text File ---
    with open(vocab_file_path, 'r', encoding='utf-8') as f:
        v_lines = f.readlines()
        
    # Reset contexts
    v_chapter_name = "Default Chapter"
    v_unit_name = "Default Unit"
    v_unit_id = "01"
    
    # For vocab, the structure matches the text file sections
    
    for line in v_lines:
        line = line.strip()
        if not line:
            continue
            
        chk_chapter = chapter_pattern.search(line)
        if chk_chapter:
            v_chapter_name = chk_chapter.group(1).strip()
            continue
            
        chk_unit = unit_pattern.search(line)
        if chk_unit:
            v_unit_name = chk_unit.group(1).strip()
            m = re.search(r'Unit\s*(\d+)', v_unit_name)
            if m:
                v_unit_id = m.group(1)
            continue
            
        # Vocab line: "* **word** meaning"
        if line.startswith('* **'):
            # Parse word and meaning
            # Format: * **word** meaning
            try:
                # Remove leading '* '
                content = line[2:]
                # Split by '**'
                # **word** meaning -> ["", "word", " meaning"]
                parts = content.split('**')
                if len(parts) >= 3:
                    word = parts[1].strip()
                    meaning = parts[2].strip()
                    
                    # Find the corresponding unit in our data
                    # We assume names match or IDs match.
                    # Since file structure is parallel, we try to match by ID within the Chapter of same name?
                    # Or just search the whole data for matching unit Name/ID.
                    
                    # Search
                    target_point = None
                    # Try exact chapter/unit match first
                    for ch in data['chapters']:
                        # Loose match for chapter name? The parsing might differ slightly or be identical.
                        # "CHAPTER 01 문장의 시작과 주어"
                        if ch['name'] == v_chapter_name:
                            for u in ch['units']:
                                if u['name'] == v_unit_name:
                                    target_point = u['points'][0]
                                    break
                    
                    # If not found (titles might differ slightly or typos), try matching just by Unit ID?
                    # But Chapter overlaps IDs (Unit 01 in Ch 1 vs Unit ??). Note: Units are usually 1-50+ globally in Chunilmun?
                    # Let's check IDs. In sample: Unit 01.. Unit 13.. Unit 14.. seems sequential globally 1-100+.
                    # So finding unit by ID '01', '02' should work better if chapters are mismatched.
                    
                    if not target_point:
                        for ch in data['chapters']:
                            for u in ch['units']:
                                # Extract number from u['name']
                                u_match = re.search(r'Unit\s*(\d+)', u['name'])
                                if u_match and u_match.group(1) == v_unit_id:
                                    target_point = u['points'][0]
                                    break
                            if target_point: break
                    
                    if target_point:
                        target_point['vocab'].append({'word': word, 'meaning': meaning})
                    # else:
                        # print(f"Warning: Could not find unit for vocab: {word} (Unit: {v_unit_name})")

            except Exception as e:
                print(f"Error parsing vocab line: {line} - {e}")
                pass

    # Wrap in window object
    js_content = "window.CHUNILMUN_ESSENTIAL_DATA = " + json.dumps(data, indent=2, ensure_ascii=False) + ";"
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"Successfully created {output_path} with {len(data['chapters'])} chapters.")

if __name__ == "__main__":
    parse_essential_data('DB/천일문핵심.txt', 'DB/천일문핵심 어휘.txt', 'chunilmun_essential_data.js')
