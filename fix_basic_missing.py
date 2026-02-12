import json
import re
import os
import sys

# Windows console encoding fix
sys.stdout.reconfigure(encoding='utf-8')

JS_FILE = r"d:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js"
TXT_FILE = r"d:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 정답.txt"

def load_txt_map():
    mapping = {}
    if not os.path.exists(TXT_FILE):
        print("TXT File not found.")
        return mapping
        
    with open(TXT_FILE, 'r', encoding='utf-8') as f:
        lines = f.readlines()
        
    # Regex: Number. English Sentence (terminates with period/question/etc or space before Korean) Korean Sentence
    # Strategy: Find first Korean character. Everything before is English.
    for line in lines:
        line = line.strip()
        if not line: continue
        
        # Check for Korean char
        korean_match = re.search(r'[가-힣]', line)
        if korean_match:
            k_start = korean_match.start()
            eng_part = line[:k_start].strip()
            kor_part = line[k_start:].strip()
            
            # Remove leading number "120. "
            eng_clean = re.sub(r'^\d+\.\s*', '', eng_part).strip()
            
            if eng_clean and kor_part:
                mapping[eng_clean] = kor_part
                # Also store variations if needed (e.g. without trailing punctuation)
                mapping[eng_clean.rstrip('.')] = kor_part
        else:
            # Maybe Only English line? (Rare)
            pass
            
    print(f"Loaded {len(mapping)} sentences from Reference TXT.")
    return mapping

def fix_data():
    if not os.path.exists(JS_FILE):
        print("JS File not found.")
        return

    with open(JS_FILE, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract JSON
    start_idx = content.find('{')
    end_idx = content.rfind('}') + 1
    json_str = content[start_idx:end_idx]
    
    try:
        data = json.loads(json_str)
    except Exception as e:
        print(f"Error parsing JSON: {e}")
        return

    ref_map = load_txt_map()
    
    updates_count = 0
    fix_targets_count = 0

    # Specific Fixes
    target_A_key = "rained on the Moon's surface"
    fix_A_sent = "It rained on the Moon's surface for 10 hours in Jan. 25, 2026."
    fix_A_trans = "2026년 1월 25일 달 표면에 10시간 동안 비가 내렸다."

    target_B_key = "The store finished selling a variety of the toys"
    fix_B_sent = "The store finished selling a variety of the toys in 2025."
    fix_B_trans = "그 상점은 2025년에 다양한 장난감 판매를 종료했다."

    for chapter in data['chapters']:
        for unit in chapter['units']:
            for point in unit['points']:
                
                # Check Paraphrased
                sents = point.get('sentences', [])
                trans = point.get('translations', [])
                
                for idx, s in enumerate(sents):
                    # Specific Fix A
                    if target_A_key in s:
                        if "2026" not in s or not trans[idx]:
                            print(f"Fixing Sentence A in {unit['name']}: {s}")
                            sents[idx] = fix_A_sent
                            # Ensure Trans list has size
                            while len(trans) <= idx: trans.append("")
                            trans[idx] = fix_A_trans
                            fix_targets_count += 1
                    
                    # Specific Fix B
                    if target_B_key in s:
                        if "2025" not in s or not trans[idx]:
                            print(f"Fixing Sentence B in {unit['name']}: {s}")
                            sents[idx] = fix_B_sent
                            while len(trans) <= idx: trans.append("")
                            trans[idx] = fix_B_trans
                            fix_targets_count += 1
                    
                    # General Fix: Missing Translation
                    if idx < len(trans):
                        t = trans[idx]
                        if not t or t.strip() == "":
                             # Lookup in Ref Map
                             # Try exact match
                             curr_s = sents[idx].strip()
                             if curr_s in ref_map:
                                 trans[idx] = ref_map[curr_s]
                                 updates_count += 1
                                 print(f"Filled Missing Trans (Exact): {curr_s[:30]}...")
                             else:
                                 # Try stripping trailing period
                                 curr_s_np = curr_s.rstrip('.')
                                 if curr_s_np in ref_map:
                                     trans[idx] = ref_map[curr_s_np]
                                     updates_count += 1
                                     print(f"Filled Missing Trans (NoPeriod): {curr_s[:30]}...")
                
                # Check Original (Optional, but User said 'Check missing translations')
                # Usually Original is same as Reference TXT more likely.
                orig_sents = point.get('original_sentences', [])
                orig_trans = point.get('original_translations', [])
                
                for idx, s in enumerate(orig_sents):
                     if idx < len(orig_trans):
                        t = orig_trans[idx]
                        if not t or t.strip() == "":
                            curr_s = s.strip()
                            if curr_s in ref_map:
                                orig_trans[idx] = ref_map[curr_s]
                                updates_count += 1
                                print(f"Filled Missing Original Trans: {curr_s[:30]}...")

    print(f"Fixed Specific Targets: {fix_targets_count}")
    print(f"Filled General Missing Translations: {updates_count}")

    # Write back
    new_json_str = json.dumps(data, ensure_ascii=False, indent=4)
    new_content = f"window.CHUNILMUN_DATA = {new_json_str};"
    
    with open(JS_FILE, 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("Successfully updated chunilmun_data.js")

if __name__ == "__main__":
    fix_data()
