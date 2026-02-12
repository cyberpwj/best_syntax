
import re
import json
import difflib
import os

def clean_sentence(text):
    # Remove markers
    text = re.sub(r'\(\s*밑줄\s*어법\s*\)', '', text) # (밑줄 어법)
    text = re.sub(r'\(\s*영작\s*\)', '', text) # (영작)
    text = re.sub(r'\(\s*서술형\s*\)', '', text) # (서술형) - Added based on translations file
    text = re.sub(r'\(\s*단어\s*배열\s*:.*?\)', '', text) # (단어 배열: ...)
    text = re.sub(r'\(\s*문맥과\s*어법에\s*맞게\s*:.*?\)', '', text) # (문맥과 어법에 맞게: ...)
    text = re.sub(r'\(\s*문맥과\s*어법에\s*맞게\s*고치기\s*\)', '', text)
    # Also clean extra spaces
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def load_translations(filepath):
    """
    Parses translations.js to get a raw_text -> translation map.
    """
    if not os.path.exists(filepath):
        return {}
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Strip JS assignment
    json_str = content.replace("window.TRANSLATIONS =", "").strip()
    if json_str.endswith(";"):
        json_str = json_str[:-1]
    
    try:
        return json.loads(json_str)
    except json.JSONDecodeError:
        print("Warning: Could not parse translations.js with JSON parser. Attempting regex.")
        # Fallback regex
        data = {}
        # Matches "Key": "Value",
        matches = re.findall(r'"(.*?)":\s*"(.*?)"', json_str)
        for k, v in matches:
            data[k] = v
        return data

def read_file_structure(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    processed_structure = {} 
    
    unit_re = re.compile(r'^\[Unit\s+(\d+)\](.*)')
    point_re = re.compile(r'^Point\s+(\d+):(.*)')
    
    curr_u_id = ""
    curr_u_name = ""
    curr_p_id = ""
    curr_p_name = ""
    in_vocab = False
    
    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Check Unit
        u_match = unit_re.match(line)
        if u_match and "Vocabulary" not in line:
            curr_u_id = u_match.group(1).zfill(2) # Ensure 01 format
            curr_u_name = line
            processed_structure[curr_u_id] = { "name": curr_u_name, "points": {} }
            curr_p_id = ""
            in_vocab = False
            continue
            
        if "Vocabulary]" in line:
            in_vocab = True
            continue
            
        p_match = point_re.match(line)
        if p_match:
            in_vocab = False
            curr_p_id = p_match.group(1).zfill(2)
            curr_p_name = line
            if curr_u_id:
                processed_structure[curr_u_id]["points"][curr_p_id] = {
                    "name": curr_p_name,
                    "sentences": []
                }
            continue
            
        if in_vocab:
            continue
            
        if curr_u_id and curr_p_id:
             processed_structure[curr_u_id]["points"][curr_p_id]["sentences"].append(line)
             
    return processed_structure

def extract_vocab_from_diff(orig_text, para_text):
    def tokenize(s):
        s = re.sub(r'\[.*?\]', '', s) # Remove options
        s = re.sub(r'[^\w\s]', '', s) # Remove punctuation
        return set(s.lower().split())

    orig_tokens = tokenize(orig_text)
    para_tokens = tokenize(para_text)
    
    # New words
    diff = para_tokens - orig_tokens
    return list(diff)

def main():
    base_dir = "d:/Antigravity/TranslationTest/어법끝 Start - 해석 paraphrasing"
    orig_path = os.path.join(base_dir, "원문.txt")
    para_path = os.path.join(base_dir, "변형문장.txt")
    trans_path = os.path.join(base_dir, "translations.js")
    
    # 1. Load Translations
    old_translations = load_translations(trans_path)
    new_translations = {}
    
    # 2. Parse Files
    orig_data = read_file_structure(orig_path)
    para_data = read_file_structure(para_path)
    
    final_output = []
    
    for u_id in sorted(para_data.keys()):
        unit_info = para_data[u_id]
        # Matching unit in original
        # Note: Original might have different unit numbering/formatting, but assuming consistency
        # If u_id doesn't exist in orig, we just process sentences but can't diff vocab
        orig_unit = orig_data.get(u_id)
        
        unit_obj = {
            "id": u_id,
            "name": unit_info["name"],
            "points": []
        }
        
        for p_id in sorted(unit_info["points"].keys()):
            point_info = unit_info["points"][p_id]
            
            point_obj = {
                "id": p_id,
                "name": point_info["name"],
                "sentences": [],
                "vocab": []
            }
            
            p_sentences_raw = point_info["sentences"]
            o_sentences_raw = []
            if orig_unit and p_id in orig_unit["points"]:
                o_sentences_raw = orig_unit["points"][p_id]["sentences"]
            
            # Use max length, but be careful if mismatch
            count = len(p_sentences_raw)
            
            for i in range(count):
                raw_p = p_sentences_raw[i]
                clean_p = clean_sentence(raw_p)
                
                # Update translations map
                # Try exact match first
                if raw_p in old_translations:
                    new_translations[clean_p] = old_translations[raw_p]
                else:
                    # Try finding key that contains raw_p (stripped) or vice versa?
                    # Fallback strategies if simple cleanup mismatches keys in JS
                    # But keys in JS seem to contain markers.
                    # Should be okay.
                    pass
                
                # Vocab logic
                # We need corresponding original sentence
                if i < len(o_sentences_raw):
                    raw_o = o_sentences_raw[i]
                    clean_o = clean_sentence(raw_o)
                    
                    new_words = extract_vocab_from_diff(clean_o, clean_p)
                    for w in new_words:
                        if len(w) > 1 and not w.isdigit():
                             if w not in [x['word'] for x in point_obj['vocab']]:
                                point_obj['vocab'].append({"word": w, "meaning": ""})
                
                point_obj['sentences'].append(clean_p)
            
            unit_obj["points"].append(point_obj)
        
        final_output.append(unit_obj)

    # 3. Write Exam Data
    with open(os.path.join(base_dir, 'exam_data.js'), 'w', encoding='utf-8') as f:
        f.write("window.EXAM_DATA = " + json.dumps(final_output, ensure_ascii=False, indent=2) + ";")
        
    # 4. Write Translations
    with open(os.path.join(base_dir, 'translations.js'), 'w', encoding='utf-8') as f:
        f.write("window.TRANSLATIONS = " + json.dumps(new_translations, ensure_ascii=False, indent=4) + ";")

if __name__ == "__main__":
    main()
