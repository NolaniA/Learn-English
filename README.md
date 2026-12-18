# English Zero to Hero (A0–C2)

> **[Open the English interactive course](Learn.html)**
> Download the HTML file and open it in your browser. Each of the 42 chapters has three checked steps. Progress stays in this browser when local storage is available. The original course is documented below.

เว็บเรียนภาษาอังกฤษด้วยตนเองสำหรับผู้เรียนภาษาไทย รันบนเครื่องโดยไม่ต้องใช้บัญชี, API key หรือบริการเสียเงิน

## Quick start (Windows / macOS / Linux)
ต้องมี Python 3 และเว็บเบราว์เซอร์ เช่น Chrome, Edge หรือ Firefox ไม่ต้องติดตั้ง Python packages

1. แตก ZIP แล้วเปิด Terminal ในโฟลเดอร์ `english-zero-to-hero`.
2. Windows: ดับเบิลคลิก `start.bat` หรือรัน `py -3 start.py`.
3. macOS/Linux: รัน `python3 start.py`.
4. เปิด `http://127.0.0.1:8765` หากเบราว์เซอร์ไม่เปิดเอง. ปิด server ด้วย Ctrl+C.

ใช้ URL และ browser profile เดิมทุกครั้งเพื่อให้ progress เดิมยังอยู่. หาก port ชน ใช้ `python start.py --port 8766` แต่ progress จะแยกตาม URL; export/import เพื่อย้ายได้. หากเครื่องไม่มี Python สามารถเปิด `index.html` โดยตรงเพื่อทดลองได้ แต่การเก็บข้อมูลบน file:// แตกต่างกันในแต่ละเบราว์เซอร์ จึงแนะนำ local server.

## Curriculum
42 บทเรียน (6 บทต่อระดับ), 168 คำถามแบบเลือกตอบ, 126 รายการคำศัพท์ (อาจมีคำซ้ำ), 84 ตัวอย่างสองภาษา และ 42 งานฝึกปฏิบัติ. บทเรียนสั้นเป็นแกนหลักเพื่อเริ่มฝึกและต่อยอด ไม่ใช่หลักสูตรที่เพียงพอสำหรับรับรอง C2 โดยลำพัง.

| Level | Topics |
|---|---|
| A0 (Pre-A1) | Alphabet, phonics, greetings, numbers, be, commands |
| A1 | Introductions, routines, questions, food, directions, present continuous |
| A2 | Past simple, future, comparisons, travel, present perfect, advice |
| B1 | Narrative tenses, conditionals, relative clauses, emails, opinions, reported speech |
| B2 | Passive, advanced conditionals, collocations, interviews, presentations, arguments |
| C1 | Register, inversion, academic synthesis, negotiation, cohesion, technical communication |
| C2 | Nuance, idioms, rhetoric, editing, mediation, integrated capstone |

## Learning workflow
1. Learn: อ่านคำอธิบายภาษาไทยและศัพท์.
2. Examples: อ่าน ฟัง พูดตามและแปล.
3. Quiz: 4 ข้อ ทีละข้อ (grammar/usage, vocabulary, listening) ระบบสุ่มลำดับตัวเลือก แสดงเฉลยและเหตุผลทันที กดข้อถัดไปเพื่อบันทึกคำตอบ คะแนนผ่าน 75% (3/4).
4. Practice: พิมพ์งานหรือสคริปต์พูด เทียบตัวอย่างและตรวจ checklist ด้วยตัวเอง. กดจบบทเพื่อบันทึกสถานะและไปต่อ.

สามารถเลือกบทเรียนทุกระดับได้ ไม่บังคับลำดับ. แนะนำเรียนตามระดับและฝึกเพิ่มเติมโดยอ่านหนังสือ ฟังผู้พูดจริง สนทนา และให้ผู้มีความสามารถช่วยตรวจงานเขียน. ตัวอย่างงานเขียนระดับสูงบางบทเป็นตัวอย่างโครง/ข้อความย่อ ไม่ใช่คำตอบเต็มจำนวนคำ.

## Progress & privacy
- บันทึกขั้นตอน, คำตอบ quiz หลังยืนยันข้อถัดไป, คะแนนสูงสุด, จำนวนครั้ง, draft, checklist, วันล่าสุด และสถานะสำเร็จด้วย localStorage.
- Dashboard แสดงผลรวมและรายระดับ; ปุ่มเรียนต่อกลับบทล่าสุดที่ยังไม่เสร็จ.
- Export progress เป็น JSON และ Import เพื่อย้ายเครื่องหรือกู้คืน (แทนที่ข้อมูลเดิม; มีการยืนยัน).
- ข้อมูลไม่ถูกส่งไปยัง server ภายนอกโดยแอป. Browser speech synthesis ใช้เสียงที่ระบบรองรับ ซึ่งบาง voice อาจใช้บริการออนไลน์ของผู้ให้บริการ OS/browser; หากเสียงไม่พร้อมให้ดู transcript. ไม่มีการบันทึกไมค์หรือประเมินสำเนียงอัตโนมัติ.
- ล้าง browser data หรือใช้คนละ profile/port อาจทำให้ progress ไม่ปรากฏ; สำรอง JSON เป็นระยะ. อย่า commit progress ส่วนตัวขึ้น GitHub.

## GitHub
ZIP นี้ยังไม่ได้สร้าง repository บน GitHub. สร้าง empty repository ชื่อ `english-zero-to-hero` ในบัญชีของคุณ จากนั้นในโฟลเดอร์โปรเจกต์รัน:

```bash
git init
git add .
git commit -m "Initial English Zero to Hero course"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/english-zero-to-hero.git
git push -u origin main
```

แทน YOUR_USERNAME ด้วยชื่อจริง. เมื่อ push สำเร็จ เครื่องอื่น clone ได้:

```bash
git clone https://github.com/YOUR_USERNAME/english-zero-to-hero.git
cd english-zero-to-hero
python start.py
```

## Structure
```
english-zero-to-hero/
├── index.html           # UI
├── style.css            # responsive styles
├── app.js               # lesson flow, quiz, progress, TTS
├── data/
│   ├── lessons.txt       # editable original lesson source
│   └── course.js         # generated curriculum
├── build.py              # regenerate course.js
├── start.py              # local HTTP server
├── start.bat             # Windows launcher
├── tests/                # optional browser smoke test
└── README.md
```

## Development
แก้ `data/lessons.txt` โดยรักษารูปแบบ 14 fields คั่นด้วย `|`. ศัพท์คั่นด้วย `;`, แต่ละรายการ `English=Thai`; quiz คั่นด้วย `~` ตามลำดับ prompt, correct, distractor 1, distractor 2, explanation. Checklist คั่นด้วย `;`. จากนั้น `python build.py`. รักษา ID/ลำดับบทเดิมเพื่อไม่ให้ progress ผูกผิดบท. `node --check app.js` ตรวจ syntax หากติดตั้ง Node.js. Optional browser smoke test: `pip install playwright` แล้ว `playwright install chromium` และ `python tests/smoke.py` (รองรับ `CHROMIUM_PATH` สำหรับ browser ที่ติดตั้งไว้).

## Reference
ออกแบบหลักสูตรโดยใช้ CEFR เป็นแนวทาง ไม่ใช่ข้อสอบหรือหลักสูตรรับรองจาก Council of Europe:
- https://www.coe.int/en/web/common-european-framework-reference-languages/introduction-and-context
- https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search
