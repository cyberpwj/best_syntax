import json
import re
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

JS_FILE = r"d:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js"
TXT_FILE = r"d:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 정답.txt"

def load_js_data():
    if not os.path.exists(JS_FILE):
        print(f"File not found: {JS_FILE}")
        return None
        
    with open(JS_FILE, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Extract JSON part
    # Format: window.CHUNILMUN_DATA = {...};
    try:
        start_idx = content.find('{')
        end_idx = content.rfind('}') + 1
        json_str = content[start_idx:end_idx]
        data = json.loads(json_str)
        return data
    except Exception as e:
        print(f"Error parsing JS JSON: {e}")
        return None

def inspect_data(data):
    issues = []
    
    print("--- Inspecting Specific Sentences ---")
    
    targets = [
        "rained on the Moon's surface",
        "finished selling a variety"
    ]
    
    found_targets = {t: False for t in targets}

    if not data or 'chapters' not in data:
        print("Invalid Data Structure")
        return

    for chapter in data['chapters']:
        for unit in chapter['units']:
            for point in unit['points']:
                # Function to check sentence list
                def check_list(s_list, t_list, label):
                    for idx, sent in enumerate(s_list):
                        # check targets
                        for t in targets:
                            if t in sent:
                                found_targets[t] = True
                                print(f"Found Target in {unit['name']} - {point['name']} ({label}):")
                                print(f"  Sent: {sent}")
                                trans = t_list[idx] if idx < len(t_list) else "N/A"
                                print(f"  Trans: {trans}")
                                # Check year missing?
                                if "2026" in t and "2026" not in sent:
                                    print("  WARNING: Year 2026 missing.")
                                if "2025" in t and "2025" not in sent:
                                    print("  WARNING: Year 2025 missing.")
                
                check_list(point.get('original_sentences', []), point.get('original_translations', []), 'Original')
                check_list(point.get('sentences', []), point.get('translations', []), 'Paraphrased')

                # Check for Missing Translations (Empty or None)
                orig_s = point.get('original_sentences', [])
                orig_t = point.get('original_translations', [])
                for idx, t in enumerate(orig_t):
                    s = orig_s[idx] if idx < len(orig_s) else ""
                    if not t or t.strip() == "":
                         # Allow empty if sentence is also empty or placehoder
                         if s and s.strip():
                             issues.append(f"Missing Original Trans in {unit['name']}: {s[:30]}...")

    print("\n--- Missing Translations Report ---")
    if issues:
        for i in issues[:20]: # Show first 20
            print(i)
        if len(issues) > 20:
            print(f"... and {len(issues)-20} more.")
    else:
        print("No missing translations found.")

    print("\n--- Checking Source TXT for Targets ---")
    if os.path.exists(TXT_FILE):
        with open(TXT_FILE, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        for i, line in enumerate(lines):
            for t in targets:
                if t in line:
                    print(f"Source Line {i+1}: {line.strip()}")
                    # Check next lines for translation context if relevant
                    if i+1 < len(lines): print(f"  Next: {lines[i+1].strip()}")

if __name__ == "__main__":
    data = load_js_data()
    inspect_data(data)
