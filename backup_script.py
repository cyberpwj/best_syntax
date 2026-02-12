import os
import shutil

SOURCE_DIR = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing'
BACKUP_DIR = os.path.join(SOURCE_DIR, 'backup', '20260212')

def perform_backup():
    if not os.path.exists(BACKUP_DIR):
        os.makedirs(BACKUP_DIR)
        print(f"Created backup directory: {BACKUP_DIR}")

    # 1. Copy Root Files
    extensions = ['.html', '.css', '.js', '.py', '.json']
    copied_count = 0
    for filename in os.listdir(SOURCE_DIR):
        src_file = os.path.join(SOURCE_DIR, filename)
        if os.path.isfile(src_file):
            _, ext = os.path.splitext(filename)
            if ext.lower() in extensions:
                dst_file = os.path.join(BACKUP_DIR, filename)
                shutil.copy2(src_file, dst_file)
                print(f"Copied: {filename}")
                copied_count += 1
    
    # 2. Copy DB Folder
    src_db = os.path.join(SOURCE_DIR, 'DB')
    dst_db = os.path.join(BACKUP_DIR, 'DB')
    if os.path.exists(src_db):
        if os.path.exists(dst_db):
            shutil.rmtree(dst_db)
        shutil.copytree(src_db, dst_db)
        print(f"Copied folder: DB")
        
    print(f"\nBackup completed successfully.")
    print(f"Total root files copied: {copied_count}")
    print(f"Location: {BACKUP_DIR}")

if __name__ == "__main__":
    perform_backup()
