import json
import re
import os

def load_js_data(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        start_idx = content.find('{')
        end_idx = content.rfind('}') + 1
        json_str = content[start_idx:end_idx]
        return json.loads(json_str)
    except Exception as e:
        print(f"Error loading {filepath}: {e}")
        return None

def analyze_chunilmun(data, book_name):
    print(f"\n--- Analyzing {book_name} ---")
    total_sentences = 0
    unit_count = 0
    
    units = []
    
    if data and 'chapters' in data:
        for chapter in data['chapters']:
            for unit in chapter.get('units', []):
                unit_count += 1
                points = unit.get('points', [])
                if not points:
                    print(f"Warning: Unit {unit.get('name')} has no points.")
                    continue
                
                # Chunilmun usually has 1 point per unit or similar structure
                u_sents = 0
                for point in points:
                    sents = point.get('sentences', [])
                    u_sents += len(sents)
                
                total_sentences += u_sents
                units.append((unit.get('name'), u_sents, total_sentences))
    
    print(f"Total Units: {unit_count}")
    print(f"Total Sentences: {total_sentences}")
    
    # Check for empty units
    empty_units = [u for u in units if u[1] == 0]
    if empty_units:
        print(f"Empty Units: {len(empty_units)}")
        for u in empty_units:
            print(f"  - {u[0]}")
            
    return total_sentences, units

basic_path = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js'
essential_path = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_essential_data.js'

basic_data = load_js_data(basic_path)
essential_data = load_js_data(essential_path)

if basic_data:
    analyze_chunilmun(basic_data, "Chunilmun Basic")
    
if essential_data:
    analyze_chunilmun(essential_data, "Chunilmun Essential")
