import json

def inspect_js(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    start_idx = content.find('{')
    end_idx = content.rfind('}') + 1
    json_str = content[start_idx:end_idx]
    
    try:
        data = json.loads(json_str)
    except json.JSONDecodeError as e:
        print(f"JSON Error: {e}")
        return

    total = 0
    print(f"{'Unit':<30} | {'Count':<5} | {'Running':<5}")
    print("-" * 45)
    
    for chapter in data.get('chapters', []):
        for unit in chapter.get('units', []):
            u_count = 0
            for point in unit.get('points', []):
                u_count += len(point.get('sentences', []))
            
            total += u_count
            print(f"{unit.get('name'):<30} | {u_count:<5} | {total:<5}")

inspect_js(r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\chunilmun_data.js')
