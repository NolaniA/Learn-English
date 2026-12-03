window.COURSE = [
  {
    "id": "A0-01",
    "level": "A0",
    "title": "Alphabet & spelling",
    "thai": "ตัวอักษรและการสะกด",
    "body": "ภาษาอังกฤษมี 26 ตัวอักษร มีรูปตัวใหญ่และตัวเล็ก ตัวอักษรชื่อ A /eɪ/ ไม่จำเป็นต้องมีเสียงเดียวในทุกคำ เช่น apple กับ name. เมื่อต้องสะกดชื่อ ให้พูดตัวอักษรทีละตัว.",
    "vocab": [
      {
        "en": "letter",
        "th": "ตัวอักษร"
      },
      {
        "en": "spell",
        "th": "สะกด"
      },
      {
        "en": "name",
        "th": "ชื่อ"
      }
    ],
    "examples": [
      {
        "en": "My name is Ben. B-E-N.",
        "th": "ฉันชื่อเบน สะกด B-E-N"
      },
      {
        "en": "How do you spell your name?",
        "th": "ตัวอย่างการถามวิธีสะกดชื่อ"
      }
    ],
    "questions": [
      {
        "prompt": "Which is the lowercase form of B?",
        "options": [
          "b",
          "d",
          "p"
        ],
        "answer": "b",
        "why": "b คือรูปตัวเล็กของ B"
      },
      {
        "prompt": "Which question asks for spelling?",
        "options": [
          "How do you spell it?",
          "How old are you?",
          "Where are you?"
        ],
        "answer": "How do you spell it?",
        "why": "spell หมายถึงสะกด"
      },
      {
        "prompt": "คำว่า “letter” หมายถึงอะไร?",
        "options": [
          "ตัวอักษร",
          "สะกด",
          "ชื่อ"
        ],
        "answer": "ตัวอักษร",
        "why": "letter = ตัวอักษร"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "How do you spell your name?",
        "options": [
          "How do you spell your name?",
          "My name is Ben. B-E-N.",
          "A cat is on a mat."
        ],
        "answer": "How do you spell your name?",
        "why": "ตัวอย่างการถามวิธีสะกดชื่อ"
      }
    ],
    "task": "สะกดชื่อจริงและนามสกุลเป็นภาษาอังกฤษ แล้วอ่านออกเสียง",
    "model": "My name is Maya. M-A-Y-A.",
    "rubric": [
      "สะกดตัวอักษรให้ครบ",
      "แยกเสียงแต่ละตัวชัดเจน"
    ]
  },
  {
    "id": "A0-02",
    "level": "A0",
    "title": "Sounds & phonics",
    "thai": "เสียงพื้นฐาน",
    "body": "ตัวอักษรกับเสียงไม่ตรงกันเสมอ ฝึก /æ/ ใน cat, /ʌ/ ใน cup และ /iː/ ใน see. เสียงท้ายคำสำคัญ เช่น cap กับ cab ต่างกันที่เสียงท้าย. ฟังแล้วเลียนแบบทีละคำ.",
    "vocab": [
      {
        "en": "cat",
        "th": "แมว"
      },
      {
        "en": "cup",
        "th": "ถ้วย"
      },
      {
        "en": "see",
        "th": "เห็น"
      }
    ],
    "examples": [
      {
        "en": "I see a cat.",
        "th": "ฉันเห็นแมว"
      },
      {
        "en": "A cat is on a mat.",
        "th": "ฝึกเสียง /æ/ ใน cat และ mat"
      }
    ],
    "questions": [
      {
        "prompt": "Which word rhymes with cat?",
        "options": [
          "mat",
          "cup",
          "see"
        ],
        "answer": "mat",
        "why": "cat และ mat มีเสียงท้ายคล้องจอง"
      },
      {
        "prompt": "Which pair differs in its final consonant?",
        "options": [
          "cap / cab",
          "cat / mat",
          "see / she"
        ],
        "answer": "cap / cab",
        "why": "cap กับ cab ต่างกันที่ /p/ และ /b/"
      },
      {
        "prompt": "คำว่า “cat” หมายถึงอะไร?",
        "options": [
          "แมว",
          "ถ้วย",
          "เห็น"
        ],
        "answer": "แมว",
        "why": "cat = แมว"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "A cat is on a mat.",
        "options": [
          "A cat is on a mat.",
          "I see a cat.",
          "Good morning. How are you?"
        ],
        "answer": "A cat is on a mat.",
        "why": "ฝึกเสียง /æ/ ใน cat และ mat"
      }
    ],
    "task": "อ่าน cat, mat, cup, cap, cab, see ช้า ๆ แล้วอ่านประโยค",
    "model": "I see a cat on a mat.",
    "rubric": [
      "ออกเสียงท้ายคำ",
      "แยก cap กับ cab"
    ]
  },
  {
    "id": "A0-03",
    "level": "A0",
    "title": "Greetings",
    "thai": "คำทักทาย",
    "body": "Hello และ Hi ใช้ทักทาย Good morning ใช้ช่วงเช้า Good night ใช้กล่าวลาก่อนนอน ไม่ใช่ทักทายตอนค่ำตามปกติ. Thank you ใช้ขอบคุณ และ Sorry ใช้ขอโทษ.",
    "vocab": [
      {
        "en": "hello",
        "th": "สวัสดี"
      },
      {
        "en": "thanks",
        "th": "ขอบคุณ"
      },
      {
        "en": "goodbye",
        "th": "ลาก่อน"
      }
    ],
    "examples": [
      {
        "en": "Hello! Nice to meet you.",
        "th": "สวัสดี ยินดีที่ได้รู้จัก"
      },
      {
        "en": "Good morning. How are you?",
        "th": "สวัสดีตอนเช้า สบายดีไหม"
      }
    ],
    "questions": [
      {
        "prompt": "What do you say before going to bed?",
        "options": [
          "Good night.",
          "Good morning.",
          "Good afternoon."
        ],
        "answer": "Good night.",
        "why": "Good night ใช้กล่าวลาก่อนนอน"
      },
      {
        "prompt": "Reply to Thank you. ",
        "options": [
          "You're welcome.",
          "Good night.",
          "I'm ten."
        ],
        "answer": "You're welcome.",
        "why": "You're welcome เป็นคำตอบรับคำขอบคุณ"
      },
      {
        "prompt": "คำว่า “hello” หมายถึงอะไร?",
        "options": [
          "สวัสดี",
          "ขอบคุณ",
          "ลาก่อน"
        ],
        "answer": "สวัสดี",
        "why": "hello = สวัสดี"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Good morning. How are you?",
        "options": [
          "Good morning. How are you?",
          "Hello! Nice to meet you.",
          "What time is it? It's nine."
        ],
        "answer": "Good morning. How are you?",
        "why": "สวัสดีตอนเช้า สบายดีไหม"
      }
    ],
    "task": "จำลองทักทายคนที่เพิ่งรู้จักและกล่าวลา",
    "model": "Hi! Nice to meet you. Goodbye!",
    "rubric": [
      "มีคำทักทาย",
      "มีคำกล่าวลา"
    ]
  },
  {
    "id": "A0-04",
    "level": "A0",
    "title": "Numbers & time",
    "thai": "ตัวเลขและเวลา",
    "body": "ตัวเลข 0–10 คือ zero, one, two, three, four, five, six, seven, eight, nine, ten. 13 = thirteen, 30 = thirty. เวลา 7:30 พูด seven thirty ได้. ใช้ at ก่อนเวลา.",
    "vocab": [
      {
        "en": "three",
        "th": "สาม"
      },
      {
        "en": "thirty",
        "th": "สามสิบ"
      },
      {
        "en": "clock",
        "th": "นาฬิกา"
      }
    ],
    "examples": [
      {
        "en": "The class starts at seven thirty.",
        "th": "ชั้นเรียนเริ่มเจ็ดโมงครึ่ง"
      },
      {
        "en": "What time is it? It's nine.",
        "th": "ตอนนี้เก้าโมง"
      }
    ],
    "questions": [
      {
        "prompt": "Which number is thirteen?",
        "options": [
          "13",
          "30",
          "3"
        ],
        "answer": "13",
        "why": "thirteen คือ 13"
      },
      {
        "prompt": "Choose the correct time phrase. ",
        "options": [
          "at eight",
          "in eight",
          "on eight"
        ],
        "answer": "at eight",
        "why": "ใช้ at กับเวลาเจาะจง"
      },
      {
        "prompt": "คำว่า “three” หมายถึงอะไร?",
        "options": [
          "สาม",
          "สามสิบ",
          "นาฬิกา"
        ],
        "answer": "สาม",
        "why": "three = สาม"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "What time is it? It's nine.",
        "options": [
          "What time is it? It's nine.",
          "The class starts at seven thirty.",
          "Are you happy? Yes, I am."
        ],
        "answer": "What time is it? It's nine.",
        "why": "ตอนนี้เก้าโมง"
      }
    ],
    "task": "พูดเบอร์โทรสมมติและเวลาเริ่มงาน",
    "model": "My number is 1234. I start at nine.",
    "rubric": [
      "อ่านตัวเลขครบ",
      "ใช้ at กับเวลา"
    ]
  },
  {
    "id": "A0-05",
    "level": "A0",
    "title": "People & be",
    "thai": "สรรพนามและ verb to be",
    "body": "I คู่กับ am, he/she/it คู่กับ is, you/we/they คู่กับ are. ประโยคปฏิเสธเติม not หลัง be และคำถามสลับ be ไปหน้า subject. ในภาษาอังกฤษโดยทั่วไปต้องมีประธาน.",
    "vocab": [
      {
        "en": "student",
        "th": "นักเรียน"
      },
      {
        "en": "friend",
        "th": "เพื่อน"
      },
      {
        "en": "happy",
        "th": "มีความสุข"
      }
    ],
    "examples": [
      {
        "en": "I am a student. She is my friend.",
        "th": "ฉันเป็นนักเรียน เธอเป็นเพื่อนฉัน"
      },
      {
        "en": "Are you happy? Yes, I am.",
        "th": "คุณมีความสุขไหม ใช่"
      }
    ],
    "questions": [
      {
        "prompt": "I ___ happy.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": "am",
        "why": "I ใช้ am"
      },
      {
        "prompt": "___ they students?",
        "options": [
          "Are",
          "Is",
          "Am"
        ],
        "answer": "Are",
        "why": "they ใช้ are และย้ายไปหน้าประธาน"
      },
      {
        "prompt": "คำว่า “student” หมายถึงอะไร?",
        "options": [
          "นักเรียน",
          "เพื่อน",
          "มีความสุข"
        ],
        "answer": "นักเรียน",
        "why": "student = นักเรียน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Are you happy? Yes, I am.",
        "options": [
          "Are you happy? Yes, I am.",
          "I am a student. She is my friend.",
          "Don't touch that book."
        ],
        "answer": "Are you happy? Yes, I am.",
        "why": "คุณมีความสุขไหม ใช่"
      }
    ],
    "task": "เขียนแนะนำตัวสามประโยคด้วย am/is/are",
    "model": "I am Kim. I am a student. My friends are kind.",
    "rubric": [
      "ใช้ be ถูกกับประธาน",
      "มีประธานทุกประโยค"
    ]
  },
  {
    "id": "A0-06",
    "level": "A0",
    "title": "Objects & simple commands",
    "thai": "สิ่งของและคำสั่ง",
    "body": "a ใช้ก่อนเสียงพยัญชนะ an ก่อนเสียงสระ เช่น an apple. this ใช้ของใกล้ that ใช้ของไกล. คำสั่งใช้กริยารูปพื้นฐาน เช่น Open the door. คำสั่งปฏิเสธใช้ Don't.",
    "vocab": [
      {
        "en": "book",
        "th": "หนังสือ"
      },
      {
        "en": "door",
        "th": "ประตู"
      },
      {
        "en": "apple",
        "th": "แอปเปิล"
      }
    ],
    "examples": [
      {
        "en": "This is an apple. Open the door, please.",
        "th": "นี่คือแอปเปิล กรุณาเปิดประตู"
      },
      {
        "en": "Don't touch that book.",
        "th": "อย่าแตะหนังสือเล่มนั้น"
      }
    ],
    "questions": [
      {
        "prompt": "Choose the article: ___ apple.",
        "options": [
          "an",
          "a",
          "are"
        ],
        "answer": "an",
        "why": "apple เริ่มด้วยเสียงสระ"
      },
      {
        "prompt": "Which is a negative command?",
        "options": [
          "Don't open the door.",
          "Not open door.",
          "You not open."
        ],
        "answer": "Don't open the door.",
        "why": "คำสั่งปฏิเสธใช้ Don't + verb"
      },
      {
        "prompt": "คำว่า “book” หมายถึงอะไร?",
        "options": [
          "หนังสือ",
          "ประตู",
          "แอปเปิล"
        ],
        "answer": "หนังสือ",
        "why": "book = หนังสือ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Don't touch that book.",
        "options": [
          "Don't touch that book.",
          "This is an apple. Open the door, please.",
          "Where are you from? I'm from Thailand."
        ],
        "answer": "Don't touch that book.",
        "why": "อย่าแตะหนังสือเล่มนั้น"
      }
    ],
    "task": "ชี้สิ่งของรอบตัว 3 อย่างและพูดคำสั่งสุภาพ",
    "model": "This is a book. That is a chair. Please sit down.",
    "rubric": [
      "ใช้ a/an ถูก",
      "ใช้กริยารูปพื้นฐาน"
    ]
  },
  {
    "id": "A1-01",
    "level": "A1",
    "title": "Introducing yourself",
    "thai": "การแนะนำตัว",
    "body": "ใช้ be กับชื่อ อาชีพ และถิ่นที่อยู่ เช่น I'm from Thailand. ใช้ live in กับเมือง และ work as กับตำแหน่งงาน. ถามข้อมูลด้วย What, Where, Who.",
    "vocab": [
      {
        "en": "country",
        "th": "ประเทศ"
      },
      {
        "en": "job",
        "th": "งาน"
      },
      {
        "en": "live",
        "th": "อาศัย"
      }
    ],
    "examples": [
      {
        "en": "I live in Bangkok and work as a tester.",
        "th": "ฉันอยู่กรุงเทพและทำงานเป็นเทสเตอร์"
      },
      {
        "en": "Where are you from? I'm from Thailand.",
        "th": "คุณมาจากไหน ฉันมาจากประเทศไทย"
      }
    ],
    "questions": [
      {
        "prompt": "I work ___ an engineer.",
        "options": [
          "as",
          "at",
          "on"
        ],
        "answer": "as",
        "why": "work as ใช้บอกบทบาท"
      },
      {
        "prompt": "___ are you from?",
        "options": [
          "Where",
          "Who",
          "When"
        ],
        "answer": "Where",
        "why": "Where ถามสถานที่"
      },
      {
        "prompt": "คำว่า “country” หมายถึงอะไร?",
        "options": [
          "ประเทศ",
          "งาน",
          "อาศัย"
        ],
        "answer": "ประเทศ",
        "why": "country = ประเทศ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Where are you from? I'm from Thailand.",
        "options": [
          "Where are you from? I'm from Thailand.",
          "I live in Bangkok and work as a tester.",
          "Does he work on Sundays? No, he doesn't."
        ],
        "answer": "Where are you from? I'm from Thailand.",
        "why": "คุณมาจากไหน ฉันมาจากประเทศไทย"
      }
    ],
    "task": "แนะนำตัว 30 วินาที ชื่อ เมือง งาน และงานอดิเรก",
    "model": "I'm Alex. I live in Bangkok. I work as a tester. I like reading.",
    "rubric": [
      "ข้อมูลครบ",
      "ประโยคสมบูรณ์"
    ]
  },
  {
    "id": "A1-02",
    "level": "A1",
    "title": "Present simple & routines",
    "thai": "กิจวัตรประจำวัน",
    "body": "Present simple ใช้กิจวัตรและข้อเท็จจริง I work แต่ he works. คำถามใช้ do/does และปฏิเสธ don't/doesn't ตามด้วยกริยารูปพื้นฐาน. usually และ often มักอยู่หน้ากริยาหลัก.",
    "vocab": [
      {
        "en": "usually",
        "th": "โดยปกติ"
      },
      {
        "en": "breakfast",
        "th": "อาหารเช้า"
      },
      {
        "en": "wake",
        "th": "ตื่น"
      }
    ],
    "examples": [
      {
        "en": "She usually wakes up at six.",
        "th": "เธอมักตื่นหกโมง"
      },
      {
        "en": "Does he work on Sundays? No, he doesn't.",
        "th": "เขาทำงานวันอาทิตย์ไหม ไม่"
      }
    ],
    "questions": [
      {
        "prompt": "He ___ coffee every day.",
        "options": [
          "drinks",
          "drink",
          "drinking"
        ],
        "answer": "drinks",
        "why": "he เติม s"
      },
      {
        "prompt": "Does she ___ here?",
        "options": [
          "work",
          "works",
          "working"
        ],
        "answer": "work",
        "why": "หลัง does ใช้ base verb"
      },
      {
        "prompt": "คำว่า “usually” หมายถึงอะไร?",
        "options": [
          "โดยปกติ",
          "อาหารเช้า",
          "ตื่น"
        ],
        "answer": "โดยปกติ",
        "why": "usually = โดยปกติ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Does he work on Sundays? No, he doesn't.",
        "options": [
          "Does he work on Sundays? No, he doesn't.",
          "She usually wakes up at six.",
          "Can I have some water, please?"
        ],
        "answer": "Does he work on Sundays? No, he doesn't.",
        "why": "เขาทำงานวันอาทิตย์ไหม ไม่"
      }
    ],
    "task": "เขียนกิจวัตรห้าประโยคและตั้งคำถามหนึ่งข้อ",
    "model": "I wake up at seven. I usually drink tea. Do you work on Fridays?",
    "rubric": [
      "ใช้ s เมื่อประธานเอกพจน์บุรุษที่สาม",
      "ใช้ do/does ถูก"
    ]
  },
  {
    "id": "A1-03",
    "level": "A1",
    "title": "Questions & requests",
    "thai": "การถามและขอร้อง",
    "body": "Can you + verb ใช้ขอให้ผู้อื่นทำสิ่งใด Can I + verb ใช้ขออนุญาตหรือขอบางอย่าง. Wh-questions เช่น What do you need? ใช้ถามข้อมูล. Please เพิ่มความสุภาพ.",
    "vocab": [
      {
        "en": "help",
        "th": "ช่วย"
      },
      {
        "en": "repeat",
        "th": "พูดซ้ำ"
      },
      {
        "en": "need",
        "th": "ต้องการ"
      }
    ],
    "examples": [
      {
        "en": "Can you repeat that, please?",
        "th": "ช่วยพูดซ้ำได้ไหม"
      },
      {
        "en": "Can I have some water, please?",
        "th": "ขอน้ำหน่อยได้ไหม"
      }
    ],
    "questions": [
      {
        "prompt": "Can you ___ me?",
        "options": [
          "help",
          "helps",
          "helping"
        ],
        "answer": "help",
        "why": "หลัง can ใช้ base verb"
      },
      {
        "prompt": "Which asks for permission?",
        "options": [
          "Can I sit here?",
          "Do I sit here every day?",
          "Where do I sit?"
        ],
        "answer": "Can I sit here?",
        "why": "Can I ใช้ขออนุญาต"
      },
      {
        "prompt": "คำว่า “help” หมายถึงอะไร?",
        "options": [
          "ช่วย",
          "พูดซ้ำ",
          "ต้องการ"
        ],
        "answer": "ช่วย",
        "why": "help = ช่วย"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Can I have some water, please?",
        "options": [
          "Can I have some water, please?",
          "Can you repeat that, please?",
          "How much water do you need?"
        ],
        "answer": "Can I have some water, please?",
        "why": "ขอน้ำหน่อยได้ไหม"
      }
    ],
    "task": "ถามทางและขอให้คู่สนทนาพูดซ้ำ",
    "model": "Where is the station? Can you repeat that, please?",
    "rubric": [
      "ใช้ can + verb",
      "มี please"
    ]
  },
  {
    "id": "A1-04",
    "level": "A1",
    "title": "Food & quantities",
    "thai": "อาหารและปริมาณ",
    "body": "คำนามนับได้ใช้ a/an และพหูพจน์ เช่น apples. คำนามนับไม่ได้ เช่น water, rice ใช้ some หรือ much ตามบริบท. many ใช้กับคำนามนับได้พหูพจน์. Would like ใช้สั่งอาหารสุภาพ.",
    "vocab": [
      {
        "en": "rice",
        "th": "ข้าว"
      },
      {
        "en": "menu",
        "th": "เมนู"
      },
      {
        "en": "bill",
        "th": "ใบเรียกเก็บเงิน"
      }
    ],
    "examples": [
      {
        "en": "I'd like some rice and a glass of water.",
        "th": "ฉันขอข้าวและน้ำหนึ่งแก้ว"
      },
      {
        "en": "How much water do you need?",
        "th": "คุณต้องการน้ำเท่าไร"
      }
    ],
    "questions": [
      {
        "prompt": "How ___ apples are there?",
        "options": [
          "many",
          "much",
          "a"
        ],
        "answer": "many",
        "why": "apples นับได้พหูพจน์"
      },
      {
        "prompt": "I'd like ___ rice.",
        "options": [
          "some",
          "a",
          "an"
        ],
        "answer": "some",
        "why": "rice เป็นคำนามนับไม่ได้"
      },
      {
        "prompt": "คำว่า “rice” หมายถึงอะไร?",
        "options": [
          "ข้าว",
          "เมนู",
          "ใบเรียกเก็บเงิน"
        ],
        "answer": "ข้าว",
        "why": "rice = ข้าว"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "How much water do you need?",
        "options": [
          "How much water do you need?",
          "I'd like some rice and a glass of water.",
          "Go straight and turn left at the bank."
        ],
        "answer": "How much water do you need?",
        "why": "คุณต้องการน้ำเท่าไร"
      }
    ],
    "task": "จำลองสั่งอาหารและขอเช็กบิล",
    "model": "I'd like some soup, please. Can I have the bill?",
    "rubric": [
      "ใช้ some/a เหมาะสม",
      "ขออย่างสุภาพ"
    ]
  },
  {
    "id": "A1-05",
    "level": "A1",
    "title": "Places & directions",
    "thai": "สถานที่และการบอกทาง",
    "body": "There is ใช้สิ่งเดียวหรือนับไม่ได้ There are ใช้พหูพจน์. ใช้ next to, opposite, between บอกตำแหน่ง. คำสั่ง Go straight, Turn left ใช้บอกทาง.",
    "vocab": [
      {
        "en": "station",
        "th": "สถานี"
      },
      {
        "en": "opposite",
        "th": "ตรงข้าม"
      },
      {
        "en": "between",
        "th": "ระหว่าง"
      }
    ],
    "examples": [
      {
        "en": "There is a bank next to the station.",
        "th": "มีธนาคารข้างสถานี"
      },
      {
        "en": "Go straight and turn left at the bank.",
        "th": "ตรงไปแล้วเลี้ยวซ้ายที่ธนาคาร"
      }
    ],
    "questions": [
      {
        "prompt": "There ___ two shops.",
        "options": [
          "are",
          "is",
          "am"
        ],
        "answer": "are",
        "why": "two shops เป็นพหูพจน์"
      },
      {
        "prompt": "Opposite means ___.",
        "options": [
          "across from",
          "inside",
          "behind"
        ],
        "answer": "across from",
        "why": "opposite หมายถึงตรงข้าม"
      },
      {
        "prompt": "คำว่า “station” หมายถึงอะไร?",
        "options": [
          "สถานี",
          "ตรงข้าม",
          "ระหว่าง"
        ],
        "answer": "สถานี",
        "why": "station = สถานี"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Go straight and turn left at the bank.",
        "options": [
          "Go straight and turn left at the bank.",
          "There is a bank next to the station.",
          "What are you doing? I'm cooking."
        ],
        "answer": "Go straight and turn left at the bank.",
        "why": "ตรงไปแล้วเลี้ยวซ้ายที่ธนาคาร"
      }
    ],
    "task": "อธิบายทางจากบ้านไปสถานที่ใกล้ ๆ",
    "model": "Go straight. Turn right. The shop is next to the bank.",
    "rubric": [
      "ใช้คำสั่งถูก",
      "มีคำบอกตำแหน่ง"
    ]
  },
  {
    "id": "A1-06",
    "level": "A1",
    "title": "Present continuous",
    "thai": "สิ่งที่กำลังเกิดขึ้น",
    "body": "Present continuous = am/is/are + verb-ing ใช้สิ่งที่กำลังเกิดขึ้นหรือสถานการณ์ชั่วคราว. เปรียบเทียบ I work every day กับ I am working now. กริยาบอกสภาวะอย่าง know มักไม่ใช้รูป continuous ในความหมายทั่วไป.",
    "vocab": [
      {
        "en": "currently",
        "th": "ในขณะนี้"
      },
      {
        "en": "wait",
        "th": "รอ"
      },
      {
        "en": "study",
        "th": "เรียน"
      }
    ],
    "examples": [
      {
        "en": "They are studying English right now.",
        "th": "พวกเขากำลังเรียนภาษาอังกฤษ"
      },
      {
        "en": "What are you doing? I'm cooking.",
        "th": "กำลังทำอะไร ฉันกำลังทำอาหาร"
      }
    ],
    "questions": [
      {
        "prompt": "She ___ reading now.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": "is",
        "why": "she ใช้ is"
      },
      {
        "prompt": "I ___ the answer. (state)",
        "options": [
          "know",
          "am knowing",
          "knowing"
        ],
        "answer": "know",
        "why": "know เป็น stative verb ในความหมายนี้"
      },
      {
        "prompt": "คำว่า “currently” หมายถึงอะไร?",
        "options": [
          "ในขณะนี้",
          "รอ",
          "เรียน"
        ],
        "answer": "ในขณะนี้",
        "why": "currently = ในขณะนี้"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "What are you doing? I'm cooking.",
        "options": [
          "What are you doing? I'm cooking.",
          "They are studying English right now.",
          "Did you enjoy the trip? Yes, I did."
        ],
        "answer": "What are you doing? I'm cooking.",
        "why": "กำลังทำอะไร ฉันกำลังทำอาหาร"
      }
    ],
    "task": "บรรยายสิ่งที่คนรอบตัวกำลังทำสามประโยค",
    "model": "I am studying. My friend is cooking. They are talking.",
    "rubric": [
      "มี be + ing",
      "แยกกิจวัตรกับสิ่งที่กำลังทำ"
    ]
  },
  {
    "id": "A2-01",
    "level": "A2",
    "title": "Past simple",
    "thai": "เล่าเรื่องในอดีต",
    "body": "Past simple ใช้เหตุการณ์ที่จบแล้ว กริยาปกติเติม -ed ส่วนกริยาไม่ปกติเปลี่ยนรูป เช่น go→went, see→saw. คำถามและปฏิเสธใช้ did + base verb.",
    "vocab": [
      {
        "en": "yesterday",
        "th": "เมื่อวาน"
      },
      {
        "en": "trip",
        "th": "การเดินทาง"
      },
      {
        "en": "arrive",
        "th": "มาถึง"
      }
    ],
    "examples": [
      {
        "en": "We went to the beach yesterday.",
        "th": "เราไปชายหาดเมื่อวาน"
      },
      {
        "en": "Did you enjoy the trip? Yes, I did.",
        "th": "สนุกกับทริปไหม ใช่"
      }
    ],
    "questions": [
      {
        "prompt": "She ___ home last night.",
        "options": [
          "went",
          "go",
          "goes"
        ],
        "answer": "went",
        "why": "went เป็นอดีตของ go"
      },
      {
        "prompt": "Did you ___ him?",
        "options": [
          "see",
          "saw",
          "seen"
        ],
        "answer": "see",
        "why": "หลัง did ใช้ base verb"
      },
      {
        "prompt": "คำว่า “yesterday” หมายถึงอะไร?",
        "options": [
          "เมื่อวาน",
          "การเดินทาง",
          "มาถึง"
        ],
        "answer": "เมื่อวาน",
        "why": "yesterday = เมื่อวาน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Did you enjoy the trip? Yes, I did.",
        "options": [
          "Did you enjoy the trip? Yes, I did.",
          "We went to the beach yesterday.",
          "The phone is ringing. I'll answer it."
        ],
        "answer": "Did you enjoy the trip? Yes, I did.",
        "why": "สนุกกับทริปไหม ใช่"
      }
    ],
    "task": "เล่าเหตุการณ์เมื่อวานห้าประโยค",
    "model": "I woke up late. I went to work. I met a friend.",
    "rubric": [
      "ใช้ past simple",
      "มีคำบอกเวลา"
    ]
  },
  {
    "id": "A2-02",
    "level": "A2",
    "title": "Future plans",
    "thai": "แผนในอนาคต",
    "body": "be going to ใช้แผนที่มีอยู่หรือคาดการณ์จากหลักฐาน will มักใช้ตัดสินใจขณะพูด สัญญา หรือคาดการณ์. Present continuous ใช้การนัดหมายที่จัดไว้แล้วได้.",
    "vocab": [
      {
        "en": "plan",
        "th": "แผน"
      },
      {
        "en": "appointment",
        "th": "นัดหมาย"
      },
      {
        "en": "tomorrow",
        "th": "พรุ่งนี้"
      }
    ],
    "examples": [
      {
        "en": "I'm meeting my doctor tomorrow.",
        "th": "ฉันมีนัดพบหมอพรุ่งนี้"
      },
      {
        "en": "The phone is ringing. I'll answer it.",
        "th": "โทรศัพท์ดัง ฉันจะรับเอง"
      }
    ],
    "questions": [
      {
        "prompt": "Look at those clouds! It ___ rain.",
        "options": [
          "is going to",
          "was",
          "does"
        ],
        "answer": "is going to",
        "why": "going to ใช้คาดการณ์จากหลักฐาน"
      },
      {
        "prompt": "A sudden offer: I ___ help you.",
        "options": [
          "will",
          "did",
          "have"
        ],
        "answer": "will",
        "why": "will ใช้เสนอช่วยทันที"
      },
      {
        "prompt": "คำว่า “plan” หมายถึงอะไร?",
        "options": [
          "แผน",
          "นัดหมาย",
          "พรุ่งนี้"
        ],
        "answer": "แผน",
        "why": "plan = แผน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The phone is ringing. I'll answer it.",
        "options": [
          "The phone is ringing. I'll answer it.",
          "I'm meeting my doctor tomorrow.",
          "It's the most useful tool in the shop."
        ],
        "answer": "The phone is ringing. I'll answer it.",
        "why": "โทรศัพท์ดัง ฉันจะรับเอง"
      }
    ],
    "task": "เขียนแผนสุดสัปดาห์และคำสัญญาหนึ่งข้อ",
    "model": "I'm going to visit my parents. I'll call you tonight.",
    "rubric": [
      "ใช้ going to",
      "ใช้ will เหมาะสม"
    ]
  },
  {
    "id": "A2-03",
    "level": "A2",
    "title": "Comparisons",
    "thai": "การเปรียบเทียบ",
    "body": "คำคุณศัพท์สั้นใช้ -er/-est เช่น faster/fastest. คำยาวใช้ more/most เช่น more expensive. รูปไม่ปกติ good→better→best. ใช้ than ใน comparative และ the ใน superlative ตามบริบท.",
    "vocab": [
      {
        "en": "cheap",
        "th": "ราคาถูก"
      },
      {
        "en": "expensive",
        "th": "แพง"
      },
      {
        "en": "better",
        "th": "ดีกว่า"
      }
    ],
    "examples": [
      {
        "en": "This phone is cheaper than that one.",
        "th": "โทรศัพท์นี้ถูกกว่าเครื่องนั้น"
      },
      {
        "en": "It's the most useful tool in the shop.",
        "th": "มันเป็นเครื่องมือที่มีประโยชน์ที่สุดในร้าน"
      }
    ],
    "questions": [
      {
        "prompt": "This car is ___ than mine.",
        "options": [
          "faster",
          "fastest",
          "more fast"
        ],
        "answer": "faster",
        "why": "fast ใช้ faster"
      },
      {
        "prompt": "The irregular comparative of good is ___.",
        "options": [
          "better",
          "gooder",
          "best"
        ],
        "answer": "better",
        "why": "better คือขั้นกว่า"
      },
      {
        "prompt": "คำว่า “cheap” หมายถึงอะไร?",
        "options": [
          "ราคาถูก",
          "แพง",
          "ดีกว่า"
        ],
        "answer": "ราคาถูก",
        "why": "cheap = ราคาถูก"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "It's the most useful tool in the shop.",
        "options": [
          "It's the most useful tool in the shop.",
          "This phone is cheaper than that one.",
          "The train is delayed by twenty minutes."
        ],
        "answer": "It's the most useful tool in the shop.",
        "why": "มันเป็นเครื่องมือที่มีประโยชน์ที่สุดในร้าน"
      }
    ],
    "task": "เปรียบเทียบโทรศัพท์หรือคอมพิวเตอร์สองรุ่น",
    "model": "A is cheaper than B, but B is faster.",
    "rubric": [
      "ใช้ than",
      "ใช้ comparative ถูก"
    ]
  },
  {
    "id": "A2-04",
    "level": "A2",
    "title": "Travel & problems",
    "thai": "การเดินทางและปัญหา",
    "body": "ใช้ could เพื่อขอความช่วยเหลือสุภาพ และ need to เพื่อบอกความจำเป็น. at ใช้จุดสถานที่ เช่น at the airport; in ใช้พื้นที่ เช่น in Bangkok. ฝึกอ่านป้ายและประกาศ.",
    "vocab": [
      {
        "en": "delay",
        "th": "ความล่าช้า"
      },
      {
        "en": "ticket",
        "th": "ตั๋ว"
      },
      {
        "en": "platform",
        "th": "ชานชาลา"
      }
    ],
    "examples": [
      {
        "en": "Could you tell me where platform two is?",
        "th": "ช่วยบอกได้ไหมว่าชานชาลาสองอยู่ไหน"
      },
      {
        "en": "The train is delayed by twenty minutes.",
        "th": "รถไฟล่าช้ายี่สิบนาที"
      }
    ],
    "questions": [
      {
        "prompt": "Could you tell me where the gate ___?",
        "options": [
          "is",
          "is it",
          "does"
        ],
        "answer": "is",
        "why": "คำถามอ้อมใช้ลำดับ subject + verb"
      },
      {
        "prompt": "Delayed by twenty minutes means ___.",
        "options": [
          "twenty minutes late",
          "twenty minutes early",
          "cancelled"
        ],
        "answer": "twenty minutes late",
        "why": "delay คือความล่าช้า"
      },
      {
        "prompt": "คำว่า “delay” หมายถึงอะไร?",
        "options": [
          "ความล่าช้า",
          "ตั๋ว",
          "ชานชาลา"
        ],
        "answer": "ความล่าช้า",
        "why": "delay = ความล่าช้า"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The train is delayed by twenty minutes.",
        "options": [
          "The train is delayed by twenty minutes.",
          "Could you tell me where platform two is?",
          "I have already finished my homework."
        ],
        "answer": "The train is delayed by twenty minutes.",
        "why": "รถไฟล่าช้ายี่สิบนาที"
      }
    ],
    "task": "จำลองตั๋วหายที่สถานีและขอความช่วยเหลือ",
    "model": "I've lost my ticket. Could you help me, please?",
    "rubric": [
      "บอกปัญหาชัดเจน",
      "ขอความช่วยเหลือสุภาพ"
    ]
  },
  {
    "id": "A2-05",
    "level": "A2",
    "title": "Present perfect",
    "thai": "ประสบการณ์และผลปัจจุบัน",
    "body": "have/has + past participle ใช้ประสบการณ์ที่ไม่ได้ระบุเวลาที่จบ หรือเหตุการณ์ที่มีผลถึงปัจจุบัน. ใช้ ever, never, already, yet. ถ้าระบุเวลาที่จบชัด เช่น yesterday มักใช้ past simple.",
    "vocab": [
      {
        "en": "experience",
        "th": "ประสบการณ์"
      },
      {
        "en": "already",
        "th": "แล้ว"
      },
      {
        "en": "yet",
        "th": "หรือยัง"
      }
    ],
    "examples": [
      {
        "en": "Have you ever visited Chiang Mai?",
        "th": "เคยไปเชียงใหม่ไหม"
      },
      {
        "en": "I have already finished my homework.",
        "th": "ฉันทำการบ้านเสร็จแล้ว"
      }
    ],
    "questions": [
      {
        "prompt": "She has ___ her keys.",
        "options": [
          "lost",
          "lose",
          "losing"
        ],
        "answer": "lost",
        "why": "lost คือ past participle"
      },
      {
        "prompt": "I ___ him yesterday.",
        "options": [
          "met",
          "have met",
          "meet"
        ],
        "answer": "met",
        "why": "yesterday เป็นช่วงเวลาที่จบแล้ว"
      },
      {
        "prompt": "คำว่า “experience” หมายถึงอะไร?",
        "options": [
          "ประสบการณ์",
          "แล้ว",
          "หรือยัง"
        ],
        "answer": "ประสบการณ์",
        "why": "experience = ประสบการณ์"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "I have already finished my homework.",
        "options": [
          "I have already finished my homework.",
          "Have you ever visited Chiang Mai?",
          "You mustn't smoke here."
        ],
        "answer": "I have already finished my homework.",
        "why": "ฉันทำการบ้านเสร็จแล้ว"
      }
    ],
    "task": "เขียนประสบการณ์ที่เคยและไม่เคยทำ แล้วเล่าเวลาเฉพาะหนึ่งเหตุการณ์",
    "model": "I've visited Japan. I've never been to Canada. I went to Japan in 2024.",
    "rubric": [
      "ใช้ have/has + V3",
      "แยกเวลาที่จบแล้ว"
    ]
  },
  {
    "id": "A2-06",
    "level": "A2",
    "title": "Health & advice",
    "thai": "สุขภาพและการให้คำแนะนำ",
    "body": "should + base verb ใช้แนะนำ must ใช้ความจำเป็นหรือข้อบังคับ have to ใช้ความจำเป็น. don't have to หมายถึงไม่จำเป็น ส่วน mustn't หมายถึงห้าม.",
    "vocab": [
      {
        "en": "headache",
        "th": "ปวดหัว"
      },
      {
        "en": "rest",
        "th": "พัก"
      },
      {
        "en": "appointment",
        "th": "นัดหมาย"
      }
    ],
    "examples": [
      {
        "en": "You should drink more water and rest.",
        "th": "คุณควรดื่มน้ำเพิ่มและพักผ่อน"
      },
      {
        "en": "You mustn't smoke here.",
        "th": "ห้ามสูบบุหรี่ที่นี่"
      }
    ],
    "questions": [
      {
        "prompt": "You ___ see a doctor if it gets worse.",
        "options": [
          "should",
          "should to",
          "shoulding"
        ],
        "answer": "should",
        "why": "should ตามด้วย base verb"
      },
      {
        "prompt": "Don't have to means ___.",
        "options": [
          "not necessary",
          "forbidden",
          "required"
        ],
        "answer": "not necessary",
        "why": "ไม่จำเป็น ไม่ใช่ห้าม"
      },
      {
        "prompt": "คำว่า “headache” หมายถึงอะไร?",
        "options": [
          "ปวดหัว",
          "พัก",
          "นัดหมาย"
        ],
        "answer": "ปวดหัว",
        "why": "headache = ปวดหัว"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "You mustn't smoke here.",
        "options": [
          "You mustn't smoke here.",
          "You should drink more water and rest.",
          "When I arrived, the meeting had already started."
        ],
        "answer": "You mustn't smoke here.",
        "why": "ห้ามสูบบุหรี่ที่นี่"
      }
    ],
    "task": "จำลองอธิบายอาการและให้คำแนะนำทั่วไป",
    "model": "I have a headache. You should rest and drink water.",
    "rubric": [
      "ใช้ have กับอาการ",
      "ใช้ should + verb"
    ]
  },
  {
    "id": "B1-01",
    "level": "B1",
    "title": "Narrative tenses",
    "thai": "การเล่าเรื่องหลายกาล",
    "body": "Past continuous ใช้ฉากหรือเหตุการณ์ที่กำลังเกิดขึ้นในอดีต Past simple ใช้เหตุการณ์หลัก Past perfect (had + V3) ใช้เหตุการณ์ก่อนอีกเหตุการณ์ในอดีต.",
    "vocab": [
      {
        "en": "interrupt",
        "th": "ขัดจังหวะ"
      },
      {
        "en": "realize",
        "th": "ตระหนัก"
      },
      {
        "en": "eventually",
        "th": "ในที่สุด"
      }
    ],
    "examples": [
      {
        "en": "I was walking home when it started to rain.",
        "th": "ฉันกำลังเดินกลับบ้านเมื่อฝนเริ่มตก"
      },
      {
        "en": "When I arrived, the meeting had already started.",
        "th": "เมื่อฉันมาถึง การประชุมเริ่มไปแล้ว"
      }
    ],
    "questions": [
      {
        "prompt": "I ___ dinner when you called.",
        "options": [
          "was cooking",
          "cook",
          "have cooked"
        ],
        "answer": "was cooking",
        "why": "past continuous เป็นฉากที่กำลังเกิดขึ้น"
      },
      {
        "prompt": "The train had left before we ___.",
        "options": [
          "arrived",
          "arrive",
          "have arrived"
        ],
        "answer": "arrived",
        "why": "past simple ใช้เหตุการณ์หลังในอดีต"
      },
      {
        "prompt": "คำว่า “interrupt” หมายถึงอะไร?",
        "options": [
          "ขัดจังหวะ",
          "ตระหนัก",
          "ในที่สุด"
        ],
        "answer": "ขัดจังหวะ",
        "why": "interrupt = ขัดจังหวะ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "When I arrived, the meeting had already started.",
        "options": [
          "When I arrived, the meeting had already started.",
          "I was walking home when it started to rain.",
          "If I were you, I would ask for feedback."
        ],
        "answer": "When I arrived, the meeting had already started.",
        "why": "เมื่อฉันมาถึง การประชุมเริ่มไปแล้ว"
      }
    ],
    "task": "เล่าเหตุการณ์ผิดแผน 80 คำ โดยใช้ทั้งสาม tense",
    "model": "I was waiting for the bus when I realized I had left my wallet at home.",
    "rubric": [
      "ลำดับเหตุการณ์ชัด",
      "ใช้ทั้งสาม tense"
    ]
  },
  {
    "id": "B1-02",
    "level": "B1",
    "title": "Conditionals",
    "thai": "เงื่อนไขและสมมติฐาน",
    "body": "Zero: if + present, present ใช้ข้อเท็จจริง. First: if + present, will + verb ใช้ความเป็นไปได้. Second: if + past, would + verb ใช้สมมติฐานที่ห่างจากความจริง.",
    "vocab": [
      {
        "en": "unless",
        "th": "ถ้าไม่"
      },
      {
        "en": "possibility",
        "th": "ความเป็นไปได้"
      },
      {
        "en": "imagine",
        "th": "จินตนาการ"
      }
    ],
    "examples": [
      {
        "en": "If I have time, I'll help you.",
        "th": "ถ้ามีเวลาฉันจะช่วย"
      },
      {
        "en": "If I were you, I would ask for feedback.",
        "th": "ถ้าฉันเป็นคุณ ฉันจะขอความคิดเห็น"
      }
    ],
    "questions": [
      {
        "prompt": "If it rains, we ___ stay home.",
        "options": [
          "will",
          "would have",
          "did"
        ],
        "answer": "will",
        "why": "first conditional ใช้ will"
      },
      {
        "prompt": "If I had more money, I ___ travel.",
        "options": [
          "would",
          "will",
          "have"
        ],
        "answer": "would",
        "why": "second conditional ใช้ would"
      },
      {
        "prompt": "คำว่า “unless” หมายถึงอะไร?",
        "options": [
          "ถ้าไม่",
          "ความเป็นไปได้",
          "จินตนาการ"
        ],
        "answer": "ถ้าไม่",
        "why": "unless = ถ้าไม่"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "If I were you, I would ask for feedback.",
        "options": [
          "If I were you, I would ask for feedback.",
          "If I have time, I'll help you.",
          "My laptop, which is five years old, still works."
        ],
        "answer": "If I were you, I would ask for feedback.",
        "why": "ถ้าฉันเป็นคุณ ฉันจะขอความคิดเห็น"
      }
    ],
    "task": "เขียนเงื่อนไขจริงหนึ่งข้อและสมมติสองข้อ",
    "model": "If I finish early, I'll call. If I had a car, I would drive to work.",
    "rubric": [
      "ใช้ tense ถูก",
      "ความหมายสมเหตุสมผล"
    ]
  },
  {
    "id": "B1-03",
    "level": "B1",
    "title": "Relative clauses",
    "thai": "การขยายคำนาม",
    "body": "who ใช้กับคน which ใช้กับสิ่งของ that ใช้ได้ทั้งสองใน defining clauses. non-defining clause ให้ข้อมูลเสริม ใช้ comma และไม่ใช้ that. where ใช้สถานที่ในความหมายที่ซึ่ง.",
    "vocab": [
      {
        "en": "colleague",
        "th": "เพื่อนร่วมงาน"
      },
      {
        "en": "device",
        "th": "อุปกรณ์"
      },
      {
        "en": "neighborhood",
        "th": "ย่าน"
      }
    ],
    "examples": [
      {
        "en": "The woman who helped me is my colleague.",
        "th": "ผู้หญิงที่ช่วยฉันคือเพื่อนร่วมงาน"
      },
      {
        "en": "My laptop, which is five years old, still works.",
        "th": "แล็ปท็อปของฉันซึ่งอายุห้าปียังใช้ได้"
      }
    ],
    "questions": [
      {
        "prompt": "The person ___ called you is here.",
        "options": [
          "who",
          "where",
          "when"
        ],
        "answer": "who",
        "why": "who ใช้แทนคน"
      },
      {
        "prompt": "My car, ___ is old, works well.",
        "options": [
          "which",
          "that",
          "who"
        ],
        "answer": "which",
        "why": "non-defining ใช้ which ไม่ใช้ that"
      },
      {
        "prompt": "คำว่า “colleague” หมายถึงอะไร?",
        "options": [
          "เพื่อนร่วมงาน",
          "อุปกรณ์",
          "ย่าน"
        ],
        "answer": "เพื่อนร่วมงาน",
        "why": "colleague = เพื่อนร่วมงาน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "My laptop, which is five years old, still works.",
        "options": [
          "My laptop, which is five years old, still works.",
          "The woman who helped me is my colleague.",
          "Please let me know if you need further information."
        ],
        "answer": "My laptop, which is five years old, still works.",
        "why": "แล็ปท็อปของฉันซึ่งอายุห้าปียังใช้ได้"
      }
    ],
    "task": "เขียนอธิบายคน สถานที่ และอุปกรณ์ด้วย relative clause",
    "model": "A router is a device that forwards packets.",
    "rubric": [
      "relative pronoun ถูก",
      "comma ถูกเมื่อเป็นข้อมูลเสริม"
    ]
  },
  {
    "id": "B1-04",
    "level": "B1",
    "title": "Workplace emails",
    "thai": "อีเมลการทำงาน",
    "body": "อีเมลควรมี subject ชัดเจน คำทักทาย จุดประสงค์ รายละเอียด สิ่งที่ต้องการและคำลงท้าย. ใช้ Could you... และ I would appreciate... เพื่อขออย่างสุภาพ. ระบุ deadline ให้ชัด.",
    "vocab": [
      {
        "en": "request",
        "th": "คำขอ"
      },
      {
        "en": "deadline",
        "th": "กำหนดส่ง"
      },
      {
        "en": "attachment",
        "th": "ไฟล์แนบ"
      }
    ],
    "examples": [
      {
        "en": "Could you send me the report by Friday?",
        "th": "ช่วยส่งรายงานภายในวันศุกร์ได้ไหม"
      },
      {
        "en": "Please let me know if you need further information.",
        "th": "แจ้งฉันได้หากต้องการข้อมูลเพิ่มเติม"
      }
    ],
    "questions": [
      {
        "prompt": "Which is a clear subject?",
        "options": [
          "Request: QA report by Friday",
          "Hello",
          "Important!!!"
        ],
        "answer": "Request: QA report by Friday",
        "why": "หัวเรื่องที่บอกงานและเวลาชัดเจน"
      },
      {
        "prompt": "Choose the polite request. ",
        "options": [
          "Could you review this file?",
          "Review it now!",
          "You review file."
        ],
        "answer": "Could you review this file?",
        "why": "Could you เหมาะกับคำขอสุภาพ"
      },
      {
        "prompt": "คำว่า “request” หมายถึงอะไร?",
        "options": [
          "คำขอ",
          "กำหนดส่ง",
          "ไฟล์แนบ"
        ],
        "answer": "คำขอ",
        "why": "request = คำขอ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Please let me know if you need further information.",
        "options": [
          "Please let me know if you need further information.",
          "Could you send me the report by Friday?",
          "Although it's expensive, it saves time."
        ],
        "answer": "Please let me know if you need further information.",
        "why": "แจ้งฉันได้หากต้องการข้อมูลเพิ่มเติม"
      }
    ],
    "task": "เขียนอีเมลขอให้เพื่อนร่วมงานตรวจรายงาน 80 คำ",
    "model": "Subject: Report review. Hi Sam, could you review the attached report by Friday? Thank you. Best, Alex.",
    "rubric": [
      "มี subject และ deadline",
      "น้ำเสียงสุภาพ"
    ]
  },
  {
    "id": "B1-05",
    "level": "B1",
    "title": "Opinions & discussion",
    "thai": "แสดงความคิดเห็น",
    "body": "ใช้ In my opinion หรือ I think ตามด้วยเหตุผล ใช้ because, however, although เชื่อมความคิด. เห็นต่างสุภาพด้วย I see your point, but... พยายามยกตัวอย่างสนับสนุน.",
    "vocab": [
      {
        "en": "agree",
        "th": "เห็นด้วย"
      },
      {
        "en": "reason",
        "th": "เหตุผล"
      },
      {
        "en": "benefit",
        "th": "ประโยชน์"
      }
    ],
    "examples": [
      {
        "en": "I see your point, but the cost is too high.",
        "th": "เข้าใจประเด็นของคุณ แต่ต้นทุนสูงเกินไป"
      },
      {
        "en": "Although it's expensive, it saves time.",
        "th": "แม้จะแพง แต่ช่วยประหยัดเวลา"
      }
    ],
    "questions": [
      {
        "prompt": "Which signals contrast?",
        "options": [
          "However",
          "Because",
          "Therefore"
        ],
        "answer": "However",
        "why": "however แสดงความขัดแย้ง"
      },
      {
        "prompt": "Which is a polite disagreement?",
        "options": [
          "I see your point, but I disagree.",
          "You're wrong.",
          "That's stupid."
        ],
        "answer": "I see your point, but I disagree.",
        "why": "ยอมรับมุมมองแล้วอธิบายความต่าง"
      },
      {
        "prompt": "คำว่า “agree” หมายถึงอะไร?",
        "options": [
          "เห็นด้วย",
          "เหตุผล",
          "ประโยชน์"
        ],
        "answer": "เห็นด้วย",
        "why": "agree = เห็นด้วย"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Although it's expensive, it saves time.",
        "options": [
          "Although it's expensive, it saves time.",
          "I see your point, but the cost is too high.",
          "He asked me where I lived."
        ],
        "answer": "Although it's expensive, it saves time.",
        "why": "แม้จะแพง แต่ช่วยประหยัดเวลา"
      }
    ],
    "task": "พูด 2 นาทีว่าการทำงานที่บ้านดีหรือไม่",
    "model": "I think remote work saves time because there is no commute. However, communication can be harder.",
    "rubric": [
      "มีจุดยืนและเหตุผล",
      "กล่าวถึงอีกมุม"
    ]
  },
  {
    "id": "B1-06",
    "level": "B1",
    "title": "Reported speech",
    "thai": "การรายงานคำพูด",
    "body": "Reported speech มักถอย tense เมื่อกริยารายงานเป็นอดีต เช่น am→was, will→would แต่ไม่จำเป็นเสมอถ้าข้อเท็จจริงยังเป็นจริง. say + clause; tell + person + clause. คำถามอ้อมไม่สลับกริยา.",
    "vocab": [
      {
        "en": "mention",
        "th": "กล่าวถึง"
      },
      {
        "en": "explain",
        "th": "อธิบาย"
      },
      {
        "en": "report",
        "th": "รายงาน"
      }
    ],
    "examples": [
      {
        "en": "She said that she was tired.",
        "th": "เธอบอกว่าเธอเหนื่อย"
      },
      {
        "en": "He asked me where I lived.",
        "th": "เขาถามฉันว่าอาศัยอยู่ไหน"
      }
    ],
    "questions": [
      {
        "prompt": "She told ___ that she was busy.",
        "options": [
          "me",
          "to me",
          "that me"
        ],
        "answer": "me",
        "why": "tell ต้องมีผู้รับสารในโครงสร้างนี้"
      },
      {
        "prompt": "He asked where I ___.",
        "options": [
          "lived",
          "did live",
          "was I live"
        ],
        "answer": "lived",
        "why": "reported question ใช้ลำดับบอกเล่า"
      },
      {
        "prompt": "คำว่า “mention” หมายถึงอะไร?",
        "options": [
          "กล่าวถึง",
          "อธิบาย",
          "รายงาน"
        ],
        "answer": "กล่าวถึง",
        "why": "mention = กล่าวถึง"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "He asked me where I lived.",
        "options": [
          "He asked me where I lived.",
          "She said that she was tired.",
          "I had my laptop repaired yesterday."
        ],
        "answer": "He asked me where I lived.",
        "why": "เขาถามฉันว่าอาศัยอยู่ไหน"
      }
    ],
    "task": "รายงานบทสนทนาสามประโยค",
    "model": "She said she was busy. She asked when the meeting started.",
    "rubric": [
      "ใช้ say/tell ถูก",
      "ลำดับคำถามอ้อมถูก"
    ]
  },
  {
    "id": "B2-01",
    "level": "B2",
    "title": "Passive & causative",
    "thai": "ประโยคกรรมและการให้ผู้อื่นทำ",
    "body": "Passive ใช้ be + V3 เพื่อเน้นสิ่งที่ได้รับการกระทำ เช่น The issue was resolved. Causative have/get + object + V3 ใช้เมื่อจัดให้ผู้อื่นทำสิ่งหนึ่ง เช่น I had my laptop repaired. เลือก active เมื่อผู้กระทำสำคัญ.",
    "vocab": [
      {
        "en": "resolve",
        "th": "แก้ไข"
      },
      {
        "en": "inspect",
        "th": "ตรวจสอบ"
      },
      {
        "en": "repair",
        "th": "ซ่อม"
      }
    ],
    "examples": [
      {
        "en": "The network was restored after the fault was identified.",
        "th": "เครือข่ายกลับมาใช้งานหลังพบข้อขัดข้อง"
      },
      {
        "en": "I had my laptop repaired yesterday.",
        "th": "ฉันนำแล็ปท็อปไปให้ช่างซ่อมเมื่อวาน"
      }
    ],
    "questions": [
      {
        "prompt": "The report ___ by the team yesterday.",
        "options": [
          "was completed",
          "completed",
          "is completing"
        ],
        "answer": "was completed",
        "why": "passive past = was + V3"
      },
      {
        "prompt": "I had my car ___.",
        "options": [
          "serviced",
          "service",
          "servicing"
        ],
        "answer": "serviced",
        "why": "have + object + V3"
      },
      {
        "prompt": "คำว่า “resolve” หมายถึงอะไร?",
        "options": [
          "แก้ไข",
          "ตรวจสอบ",
          "ซ่อม"
        ],
        "answer": "แก้ไข",
        "why": "resolve = แก้ไข"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "I had my laptop repaired yesterday.",
        "options": [
          "I had my laptop repaired yesterday.",
          "The network was restored after the fault was identified.",
          "If I had accepted the offer, I would be abroad now."
        ],
        "answer": "I had my laptop repaired yesterday.",
        "why": "ฉันนำแล็ปท็อปไปให้ช่างซ่อมเมื่อวาน"
      }
    ],
    "task": "เขียนรายงานเหตุขัดข้อง 100 คำโดยใช้ passive และ causative",
    "model": "The switch was replaced. We had the cables tested before service resumed.",
    "rubric": [
      "ใช้ passive เหมาะสม",
      "ใช้ causative ถูก"
    ]
  },
  {
    "id": "B2-02",
    "level": "B2",
    "title": "Advanced conditionals",
    "thai": "เงื่อนไขอดีตและแบบผสม",
    "body": "Third conditional: if + had + V3, would have + V3 ใช้สมมติอดีตที่ไม่เกิดจริง. Mixed conditional เชื่อมเหตุอดีตกับผลปัจจุบัน เช่น If I had studied harder, I would know more now.",
    "vocab": [
      {
        "en": "regret",
        "th": "เสียดาย"
      },
      {
        "en": "consequence",
        "th": "ผลตามมา"
      },
      {
        "en": "prevent",
        "th": "ป้องกัน"
      }
    ],
    "examples": [
      {
        "en": "If we had tested earlier, we would have found the bug.",
        "th": "ถ้าทดสอบก่อนหน้านี้ เราคงพบข้อผิดพลาดแล้ว"
      },
      {
        "en": "If I had accepted the offer, I would be abroad now.",
        "th": "ถ้ารับข้อเสนอ ตอนนี้คงอยู่ต่างประเทศ"
      }
    ],
    "questions": [
      {
        "prompt": "If they had checked, they ___ the error.",
        "options": [
          "would have noticed",
          "will notice",
          "would notice yesterday"
        ],
        "answer": "would have noticed",
        "why": "ผลสมมติในอดีตใช้ would have + V3"
      },
      {
        "prompt": "If I had saved more, I ___ less worried now.",
        "options": [
          "would be",
          "would have been yesterday",
          "will be"
        ],
        "answer": "would be",
        "why": "mixed conditional ผลปัจจุบันใช้ would + base"
      },
      {
        "prompt": "คำว่า “regret” หมายถึงอะไร?",
        "options": [
          "เสียดาย",
          "ผลตามมา",
          "ป้องกัน"
        ],
        "answer": "เสียดาย",
        "why": "regret = เสียดาย"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "If I had accepted the offer, I would be abroad now.",
        "options": [
          "If I had accepted the offer, I would be abroad now.",
          "If we had tested earlier, we would have found the bug.",
          "Please carry out the tests and report the results."
        ],
        "answer": "If I had accepted the offer, I would be abroad now.",
        "why": "ถ้ารับข้อเสนอ ตอนนี้คงอยู่ต่างประเทศ"
      }
    ],
    "task": "อธิบายความผิดพลาดในโครงการและทางเลือกที่ไม่ได้ทำ",
    "model": "If we had reviewed the design, we would have avoided the delay.",
    "rubric": [
      "แยกเหตุจริงจากสมมติ",
      "ใช้ tense สอดคล้องเวลา"
    ]
  },
  {
    "id": "B2-03",
    "level": "B2",
    "title": "Collocations & phrasal verbs",
    "thai": "คำที่ใช้คู่กันและกริยาวลี",
    "body": "Collocation คือคำที่นิยมใช้ร่วมกัน เช่น make a decision, take responsibility. Phrasal verb เช่น carry out = ดำเนินการ; put off = เลื่อน. บางคำแยกกรรมได้ เช่น turn it off แต่ไม่ใช่ turn off it.",
    "vocab": [
      {
        "en": "carry out",
        "th": "ดำเนินการ"
      },
      {
        "en": "put off",
        "th": "เลื่อน"
      },
      {
        "en": "look into",
        "th": "ตรวจสอบ"
      }
    ],
    "examples": [
      {
        "en": "We need to look into the issue before making a decision.",
        "th": "ต้องตรวจสอบปัญหาก่อนตัดสินใจ"
      },
      {
        "en": "Please carry out the tests and report the results.",
        "th": "กรุณาดำเนินการทดสอบและรายงานผล"
      }
    ],
    "questions": [
      {
        "prompt": "Choose the natural collocation.",
        "options": [
          "make a decision",
          "do a decision",
          "take a decisioning"
        ],
        "answer": "make a decision",
        "why": "make a decision ใช้เป็นธรรมชาติ"
      },
      {
        "prompt": "Replace turn off the light with a pronoun.",
        "options": [
          "turn it off",
          "turn off it",
          "turn it"
        ],
        "answer": "turn it off",
        "why": "กรรมสรรพนามอยู่กลาง separable phrasal verb"
      },
      {
        "prompt": "คำว่า “carry out” หมายถึงอะไร?",
        "options": [
          "ดำเนินการ",
          "เลื่อน",
          "ตรวจสอบ"
        ],
        "answer": "ดำเนินการ",
        "why": "carry out = ดำเนินการ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Please carry out the tests and report the results.",
        "options": [
          "Please carry out the tests and report the results.",
          "We need to look into the issue before making a decision.",
          "Could you describe a time when you solved a difficult problem?"
        ],
        "answer": "Please carry out the tests and report the results.",
        "why": "กรุณาดำเนินการทดสอบและรายงานผล"
      }
    ],
    "task": "เขียนบทสนทนาเรื่องแก้ปัญหาโดยใช้ 4 collocations/phrasal verbs",
    "model": "Let's look into the issue, carry out tests, and make a decision.",
    "rubric": [
      "ใช้คำคู่เป็นธรรมชาติ",
      "วางกรรมถูก"
    ]
  },
  {
    "id": "B2-04",
    "level": "B2",
    "title": "Job interviews",
    "thai": "สัมภาษณ์งาน",
    "body": "ตอบแบบ STAR: Situation, Task, Action, Result. ใช้รายละเอียดเฉพาะและผลลัพธ์ที่ตรวจสอบได้ หลีกเลี่ยงการอ้างตัวเลขที่ไม่มีหลักฐาน. ใช้ past tense เล่าประสบการณ์และ present tense อธิบายทักษะ.",
    "vocab": [
      {
        "en": "achievement",
        "th": "ความสำเร็จ"
      },
      {
        "en": "responsibility",
        "th": "ความรับผิดชอบ"
      },
      {
        "en": "challenge",
        "th": "ความท้าทาย"
      }
    ],
    "examples": [
      {
        "en": "I identified the root cause and documented the fix.",
        "th": "ฉันระบุสาเหตุหลักและจัดทำเอกสารการแก้ไข"
      },
      {
        "en": "Could you describe a time when you solved a difficult problem?",
        "th": "ช่วยเล่าครั้งที่คุณแก้ปัญหายาก ๆ ได้ไหม"
      }
    ],
    "questions": [
      {
        "prompt": "What does R in STAR stand for?",
        "options": [
          "Result",
          "Reason",
          "Review"
        ],
        "answer": "Result",
        "why": "R คือผลลัพธ์"
      },
      {
        "prompt": "Which response gives concrete evidence?",
        "options": [
          "I automated ten test cases and documented the results.",
          "I'm amazing at everything.",
          "I always do well."
        ],
        "answer": "I automated ten test cases and documented the results.",
        "why": "รายละเอียดเฉพาะช่วยให้เห็นหลักฐาน"
      },
      {
        "prompt": "คำว่า “achievement” หมายถึงอะไร?",
        "options": [
          "ความสำเร็จ",
          "ความรับผิดชอบ",
          "ความท้าทาย"
        ],
        "answer": "ความสำเร็จ",
        "why": "achievement = ความสำเร็จ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "Could you describe a time when you solved a difficult problem?",
        "options": [
          "Could you describe a time when you solved a difficult problem?",
          "I identified the root cause and documented the fix.",
          "The figures suggest an improvement, but more evidence is needed."
        ],
        "answer": "Could you describe a time when you solved a difficult problem?",
        "why": "ช่วยเล่าครั้งที่คุณแก้ปัญหายาก ๆ ได้ไหม"
      }
    ],
    "task": "ตอบ Tell me about a challenge you faced. 2 นาที ใช้ประสบการณ์จริง",
    "model": "During regression testing, I found a recurring issue. I reproduced it, collected logs and worked with the developer to resolve it.",
    "rubric": [
      "ครบ STAR",
      "ไม่แต่งผลลัพธ์"
    ]
  },
  {
    "id": "B2-05",
    "level": "B2",
    "title": "Presentations & data",
    "thai": "การนำเสนอและอธิบายข้อมูล",
    "body": "เปิดด้วยเป้าหมาย บอกโครงสร้าง นำเสนอข้อมูลและสรุปข้อเสนอ. increase by บอกจำนวนที่เพิ่ม increase to บอกค่าปลายทาง. ใช้ suggests แทน proves หากข้อมูลยังไม่พิสูจน์เหตุ.",
    "vocab": [
      {
        "en": "trend",
        "th": "แนวโน้ม"
      },
      {
        "en": "decline",
        "th": "ลดลง"
      },
      {
        "en": "roughly",
        "th": "ประมาณ"
      }
    ],
    "examples": [
      {
        "en": "The error rate fell from 10% to 5%, a drop of five percentage points.",
        "th": "อัตราผิดพลาดลดจาก 10% เป็น 5% ห้าจุดเปอร์เซ็นต์"
      },
      {
        "en": "The figures suggest an improvement, but more evidence is needed.",
        "th": "ตัวเลขบ่งชี้การปรับปรุง แต่ต้องมีหลักฐานเพิ่ม"
      }
    ],
    "questions": [
      {
        "prompt": "Sales rose ___ 20% to 30%.",
        "options": [
          "from",
          "by",
          "at"
        ],
        "answer": "from",
        "why": "from ระบุค่าเริ่มต้น"
      },
      {
        "prompt": "A drop from 10% to 5% equals ___.",
        "options": [
          "5 percentage points",
          "5% relative decline",
          "10 percentage points"
        ],
        "answer": "5 percentage points",
        "why": "ผลต่างคือ 5 จุดเปอร์เซ็นต์"
      },
      {
        "prompt": "คำว่า “trend” หมายถึงอะไร?",
        "options": [
          "แนวโน้ม",
          "ลดลง",
          "ประมาณ"
        ],
        "answer": "แนวโน้ม",
        "why": "trend = แนวโน้ม"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The figures suggest an improvement, but more evidence is needed.",
        "options": [
          "The figures suggest an improvement, but more evidence is needed.",
          "The error rate fell from 10% to 5%, a drop of five percentage points.",
          "A correlation does not necessarily establish causation."
        ],
        "answer": "The figures suggest an improvement, but more evidence is needed.",
        "why": "ตัวเลขบ่งชี้การปรับปรุง แต่ต้องมีหลักฐานเพิ่ม"
      }
    ],
    "task": "นำเสนอข้อมูลสมมติ 3 นาที: errors 100→60, tests 200→300",
    "model": "Errors fell by 40%, while the number of tests rose by 50%. These figures suggest improvement.",
    "rubric": [
      "ตัวเลขถูก",
      "ไม่สรุปเหตุเกินหลักฐาน"
    ]
  },
  {
    "id": "B2-06",
    "level": "B2",
    "title": "Argument & reading",
    "thai": "การอ่านและสร้างข้อโต้แย้ง",
    "body": "แยก claim, evidence, reasoning และ counterargument. ระวัง correlation ไม่ได้พิสูจน์ causation. ใช้ nevertheless, whereas, consequently ให้ตรงความสัมพันธ์ และพิจารณาแหล่งข้อมูล.",
    "vocab": [
      {
        "en": "evidence",
        "th": "หลักฐาน"
      },
      {
        "en": "claim",
        "th": "ข้อกล่าวอ้าง"
      },
      {
        "en": "assumption",
        "th": "สมมติฐาน"
      }
    ],
    "examples": [
      {
        "en": "Although the survey is promising, its sample is small.",
        "th": "แม้ผลสำรวจดูดี แต่กลุ่มตัวอย่างเล็ก"
      },
      {
        "en": "A correlation does not necessarily establish causation.",
        "th": "ความสัมพันธ์ไม่จำเป็นต้องพิสูจน์เหตุและผล"
      }
    ],
    "questions": [
      {
        "prompt": "Which is a limitation of a survey of five people?",
        "options": [
          "Small sample size",
          "Too much evidence",
          "Guaranteed bias-free results"
        ],
        "answer": "Small sample size",
        "why": "กลุ่มตัวอย่างเล็กจำกัดการสรุปทั่วไป"
      },
      {
        "prompt": "Which connector introduces a concession?",
        "options": [
          "Although",
          "Therefore",
          "For example"
        ],
        "answer": "Although",
        "why": "although ใช้ยอมรับข้อขัดแย้ง"
      },
      {
        "prompt": "คำว่า “evidence” หมายถึงอะไร?",
        "options": [
          "หลักฐาน",
          "ข้อกล่าวอ้าง",
          "สมมติฐาน"
        ],
        "answer": "หลักฐาน",
        "why": "evidence = หลักฐาน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "A correlation does not necessarily establish causation.",
        "options": [
          "A correlation does not necessarily establish causation.",
          "Although the survey is promising, its sample is small.",
          "We may need to revise the timeline in light of the findings."
        ],
        "answer": "A correlation does not necessarily establish causation.",
        "why": "ความสัมพันธ์ไม่จำเป็นต้องพิสูจน์เหตุและผล"
      }
    ],
    "task": "เขียน 150 คำ สนับสนุนหรือคัดค้านการเรียนออนไลน์ พร้อมข้อโต้แย้งอีกด้าน",
    "model": "Online learning offers flexibility. However, it may reduce interaction. Its effectiveness depends on design and learner support.",
    "rubric": [
      "มีหลักฐานหรือระบุข้อจำกัด",
      "มี counterargument"
    ]
  },
  {
    "id": "C1-01",
    "level": "C1",
    "title": "Register & hedging",
    "thai": "ระดับภาษาและการลดความหนักแน่น",
    "body": "เลือก register ตามผู้รับสาร เช่น Could we reconsider the timeline? ในที่ประชุม. Hedging ใช้ may, appears to, is likely to เพื่อสะท้อนความไม่แน่นอน ไม่ใช่ทำให้ทุกข้อความคลุมเครือ.",
    "vocab": [
      {
        "en": "tentative",
        "th": "ยังไม่แน่นอน"
      },
      {
        "en": "plausible",
        "th": "เป็นไปได้"
      },
      {
        "en": "reconsider",
        "th": "พิจารณาใหม่"
      }
    ],
    "examples": [
      {
        "en": "The findings appear to support the proposed approach.",
        "th": "ผลที่พบดูเหมือนสนับสนุนแนวทางที่เสนอ"
      },
      {
        "en": "We may need to revise the timeline in light of the findings.",
        "th": "เราอาจต้องปรับกำหนดเวลาตามผลที่พบ"
      }
    ],
    "questions": [
      {
        "prompt": "Which is appropriately cautious?",
        "options": [
          "The data suggest a possible link.",
          "The data prove everything.",
          "There is absolutely no uncertainty."
        ],
        "answer": "The data suggest a possible link.",
        "why": "possible link สะท้อนข้อจำกัด"
      },
      {
        "prompt": "Which suits a formal email?",
        "options": [
          "I would appreciate your feedback.",
          "Gimme your thoughts.",
          "Hey, fix this."
        ],
        "answer": "I would appreciate your feedback.",
        "why": "ใช้ถ้อยคำสุภาพตาม register"
      },
      {
        "prompt": "คำว่า “tentative” หมายถึงอะไร?",
        "options": [
          "ยังไม่แน่นอน",
          "เป็นไปได้",
          "พิจารณาใหม่"
        ],
        "answer": "ยังไม่แน่นอน",
        "why": "tentative = ยังไม่แน่นอน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "We may need to revise the timeline in light of the findings.",
        "options": [
          "We may need to revise the timeline in light of the findings.",
          "The findings appear to support the proposed approach.",
          "What matters most is the quality of the evidence."
        ],
        "answer": "We may need to revise the timeline in light of the findings.",
        "why": "เราอาจต้องปรับกำหนดเวลาตามผลที่พบ"
      }
    ],
    "task": "ปรับข้อความ This plan is bad. It will fail. เป็นข้อเสนอแนะทางการ",
    "model": "The plan may carry significant risks. I recommend reviewing the assumptions before proceeding.",
    "rubric": [
      "ไม่กล่าวหา",
      "ชี้ความเสี่ยงอย่างชัดเจน"
    ]
  },
  {
    "id": "C1-02",
    "level": "C1",
    "title": "Inversion & emphasis",
    "thai": "การสลับโครงสร้างเพื่อเน้น",
    "body": "เมื่อ negative adverbial นำหน้า เช่น Never, Rarely, Not until มักใช้ inversion: Rarely have I seen... Cleft sentence เช่น What we need is a clear plan ใช้เน้นข้อมูลเฉพาะ.",
    "vocab": [
      {
        "en": "rarely",
        "th": "แทบไม่"
      },
      {
        "en": "emphasis",
        "th": "การเน้น"
      },
      {
        "en": "clarity",
        "th": "ความชัดเจน"
      }
    ],
    "examples": [
      {
        "en": "Not until the tests were complete did we release the software.",
        "th": "จนกว่าทดสอบเสร็จเราจึงปล่อยซอฟต์แวร์"
      },
      {
        "en": "What matters most is the quality of the evidence.",
        "th": "สิ่งสำคัญที่สุดคือคุณภาพหลักฐาน"
      }
    ],
    "questions": [
      {
        "prompt": "Rarely ___ such a clear explanation.",
        "options": [
          "have I heard",
          "I have heard",
          "I hear have"
        ],
        "answer": "have I heard",
        "why": "negative adverbial นำหน้าใช้ inversion"
      },
      {
        "prompt": "Which emphasizes the reason?",
        "options": [
          "It was the delay that caused the issue.",
          "The delay caused the issue yesterday.",
          "The issue was caused."
        ],
        "answer": "It was the delay that caused the issue.",
        "why": "cleft เน้น the delay"
      },
      {
        "prompt": "คำว่า “rarely” หมายถึงอะไร?",
        "options": [
          "แทบไม่",
          "การเน้น",
          "ความชัดเจน"
        ],
        "answer": "แทบไม่",
        "why": "rarely = แทบไม่"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "What matters most is the quality of the evidence.",
        "options": [
          "What matters most is the quality of the evidence.",
          "Not until the tests were complete did we release the software.",
          "The evidence remains inconclusive due to methodological limitations."
        ],
        "answer": "What matters most is the quality of the evidence.",
        "why": "สิ่งสำคัญที่สุดคือคุณภาพหลักฐาน"
      }
    ],
    "task": "เขียนประโยคเน้นความสำคัญ 3 แบบ ได้แก่ inversion, it-cleft, what-cleft",
    "model": "Never have we faced such uncertainty. It was the deadline that mattered. What we need is clarity.",
    "rubric": [
      "inversion ถูก",
      "cleft เน้นข้อมูลตรงจุด"
    ]
  },
  {
    "id": "C1-03",
    "level": "C1",
    "title": "Academic synthesis",
    "thai": "สังเคราะห์เนื้อหาเชิงวิชาการ",
    "body": "สรุปใจความโดยไม่ลอกข้อความ เชื่อมแหล่งข้อมูลที่สอดคล้องหรือขัดแย้ง ระบุแหล่งและข้อจำกัด แยกสิ่งที่แหล่งข้อมูลกล่าวจากข้อสรุปของตนเอง.",
    "vocab": [
      {
        "en": "synthesis",
        "th": "การสังเคราะห์"
      },
      {
        "en": "methodology",
        "th": "ระเบียบวิธี"
      },
      {
        "en": "limitation",
        "th": "ข้อจำกัด"
      }
    ],
    "examples": [
      {
        "en": "Both studies report improved outcomes, although their methods differ.",
        "th": "ทั้งสองงานรายงานผลดีขึ้นแม้วิธีต่างกัน"
      },
      {
        "en": "The evidence remains inconclusive due to methodological limitations.",
        "th": "หลักฐานยังสรุปไม่ได้เนื่องจากข้อจำกัดของวิธีวิจัย"
      }
    ],
    "questions": [
      {
        "prompt": "Which is synthesis?",
        "options": [
          "Comparing two sources and explaining their relationship",
          "Copying one paragraph",
          "Listing titles only"
        ],
        "answer": "Comparing two sources and explaining their relationship",
        "why": "สังเคราะห์ต้องเชื่อมแหล่งข้อมูล"
      },
      {
        "prompt": "What should you do when paraphrasing a source?",
        "options": [
          "Credit the source.",
          "Remove all references.",
          "Change one word only."
        ],
        "answer": "Credit the source.",
        "why": "paraphrase ยังต้องให้เครดิต"
      },
      {
        "prompt": "คำว่า “synthesis” หมายถึงอะไร?",
        "options": [
          "การสังเคราะห์",
          "ระเบียบวิธี",
          "ข้อจำกัด"
        ],
        "answer": "การสังเคราะห์",
        "why": "synthesis = การสังเคราะห์"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The evidence remains inconclusive due to methodological limitations.",
        "options": [
          "The evidence remains inconclusive due to methodological limitations.",
          "Both studies report improved outcomes, although their methods differ.",
          "To recap, we agreed to deliver the first phase on Friday."
        ],
        "answer": "The evidence remains inconclusive due to methodological limitations.",
        "why": "หลักฐานยังสรุปไม่ได้เนื่องจากข้อจำกัดของวิธีวิจัย"
      }
    ],
    "task": "สังเคราะห์ข้อมูลสมมติ: A พบเวลาลด 20% จาก 10 คน; B ไม่พบผลจาก 200 คน. เขียน 150 คำ",
    "model": "Study A reports faster completion, whereas Study B finds no improvement. The different sample sizes limit direct comparison.",
    "rubric": [
      "เปรียบเทียบทั้งสอง",
      "ระบุข้อจำกัดและแหล่ง A/B"
    ]
  },
  {
    "id": "C1-04",
    "level": "C1",
    "title": "Negotiation & meetings",
    "thai": "การเจรจาและการประชุม",
    "body": "เริ่มจากจุดประสงค์ร่วม แยก position ออกจาก interest ใช้ conditional offer เช่น If we extend the deadline, could you reduce the scope? สรุปข้อตกลง ผู้รับผิดชอบและเวลา.",
    "vocab": [
      {
        "en": "trade-off",
        "th": "สิ่งแลกเปลี่ยน"
      },
      {
        "en": "scope",
        "th": "ขอบเขต"
      },
      {
        "en": "compromise",
        "th": "การประนีประนอม"
      }
    ],
    "examples": [
      {
        "en": "Would you be willing to revise the scope if we keep the deadline?",
        "th": "ยินดีปรับขอบเขตไหมหากคงกำหนดเวลาเดิม"
      },
      {
        "en": "To recap, we agreed to deliver the first phase on Friday.",
        "th": "สรุปว่าเราตกลงส่งระยะแรกวันศุกร์"
      }
    ],
    "questions": [
      {
        "prompt": "Which proposes a trade-off?",
        "options": [
          "If we reduce scope, could we meet the deadline?",
          "Do everything now.",
          "No discussion is needed."
        ],
        "answer": "If we reduce scope, could we meet the deadline?",
        "why": "เสนอเงื่อนไขที่แลกกัน"
      },
      {
        "prompt": "Which is an actionable recap?",
        "options": [
          "Sam will send the draft by Friday.",
          "Someone will do it soon.",
          "We talked a lot."
        ],
        "answer": "Sam will send the draft by Friday.",
        "why": "ระบุเจ้าของงานและเวลา"
      },
      {
        "prompt": "คำว่า “trade-off” หมายถึงอะไร?",
        "options": [
          "สิ่งแลกเปลี่ยน",
          "ขอบเขต",
          "การประนีประนอม"
        ],
        "answer": "สิ่งแลกเปลี่ยน",
        "why": "trade-off = สิ่งแลกเปลี่ยน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "To recap, we agreed to deliver the first phase on Friday.",
        "options": [
          "To recap, we agreed to deliver the first phase on Friday.",
          "Would you be willing to revise the scope if we keep the deadline?",
          "The team identified two risks. The first concerns security; the second concerns cost."
        ],
        "answer": "To recap, we agreed to deliver the first phase on Friday.",
        "why": "สรุปว่าเราตกลงส่งระยะแรกวันศุกร์"
      }
    ],
    "task": "จำลองเจรจากำหนดส่งโครงการและเขียนสรุปข้อตกลง",
    "model": "If we prioritize essential tests, we can deliver Friday. Sam will approve the scope by Tuesday.",
    "rubric": [
      "มีทางเลือก",
      "สรุปผู้รับผิดชอบและเวลา"
    ]
  },
  {
    "id": "C1-05",
    "level": "C1",
    "title": "Complex cohesion",
    "thai": "ความเชื่อมโยงของบทความ",
    "body": "Cohesion ไม่ใช่แค่เติม however ทุกประโยค แต่ใช้ reference, lexical chains และการจัดข้อมูลเก่าไปใหม่. Topic sentence นำย่อหน้า จากนั้นขยายด้วยหลักฐานและผลตามมา. ระวัง pronoun ที่อ้างไม่ชัด.",
    "vocab": [
      {
        "en": "coherence",
        "th": "ความเป็นเหตุเป็นผล"
      },
      {
        "en": "reference",
        "th": "การอ้างอิง"
      },
      {
        "en": "transition",
        "th": "การเปลี่ยนผ่าน"
      }
    ],
    "examples": [
      {
        "en": "The new policy reduces costs. This reduction, however, may be temporary.",
        "th": "นโยบายใหม่ลดต้นทุน แต่การลดนี้อาจชั่วคราว"
      },
      {
        "en": "The team identified two risks. The first concerns security; the second concerns cost.",
        "th": "ทีมพบสองความเสี่ยง ข้อแรกด้านความปลอดภัย ข้อสองด้านต้นทุน"
      }
    ],
    "questions": [
      {
        "prompt": "Which avoids ambiguous reference?",
        "options": [
          "The manager told the analyst that the report was late.",
          "She told her it was late.",
          "They said it was bad."
        ],
        "answer": "The manager told the analyst that the report was late.",
        "why": "ระบุผู้เกี่ยวข้องและสิ่งที่อ้างชัด"
      },
      {
        "prompt": "A topic sentence usually ___.",
        "options": [
          "states the paragraph's main point",
          "lists every detail",
          "must be a question"
        ],
        "answer": "states the paragraph's main point",
        "why": "นำเสนอใจความหลัก"
      },
      {
        "prompt": "คำว่า “coherence” หมายถึงอะไร?",
        "options": [
          "ความเป็นเหตุเป็นผล",
          "การอ้างอิง",
          "การเปลี่ยนผ่าน"
        ],
        "answer": "ความเป็นเหตุเป็นผล",
        "why": "coherence = ความเป็นเหตุเป็นผล"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The team identified two risks. The first concerns security; the second concerns cost.",
        "options": [
          "The team identified two risks. The first concerns security; the second concerns cost.",
          "The new policy reduces costs. This reduction, however, may be temporary.",
          "We observed packet loss, but the root cause has not been confirmed."
        ],
        "answer": "The team identified two risks. The first concerns security; the second concerns cost.",
        "why": "ทีมพบสองความเสี่ยง ข้อแรกด้านความปลอดภัย ข้อสองด้านต้นทุน"
      }
    ],
    "task": "เขียนย่อหน้า 180 คำเกี่ยวกับระบบอัตโนมัติ ให้ทุกประโยคเชื่อมโยงกัน",
    "model": "Automation reduces repetitive work. This reduction frees staff to handle complex tasks. However, poorly designed automation creates new maintenance costs.",
    "rubric": [
      "มีใจความหลัก",
      "reference ชัดเจน"
    ]
  },
  {
    "id": "C1-06",
    "level": "C1",
    "title": "Technical communication",
    "thai": "การสื่อสารเชิงเทคนิค",
    "body": "เอกสารเทคนิคควรแยก observed behavior, expected behavior, environment, reproduction steps และ impact. ใช้กริยาชัดเจน เช่น verify, reproduce, isolate. แยกข้อเท็จจริงจากสมมติฐาน.",
    "vocab": [
      {
        "en": "reproduce",
        "th": "ทำให้เกิดซ้ำ"
      },
      {
        "en": "isolate",
        "th": "แยกสาเหตุ"
      },
      {
        "en": "impact",
        "th": "ผลกระทบ"
      }
    ],
    "examples": [
      {
        "en": "The issue occurs when the application reconnects after a timeout.",
        "th": "ปัญหาเกิดเมื่อแอปเชื่อมต่อใหม่หลังหมดเวลา"
      },
      {
        "en": "We observed packet loss, but the root cause has not been confirmed.",
        "th": "พบการสูญหายของแพ็กเก็ต แต่ยังไม่ยืนยันสาเหตุ"
      }
    ],
    "questions": [
      {
        "prompt": "Which is an observation rather than a hypothesis?",
        "options": [
          "Three requests timed out in the test log.",
          "The database must be broken.",
          "The vendor caused it."
        ],
        "answer": "Three requests timed out in the test log.",
        "why": "บันทึกการทดสอบเป็นสิ่งที่สังเกตได้"
      },
      {
        "prompt": "A useful bug report includes ___.",
        "options": [
          "steps, expected and actual results",
          "only the developer's name",
          "an unsupported accusation"
        ],
        "answer": "steps, expected and actual results",
        "why": "ข้อมูลช่วยทำซ้ำและวิเคราะห์"
      },
      {
        "prompt": "คำว่า “reproduce” หมายถึงอะไร?",
        "options": [
          "ทำให้เกิดซ้ำ",
          "แยกสาเหตุ",
          "ผลกระทบ"
        ],
        "answer": "ทำให้เกิดซ้ำ",
        "why": "reproduce = ทำให้เกิดซ้ำ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "We observed packet loss, but the root cause has not been confirmed.",
        "options": [
          "We observed packet loss, but the root cause has not been confirmed.",
          "The issue occurs when the application reconnects after a timeout.",
          "That's one way of looking at it."
        ],
        "answer": "We observed packet loss, but the root cause has not been confirmed.",
        "why": "พบการสูญหายของแพ็กเก็ต แต่ยังไม่ยืนยันสาเหตุ"
      }
    ],
    "task": "เขียน incident report 200 คำ พร้อม scope, impact, evidence, next action",
    "model": "At 09:00, three requests timed out. Expected: response within two seconds. Actual: no response. Next: compare application and network logs.",
    "rubric": [
      "แยก expected/actual",
      "ไม่ยืนยันสาเหตุที่ยังไม่พบ"
    ]
  },
  {
    "id": "C2-01",
    "level": "C2",
    "title": "Nuance & implicature",
    "thai": "ความหมายแฝงและนัย",
    "body": "ผู้พูดอาจสื่อมากกว่าความหมายตรง เช่น That's an interesting choice. อาจชมจริงหรือแสดงความสงสัยขึ้นกับบริบท น้ำเสียง และความสัมพันธ์. อย่าตัดสินเจตนาจากวลีเดียว ให้ตรวจสอบบริบท.",
    "vocab": [
      {
        "en": "implication",
        "th": "นัย"
      },
      {
        "en": "ambiguity",
        "th": "ความกำกวม"
      },
      {
        "en": "understatement",
        "th": "การกล่าวให้น้อยกว่าจริง"
      }
    ],
    "examples": [
      {
        "en": "I wouldn't say it was a complete success.",
        "th": "ฉันคงไม่เรียกว่าประสบความสำเร็จอย่างสมบูรณ์"
      },
      {
        "en": "That's one way of looking at it.",
        "th": "นั่นก็เป็นมุมมองหนึ่ง (อาจไม่เห็นด้วย)"
      }
    ],
    "questions": [
      {
        "prompt": "What might the second example imply in a disagreement?",
        "options": [
          "Polite reservation",
          "Certain enthusiastic agreement",
          "A literal instruction"
        ],
        "answer": "Polite reservation",
        "why": "บริบทอาจบ่งชี้ความเห็นต่างอย่างสุภาพ"
      },
      {
        "prompt": "Can the phrase alone prove sarcasm?",
        "options": [
          "No, context and tone matter.",
          "Yes, always.",
          "Only if it contains a question mark."
        ],
        "answer": "No, context and tone matter.",
        "why": "น้ำเสียงและบริบทสำคัญ"
      },
      {
        "prompt": "คำว่า “implication” หมายถึงอะไร?",
        "options": [
          "นัย",
          "ความกำกวม",
          "การกล่าวให้น้อยกว่าจริง"
        ],
        "answer": "นัย",
        "why": "implication = นัย"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "That's one way of looking at it.",
        "options": [
          "That's one way of looking at it.",
          "I wouldn't say it was a complete success.",
          "I'm still on the fence about the proposal."
        ],
        "answer": "That's one way of looking at it.",
        "why": "นั่นก็เป็นมุมมองหนึ่ง (อาจไม่เห็นด้วย)"
      }
    ],
    "task": "ตีความ That's ambitious. ในสามบริบท: ชมจริง เตือน และประชด พร้อมเหตุผล",
    "model": "Said warmly after a thoughtful proposal, it may be praise; after an impossible deadline, it may signal concern.",
    "rubric": [
      "เสนอหลายการตีความ",
      "อ้างหลักฐานจากบริบท"
    ]
  },
  {
    "id": "C2-02",
    "level": "C2",
    "title": "Idioms & stylistic choices",
    "thai": "สำนวนและการเลือกสไตล์",
    "body": "Idioms ไม่ควรแปลตรงตัว เช่น a double-edged sword คือสิ่งที่มีทั้งข้อดีและข้อเสีย. สำนวนช่วยสื่อภาพแต่ไม่เหมาะทุกบริบท. เลือกคำตรงในเอกสารความปลอดภัยหรือคำสั่งที่ต้องแม่นยำ.",
    "vocab": [
      {
        "en": "double-edged sword",
        "th": "สิ่งที่มีทั้งคุณและโทษ"
      },
      {
        "en": "on the fence",
        "th": "ยังไม่ตัดสินใจ"
      },
      {
        "en": "draw the line",
        "th": "กำหนดขอบเขต"
      }
    ],
    "examples": [
      {
        "en": "Automation can be a double-edged sword.",
        "th": "ระบบอัตโนมัติอาจมีทั้งข้อดีและข้อเสีย"
      },
      {
        "en": "I'm still on the fence about the proposal.",
        "th": "ฉันยังไม่ตัดสินใจเกี่ยวกับข้อเสนอ"
      }
    ],
    "questions": [
      {
        "prompt": "On the fence means ___.",
        "options": [
          "undecided",
          "standing outside",
          "angry"
        ],
        "answer": "undecided",
        "why": "เป็นสำนวนหมายถึงยังไม่ตัดสินใจ"
      },
      {
        "prompt": "Which best suits safety instructions?",
        "options": [
          "Disconnect the power before opening the case.",
          "Take the plunge before opening it.",
          "Play it by ear."
        ],
        "answer": "Disconnect the power before opening the case.",
        "why": "คำสั่งชัดเจนสำคัญกว่าสำนวน"
      },
      {
        "prompt": "คำว่า “double-edged sword” หมายถึงอะไร?",
        "options": [
          "สิ่งที่มีทั้งคุณและโทษ",
          "ยังไม่ตัดสินใจ",
          "กำหนดขอบเขต"
        ],
        "answer": "สิ่งที่มีทั้งคุณและโทษ",
        "why": "double-edged sword = สิ่งที่มีทั้งคุณและโทษ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "I'm still on the fence about the proposal.",
        "options": [
          "I'm still on the fence about the proposal.",
          "Automation can be a double-edged sword.",
          "A persuasive argument must address its strongest counterpoint."
        ],
        "answer": "I'm still on the fence about the proposal.",
        "why": "ฉันยังไม่ตัดสินใจเกี่ยวกับข้อเสนอ"
      }
    ],
    "task": "เขียนข้อความเดียวกันสอง register: สนทนากับเพื่อนและรายงานทางการ",
    "model": "Casual: I'm on the fence. Formal: I have not yet reached a decision.",
    "rubric": [
      "ความหมายคงเดิม",
      "register เหมาะผู้รับ"
    ]
  },
  {
    "id": "C2-03",
    "level": "C2",
    "title": "Rhetoric & persuasion",
    "thai": "วาทศิลป์และการโน้มน้าว",
    "body": "ใช้ ethos (ความน่าเชื่อถือ), logos (เหตุผล), pathos (อารมณ์) อย่างรับผิดชอบ. ตรวจ false dilemma, straw man และ cherry-picking. การโน้มน้าวที่ดีให้ข้อจำกัดและไม่บิดเบือนหลักฐาน.",
    "vocab": [
      {
        "en": "credibility",
        "th": "ความน่าเชื่อถือ"
      },
      {
        "en": "fallacy",
        "th": "เหตุผลวิบัติ"
      },
      {
        "en": "counterpoint",
        "th": "ข้อโต้แย้ง"
      }
    ],
    "examples": [
      {
        "en": "The choice is not between total automation and no automation at all.",
        "th": "ทางเลือกไม่ได้มีเพียงอัตโนมัติทั้งหมดหรือไม่ใช้เลย"
      },
      {
        "en": "A persuasive argument must address its strongest counterpoint.",
        "th": "ข้อโต้แย้งที่โน้มน้าวต้องตอบประเด็นคัดค้านที่หนักแน่นที่สุด"
      }
    ],
    "questions": [
      {
        "prompt": "Either you agree or you hate progress is an example of ___.",
        "options": [
          "false dilemma",
          "careful qualification",
          "neutral summary"
        ],
        "answer": "false dilemma",
        "why": "บังคับให้เลือกเพียงสองทางอย่างไม่สมเหตุผล"
      },
      {
        "prompt": "Which strengthens a responsible argument?",
        "options": [
          "Acknowledging contrary evidence",
          "Hiding inconvenient data",
          "Attacking the person"
        ],
        "answer": "Acknowledging contrary evidence",
        "why": "พิจารณาหลักฐานค้านอย่างเป็นธรรม"
      },
      {
        "prompt": "คำว่า “credibility” หมายถึงอะไร?",
        "options": [
          "ความน่าเชื่อถือ",
          "เหตุผลวิบัติ",
          "ข้อโต้แย้ง"
        ],
        "answer": "ความน่าเชื่อถือ",
        "why": "credibility = ความน่าเชื่อถือ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "A persuasive argument must address its strongest counterpoint.",
        "options": [
          "A persuasive argument must address its strongest counterpoint.",
          "The choice is not between total automation and no automation at all.",
          "The results imply a relationship, but we cannot infer causation."
        ],
        "answer": "A persuasive argument must address its strongest counterpoint.",
        "why": "ข้อโต้แย้งที่โน้มน้าวต้องตอบประเด็นคัดค้านที่หนักแน่นที่สุด"
      }
    ],
    "task": "เขียนคำปราศรัย 250 คำเรื่องการใช้ AI อย่างรับผิดชอบ",
    "model": "AI can reduce repetitive work, yet its outputs require scrutiny. We should adopt it where evidence supports measurable benefits and retain human oversight.",
    "rubric": [
      "มีเหตุผลและข้อจำกัด",
      "ไม่ใช้เหตุผลวิบัติ"
    ]
  },
  {
    "id": "C2-04",
    "level": "C2",
    "title": "Precision & editing",
    "thai": "แก้ไขข้อความเพื่อความแม่นยำ",
    "body": "ตัด redundancy เช่น absolutely essential เมื่อไม่จำเป็น แก้ dangling modifier และความกำกวมของ scope. เลือกคำตามความหมาย เช่น imply ผู้ส่งสารสื่อโดยนัย; infer ผู้รับสารอนุมาน.",
    "vocab": [
      {
        "en": "infer",
        "th": "อนุมาน"
      },
      {
        "en": "imply",
        "th": "สื่อโดยนัย"
      },
      {
        "en": "redundant",
        "th": "ซ้ำซ้อน"
      }
    ],
    "examples": [
      {
        "en": "After reviewing the logs, the engineer identified the fault.",
        "th": "หลังตรวจบันทึก วิศวกรระบุข้อขัดข้อง"
      },
      {
        "en": "The results imply a relationship, but we cannot infer causation.",
        "th": "ผลสื่อว่ามีความสัมพันธ์ แต่ยังอนุมานเหตุไม่ได้"
      }
    ],
    "questions": [
      {
        "prompt": "Fix: After reviewing the logs, the fault was obvious.",
        "options": [
          "After reviewing the logs, the engineer identified the fault.",
          "After reviewing the logs, obvious was the fault.",
          "The logs, reviewing, found the fault."
        ],
        "answer": "After reviewing the logs, the engineer identified the fault.",
        "why": "ผู้ทำ reviewing ต้องเป็นประธานหลัก"
      },
      {
        "prompt": "Which verb describes drawing a conclusion from evidence?",
        "options": [
          "infer",
          "imply",
          "refer"
        ],
        "answer": "infer",
        "why": "ผู้รับสาร infer จากหลักฐาน"
      },
      {
        "prompt": "คำว่า “infer” หมายถึงอะไร?",
        "options": [
          "อนุมาน",
          "สื่อโดยนัย",
          "ซ้ำซ้อน"
        ],
        "answer": "อนุมาน",
        "why": "infer = อนุมาน"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The results imply a relationship, but we cannot infer causation.",
        "options": [
          "The results imply a relationship, but we cannot infer causation.",
          "After reviewing the logs, the engineer identified the fault.",
          "The service is degraded, not completely unavailable."
        ],
        "answer": "The results imply a relationship, but we cannot infer causation.",
        "why": "ผลสื่อว่ามีความสัมพันธ์ แต่ยังอนุมานเหตุไม่ได้"
      }
    ],
    "task": "แก้ข้อความ: The results clearly prove that the tool is very effective in every case. (ข้อมูลจาก 8 คน)",
    "model": "The results suggest that the tool may be effective in the tested cases; the small sample limits generalization.",
    "rubric": [
      "ปรับความหนักแน่นตามหลักฐาน",
      "ตัดคำเกินจำเป็น"
    ]
  },
  {
    "id": "C2-05",
    "level": "C2",
    "title": "Mediation & translation",
    "thai": "ถ่ายทอดความหมายข้ามบริบท",
    "body": "Mediation คือช่วยให้ผู้รับเข้าใจสาร เช่น สรุปศัพท์เทคนิคให้คนทั่วไปโดยรักษาความถูกต้อง. การแปลควรรักษาจุดประสงค์ register และบริบท ไม่จำเป็นต้องเรียงคำเหมือนต้นฉบับ.",
    "vocab": [
      {
        "en": "mediate",
        "th": "ช่วยถ่ายทอด"
      },
      {
        "en": "audience",
        "th": "ผู้รับสาร"
      },
      {
        "en": "fidelity",
        "th": "ความซื่อตรงต่อต้นฉบับ"
      }
    ],
    "examples": [
      {
        "en": "Packet loss means some data failed to reach its destination.",
        "th": "packet loss คือข้อมูลบางส่วนไปไม่ถึงปลายทาง"
      },
      {
        "en": "The service is degraded, not completely unavailable.",
        "th": "บริการทำงานด้อยลง ไม่ใช่ใช้งานไม่ได้ทั้งหมด"
      }
    ],
    "questions": [
      {
        "prompt": "Which explains latency for a nontechnical audience?",
        "options": [
          "The delay before a response arrives",
          "The propagation and processing metrics",
          "A broken server"
        ],
        "answer": "The delay before a response arrives",
        "why": "คำอธิบายง่ายและไม่ผิดความหมาย"
      },
      {
        "prompt": "Which translation preserves uncertainty?",
        "options": [
          "It may be a configuration issue. = อาจเป็นปัญหาการตั้งค่า",
          "It may be a configuration issue. = เป็นปัญหาการตั้งค่าแน่นอน",
          "It may be a configuration issue. = ไม่มีปัญหา"
        ],
        "answer": "It may be a configuration issue. = อาจเป็นปัญหาการตั้งค่า",
        "why": "may แสดงความเป็นไปได้"
      },
      {
        "prompt": "คำว่า “mediate” หมายถึงอะไร?",
        "options": [
          "ช่วยถ่ายทอด",
          "ผู้รับสาร",
          "ความซื่อตรงต่อต้นฉบับ"
        ],
        "answer": "ช่วยถ่ายทอด",
        "why": "mediate = ช่วยถ่ายทอด"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The service is degraded, not completely unavailable.",
        "options": [
          "The service is degraded, not completely unavailable.",
          "Packet loss means some data failed to reach its destination.",
          "The evidence supports a limited pilot rather than immediate full deployment."
        ],
        "answer": "The service is degraded, not completely unavailable.",
        "why": "บริการทำงานด้อยลง ไม่ใช่ใช้งานไม่ได้ทั้งหมด"
      }
    ],
    "task": "อธิบายข้อความ The system experienced intermittent packet loss to two audiences: engineer and customer",
    "model": "Engineer: Intermittent packet loss was observed; cause is unconfirmed. Customer: Some requests were briefly disrupted. We are investigating.",
    "rubric": [
      "รักษาข้อเท็จจริง",
      "ปรับระดับภาษาตามผู้รับ"
    ]
  },
  {
    "id": "C2-06",
    "level": "C2",
    "title": "Integrated capstone",
    "thai": "โครงงานสื่อสารระดับสูง",
    "body": "รวมทักษะอ่าน ฟัง เขียน และพูด: วิเคราะห์แหล่งข้อมูลสองด้าน สรุปใจความ ข้อจำกัด และข้อเสนอแนะ ปรับภาษาให้เหมาะผู้รับ. ตรวจความสอดคล้องของข้อสรุปและหลักฐานก่อนเผยแพร่.",
    "vocab": [
      {
        "en": "feasibility",
        "th": "ความเป็นไปได้ในการดำเนินการ"
      },
      {
        "en": "stakeholder",
        "th": "ผู้มีส่วนได้เสีย"
      },
      {
        "en": "mitigation",
        "th": "การลดความเสี่ยง"
      }
    ],
    "examples": [
      {
        "en": "The proposal is feasible, provided that its risks are addressed.",
        "th": "ข้อเสนอทำได้หากจัดการความเสี่ยง"
      },
      {
        "en": "The evidence supports a limited pilot rather than immediate full deployment.",
        "th": "หลักฐานสนับสนุนการทดลองจำกัดขอบเขตแทนการใช้เต็มรูปแบบทันที"
      }
    ],
    "questions": [
      {
        "prompt": "Pilot A saved 20% time, but Pilot B had errors. What is the most balanced conclusion?",
        "options": [
          "A controlled pilot with quality monitoring",
          "Deploy everywhere immediately",
          "Reject all automation forever"
        ],
        "answer": "A controlled pilot with quality monitoring",
        "why": "ต้องพิจารณาทั้งประโยชน์และความเสี่ยง"
      },
      {
        "prompt": "Which recommendation is appropriately scoped?",
        "options": [
          "Test the tool in a limited environment and review the outcomes.",
          "Guarantee success in all settings.",
          "Ignore further evidence."
        ],
        "answer": "Test the tool in a limited environment and review the outcomes.",
        "why": "ขอบเขตทดลองช่วยจัดการความเสี่ยง"
      },
      {
        "prompt": "คำว่า “feasibility” หมายถึงอะไร?",
        "options": [
          "ความเป็นไปได้ในการดำเนินการ",
          "ผู้มีส่วนได้เสีย",
          "การลดความเสี่ยง"
        ],
        "answer": "ความเป็นไปได้ในการดำเนินการ",
        "why": "feasibility = ความเป็นไปได้ในการดำเนินการ"
      },
      {
        "prompt": "ฟังเสียงแล้วเลือกประโยคที่ได้ยิน (หากเสียงไม่ทำงาน กดดู transcript)",
        "audio": "The evidence supports a limited pilot rather than immediate full deployment.",
        "options": [
          "The evidence supports a limited pilot rather than immediate full deployment.",
          "The proposal is feasible, provided that its risks are addressed.",
          "How do you spell your name?"
        ],
        "answer": "The evidence supports a limited pilot rather than immediate full deployment.",
        "why": "หลักฐานสนับสนุนการทดลองจำกัดขอบเขตแทนการใช้เต็มรูปแบบทันที"
      }
    ],
    "task": "โครงงาน: A ประหยัดเวลา 20% ใน 10 เคส; B พบข้อผิดพลาด 3 ใน 10 เคส. เขียน executive summary 250 คำและนำเสนอ 5 นาที พร้อมตอบข้อโต้แย้ง",
    "model": "The initial evidence is mixed. A limited pilot with explicit quality criteria and independent review is recommended before wider deployment.",
    "rubric": [
      "สังเคราะห์หลักฐานและข้อจำกัด",
      "ปรับ register",
      "ตอบข้อโต้แย้งได้"
    ]
  }
];
