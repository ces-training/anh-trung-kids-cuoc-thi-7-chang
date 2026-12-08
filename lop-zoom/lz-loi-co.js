/* SINH TỰ ĐỘNG bởi tao-tai-nguyen/tao_huong_dan.py từ loi_co.py, đừng sửa tay. Lời cô nói với bé (Anh, Trung, pinyin). */
const LOI_CO = {
 "ls": {
  "cho": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Hello, everyone! Can you hear me? Wave to me!",
      "zh": "大家好！你们听得见我吗？向我挥挥手！",
      "py": "Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời."
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Let's wait for the other kids.",
      "zh": "我们再等一等其他小朋友吧。",
      "py": "Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba."
     },
     {
      "en": "Let's wave to each other!",
      "zh": "我们互相挥挥手！",
      "py": "Wǒmen hùxiāng huīhui shǒu!"
     }
    ]
   }
  ],
  "hat": [
   {
    "lb": "Trước bài",
    "nt": "",
    "say": [
     {
      "en": "Stand up! Let's sing and move!",
      "zh": "站起来！我们一起唱歌，做动作！",
      "py": "Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!"
     }
    ]
   },
   {
    "lb": "Sau bài",
    "nt": "",
    "say": [
     {
      "en": "Great! Let's say hello to each other!",
      "zh": "真棒！我们互相问好吧！",
      "py": "Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!"
     },
     {
      "en": "Hello!",
      "zh": "你好！",
      "py": "Nǐ hǎo!"
     }
    ]
   }
  ],
  "intro": [
   {
    "lb": "Mở vòng quay",
    "nt": "(đến lượt bạn được chọn)",
    "say": [
     {
      "en": "Now [name] is our little teacher!",
      "zh": "现在[name]来当小老师！",
      "py": "Xiànzài [name] lái dāng xiǎo lǎoshī!"
     }
    ]
   },
   {
    "lb": "Cả lớp chào",
    "nt": "",
    "say": [
     {
      "en": "Everyone, say hello!",
      "zh": "大家一起打招呼！",
      "py": "Dàjiā yìqǐ dǎ zhāohu!"
     },
     {
      "en": "Everyone, say: Hello, teacher!",
      "zh": "大家一起说：老师，你好！",
      "py": "Dàjiā yìqǐ shuō: Lǎoshī, nǐ hǎo!"
     }
    ]
   },
   {
    "lb": "Với bạn được chọn",
    "nt": "(bạn nghe mẫu trên máy mình)",
    "say": [
     {
      "en": "Listen, then say it to everyone.",
      "zh": "听一听，再跟大家说。",
      "py": "Tīng yi tīng, zài gēn dàjiā shuō."
     }
    ]
   },
   {
    "lb": "Lượt tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Now let's say goodbye.",
      "zh": "现在我们说再见。",
      "py": "Xiànzài wǒmen shuō zàijiàn."
     },
     {
      "en": "Everyone, say: Goodbye, teacher!",
      "zh": "大家一起说：老师，再见！",
      "py": "Dàjiā yìqǐ shuō: Lǎoshī, zàijiàn!"
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "noi": [
   {
    "lb": "Mở đầu",
    "nt": "(nghe tiếng “tách” là đến lượt con)",
    "say": [
     {
      "en": "I say first, then you say it after me.",
      "zh": "我先说，你们跟着说。",
      "py": "Wǒ xiān shuō, nǐmen gēnzhe shuō."
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Say it together!",
      "zh": "大家一起说！",
      "py": "Dàjiā yìqǐ shuō!"
     }
    ]
   },
   {
    "lb": "Con nói nhỏ",
    "nt": "",
    "say": [
     {
      "en": "Louder, please!",
      "zh": "大声一点。",
      "py": "Dàshēng yìdiǎn."
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "(bấm 🔁 Đọc lại)",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Chuyển mục",
    "nt": "",
    "say": [
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Next one!",
      "zh": "下一个！",
      "py": "Xià yí ge!"
     }
    ]
   }
  ],
  "on": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully, then tap the right picture.",
      "zh": "仔细听，然后点一下对的图片。",
      "py": "Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Chờ các con",
    "nt": "",
    "say": [
     {
      "en": "Have you chosen? We'll wait a moment.",
      "zh": "选好了吗？我们再等一等。",
      "py": "Xuǎn hǎo le ma? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's check the answer. Yes!",
      "zh": "我们来看答案。对啦！",
      "py": "Wǒmen lái kàn dá'àn. Duì la!"
     }
    ]
   },
   {
    "lb": "Câu có chữ",
    "nt": "",
    "say": [
     {
      "en": "Look and listen, then choose.",
      "zh": "看一看，听一听，再选。",
      "py": "Kàn yi kàn, tīng yi tīng, zài xuǎn."
     }
    ]
   },
   {
    "lb": "Nhiều bé chưa đúng",
    "nt": "(bấm ↺ Hỏi lại câu này)",
    "say": [
     {
      "en": "That's OK. Let's listen again.",
      "zh": "没关系，我们再听一遍。",
      "py": "Méi guānxi, wǒmen zài tīng yí biàn."
     }
    ]
   },
   {
    "lb": "Bé dùng 1 máy",
    "nt": "",
    "say": [
     {
      "en": "Show me with your fingers: is it one, two or three?",
      "zh": "用手指比一比：是一、二，还是三？",
      "py": "Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?"
     }
    ]
   }
  ],
  "tone": [
   {
    "lb": "Hiện chữ",
    "nt": "",
    "say": [
     {
      "en": "Which way does the plane fly? Listen and look, then choose.",
      "zh": "飞机怎么飞？听一听，看一看，再选一选。",
      "py": "Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn."
     }
    ]
   },
   {
    "lb": "Gợi bốn đường bay",
    "nt": "(tay vẽ theo từng đường)",
    "say": [
     {
      "en": "Fly flat… fly up… dip, then rise… dive down!",
      "zh": "平着飞，往上飞，先下后上，往下冲！",
      "py": "Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!"
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's fly with our little hands!",
      "zh": "我们用小手飞一飞！",
      "py": "Wǒmen yòng xiǎoshǒu fēi yi fēi!"
     },
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     }
    ]
   },
   {
    "lb": "Bay bằng tay",
    "nt": "",
    "say": [
     {
      "en": "Point one finger, count 3, 2, 1, then fly!",
      "zh": "伸出一根手指，三、二、一，开始飞！",
      "py": "Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!"
     }
    ]
   },
   {
    "lb": "Chưa giống",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Let's fly again together.",
      "zh": "没关系，我们一起再飞一次。",
      "py": "Méi guānxi, wǒmen yìqǐ zài fēi yí cì."
     }
    ]
   }
  ],
  "dtc": [
   {
    "lb": "Bước ①",
    "nt": "(nói theo, tiếng Anh trước rồi tiếng Trung)",
    "say": [
     {
      "en": "Listen to the teacher, then read after her.",
      "zh": "听老师读，然后跟着读。",
      "py": "Tīng lǎoshī dú, ránhòu gēnzhe dú."
     }
    ]
   },
   {
    "lb": "Bước ②",
    "nt": "",
    "say": [
     {
      "en": "Listen again, then tap the right picture.",
      "zh": "再听一遍，然后点一下对的图片。",
      "py": "Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Yes! Let's say it together.",
      "zh": "对啦！我们一起说。",
      "py": "Duì la! Wǒmen yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Who wants to read to the class?",
      "zh": "谁想读给大家听？",
      "py": "Shéi xiǎng dú gěi dàjiā tīng?"
     }
    ]
   }
  ],
  "boss": [
   {
    "lb": "Bắt đầu",
    "nt": "",
    "say": [
     {
      "en": "Look! A giant mole! Let's beat it together!",
      "zh": "看！好大的地鼠！我们一起打它！",
      "py": "Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ tắt tiếng Zoom của con giúp cô nhé."
   },
   {
    "lb": "Với các con",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully and choose fast!",
      "zh": "仔细听，快点选！",
      "py": "Zǐxì tīng, kuàidiǎn xuǎn!"
     }
    ]
   },
   {
    "lb": "Chuột nổi giận (sắp thua)",
    "nt": "",
    "say": [
     {
      "en": "Oh no! The mole is angry! Keep going!",
      "zh": "糟糕！地鼠生气了！加油！",
      "py": "Zāogāo! Dìshǔ shēngqì le! Jiāyóu!"
     }
    ]
   },
   {
    "lb": "Búa Vàng (cả lớp bứt phá)",
    "nt": "",
    "say": [
     {
      "en": "Golden hammer! We can win!",
      "zh": "金锤子来啦！我们能赢！",
      "py": "Jīn chuízi lái la! Wǒmen néng yíng!"
     }
    ]
   },
   {
    "lb": "Hết giờ",
    "nt": "",
    "say": [
     {
      "en": "Time's up! We won! Clap your hands!",
      "zh": "时间到了！我们赢啦！拍拍手！",
      "py": "Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!"
     }
    ]
   }
  ],
  "xep": [
   {
    "lb": "Nghe truyện",
    "nt": "",
    "say": [
     {
      "en": "Sit nicely. Let's listen to a story.",
      "zh": "坐好。我们来听故事。",
      "py": "Zuò hǎo. Wǒmen lái tīng gùshi."
     }
    ]
   },
   {
    "lb": "Xếp tranh",
    "nt": "",
    "say": [
     {
      "en": "Put the pictures in order.",
      "zh": "把图片按顺序排好。",
      "py": "Bǎ túpiàn àn shùnxù pái hǎo."
     }
    ]
   },
   {
    "lb": "Chờ",
    "nt": "",
    "say": [
     {
      "en": "Who's finished? We'll wait a moment.",
      "zh": "谁排好了？我们再等一等。",
      "py": "Shéi pái hǎo le? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's see if the order is right. Say it with me.",
      "zh": "我们来看看顺序对不对。跟我说。",
      "py": "Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō."
     }
    ]
   },
   {
    "lb": "Sang lượt 2",
    "nt": "",
    "say": [
     {
      "en": "This time, we listen in Chinese.",
      "zh": "这一次，我们听中文。",
      "py": "Zhè yí cì, wǒmen tīng Zhōngwén."
     }
    ]
   }
  ],
  "cn": [
   {
    "lb": "Gọi bạn",
    "nt": "",
    "say": [
     {
      "en": "[name], your turn! Look at the picture and listen.",
      "zh": "[name]，轮到你了！看图片，听一听。",
      "py": "[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng."
     }
    ]
   },
   {
    "lb": "Nêu luật",
    "nt": "",
    "say": [
     {
      "en": "I say English, you say Chinese.",
      "zh": "我说英文，你说中文。",
      "py": "Wǒ shuō Yīngwén, nǐ shuō Zhōngwén."
     }
    ]
   },
   {
    "lb": "Đổi chiều",
    "nt": "",
    "say": [
     {
      "en": "I say Chinese, you say English.",
      "zh": "我说中文，你说英文。",
      "py": "Wǒ shuō Zhōngwén, nǐ shuō Yīngwén."
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cả lớp",
    "nt": "(bấm 👂 Hiện câu)",
    "say": [
     {
      "en": "Let's listen to the answer together.",
      "zh": "我们一起听答案。",
      "py": "Wǒmen yìqǐ tīng dá'àn."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "badge": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Look at the screen! We got badges!",
      "zh": "看屏幕！我们得到徽章啦！",
      "py": "Kàn píngmù! Wǒmen dédào huīzhāng la!"
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     }
    ]
   },
   {
    "lb": "Chào tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Let's learn Day 7 on the website!",
      "zh": "我们在网站上学习第七天的内容吧！",
      "py": "Wǒmen zài wǎngzhàn shang xuéxí dì qī tiān de nèiróng ba!"
     },
     {
      "en": "Goodbye!",
      "zh": "再见！",
      "py": "Zàijiàn!"
     }
    ]
   }
  ],
  "chung": [
   {
    "lb": "Mời nghe",
    "nt": "",
    "say": [
     {
      "en": "Listen!",
      "zh": "听一听！",
      "py": "Tīng yi tīng!"
     },
     {
      "en": "Listen carefully!",
      "zh": "仔细听！",
      "py": "Zǐxì tīng!"
     }
    ]
   },
   {
    "lb": "Mời nói",
    "nt": "",
    "say": [
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     },
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Bé chưa nói được",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cần chờ",
    "nt": "",
    "say": [
     {
      "en": "Wait a moment.",
      "zh": "等一等。",
      "py": "Děng yi děng."
     }
    ]
   }
  ],
  "khen": [
   {
    "lb": "Khi con trả lời đúng",
    "nt": "",
    "say": [
     {
      "en": "Great!",
      "zh": "真棒！",
      "py": "Zhēn bàng!"
     },
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Excellent!",
      "zh": "太棒了！",
      "py": "Tài bàng le!"
     },
     {
      "en": "Awesome!",
      "zh": "真厉害！",
      "py": "Zhēn lìhai!"
     },
     {
      "en": "Nice!",
      "zh": "不错！",
      "py": "Búcuò!"
     },
     {
      "en": "That's right!",
      "zh": "对了！",
      "py": "Duì le!"
     },
     {
      "en": "Exactly!",
      "zh": "没错！",
      "py": "Méi cuò!"
     },
     {
      "en": "Perfect!",
      "zh": "全对！",
      "py": "Quán duì!"
     },
     {
      "en": "So smart!",
      "zh": "真聪明！",
      "py": "Zhēn cōngming!"
     }
    ]
   },
   {
    "lb": "Khi con nói, nghe, ngồi tốt",
    "nt": "",
    "say": [
     {
      "en": "You said it so well!",
      "zh": "说得真好！",
      "py": "Shuō de zhēn hǎo!"
     },
     {
      "en": "Loud and clear!",
      "zh": "声音又大又清楚！",
      "py": "Shēngyīn yòu dà yòu qīngchu!"
     },
     {
      "en": "You listened so carefully!",
      "zh": "听得真认真！",
      "py": "Tīng de zhēn rènzhēn!"
     },
     {
      "en": "You're sitting so nicely!",
      "zh": "坐得真好！",
      "py": "Zuò de zhēn hǎo!"
     }
    ]
   },
   {
    "lb": "Khi con chưa đúng, cần cố gắng",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Try again!",
      "zh": "没关系，再试一次！",
      "py": "Méi guānxi, zài shì yí cì!"
     },
     {
      "en": "So close! Try again!",
      "zh": "差一点点，再来一次！",
      "py": "Chà yìdiǎndiǎn, zài lái yí cì!"
     },
     {
      "en": "Keep going!",
      "zh": "加油！",
      "py": "Jiāyóu!"
     },
     {
      "en": "You can do it!",
      "zh": "你可以的！",
      "py": "Nǐ kěyǐ de!"
     },
     {
      "en": "You're working so hard!",
      "zh": "你真努力！",
      "py": "Nǐ zhēn nǔlì!"
     },
     {
      "en": "You're getting better!",
      "zh": "你进步了！",
      "py": "Nǐ jìnbù le!"
     }
    ]
   },
   {
    "lb": "Khen cả lớp",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     },
     {
      "en": "You worked so well together!",
      "zh": "大家一起做得真好！",
      "py": "Dàjiā yìqǐ zuò de zhēn hǎo!"
     },
     {
      "en": "Clap your hands!",
      "zh": "拍拍手！",
      "py": "Pāipai shǒu!"
     },
     {
      "en": "Give me five!",
      "zh": "来，击掌！",
      "py": "Lái, jīzhǎng!"
     },
     {
      "en": "Thumbs up!",
      "zh": "给你点个赞！",
      "py": "Gěi nǐ diǎn ge zàn!"
     },
     {
      "en": "Thank you, everyone!",
      "zh": "谢谢大家！",
      "py": "Xièxie dàjiā!"
     }
    ]
   },
   {
    "lb": "Khen một bạn",
    "nt": "([name] là tên bé)",
    "say": [
     {
      "en": "[name], you're great!",
      "zh": "[name]，你真棒！",
      "py": "[name], nǐ zhēn bàng!"
     },
     {
      "en": "[name], you did it!",
      "zh": "[name]，你做到了！",
      "py": "[name], nǐ zuòdào le!"
     }
    ]
   }
  ]
 },
 "sd": {
  "cho": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Hello, everyone! Can you hear me? Wave to me!",
      "zh": "大家好！你们听得见我吗？向我挥挥手！",
      "py": "Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời."
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Let's wait for the other kids.",
      "zh": "我们再等一等其他小朋友吧。",
      "py": "Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba."
     },
     {
      "en": "Let's wave to each other!",
      "zh": "我们互相挥挥手！",
      "py": "Wǒmen hùxiāng huīhui shǒu!"
     }
    ]
   }
  ],
  "hat": [
   {
    "lb": "Trước bài",
    "nt": "",
    "say": [
     {
      "en": "Stand up! Let's sing and move!",
      "zh": "站起来！我们一起唱歌，做动作！",
      "py": "Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!"
     }
    ]
   },
   {
    "lb": "Sau bài",
    "nt": "",
    "say": [
     {
      "en": "Great! Let's say hello to each other!",
      "zh": "真棒！我们互相问好吧！",
      "py": "Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!"
     },
     {
      "en": "Hello!",
      "zh": "你好！",
      "py": "Nǐ hǎo!"
     }
    ]
   }
  ],
  "intro": [
   {
    "lb": "Mở vòng quay",
    "nt": "(đến lượt bạn được chọn)",
    "say": [
     {
      "en": "Now [name] is Mrs Lan!",
      "zh": "现在[name]来当Lan老师！",
      "py": "Xiànzài [name] lái dāng Lan lǎoshī!"
     }
    ]
   },
   {
    "lb": "Cả lớp chào",
    "nt": "",
    "say": [
     {
      "en": "Everyone, say hello!",
      "zh": "大家一起打招呼！",
      "py": "Dàjiā yìqǐ dǎ zhāohu!"
     },
     {
      "en": "Everyone, say: Good morning, Mrs Lan!",
      "zh": "大家一起说：Lan老师，早上好！",
      "py": "Dàjiā yìqǐ shuō: Lan lǎoshī, zǎoshang hǎo!"
     }
    ]
   },
   {
    "lb": "Với bạn được chọn",
    "nt": "(bạn nghe mẫu trên máy mình)",
    "say": [
     {
      "en": "Listen, then say it to everyone.",
      "zh": "听一听，再跟大家说。",
      "py": "Tīng yi tīng, zài gēn dàjiā shuō."
     }
    ]
   },
   {
    "lb": "Lượt tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Now let's say goodbye.",
      "zh": "现在我们说再见。",
      "py": "Xiànzài wǒmen shuō zàijiàn."
     },
     {
      "en": "Everyone, say: Goodbye, Mrs Lan!",
      "zh": "大家一起说：Lan老师再见！",
      "py": "Dàjiā yìqǐ shuō: Lan lǎoshī zàijiàn!"
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "noi": [
   {
    "lb": "Mở đầu",
    "nt": "(nghe tiếng “tách” là đến lượt con)",
    "say": [
     {
      "en": "I say first, then you say it after me.",
      "zh": "我先说，你们跟着说。",
      "py": "Wǒ xiān shuō, nǐmen gēnzhe shuō."
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Say it together!",
      "zh": "大家一起说！",
      "py": "Dàjiā yìqǐ shuō!"
     }
    ]
   },
   {
    "lb": "Con nói nhỏ",
    "nt": "",
    "say": [
     {
      "en": "Louder, please!",
      "zh": "大声一点。",
      "py": "Dàshēng yìdiǎn."
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "(bấm 🔁 Đọc lại)",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Chuyển mục",
    "nt": "",
    "say": [
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Next one!",
      "zh": "下一个！",
      "py": "Xià yí ge!"
     }
    ]
   }
  ],
  "on": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully, then tap the right picture.",
      "zh": "仔细听，然后点一下对的图片。",
      "py": "Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Chờ các con",
    "nt": "",
    "say": [
     {
      "en": "Have you chosen? We'll wait a moment.",
      "zh": "选好了吗？我们再等一等。",
      "py": "Xuǎn hǎo le ma? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's check the answer. Yes!",
      "zh": "我们来看答案。对啦！",
      "py": "Wǒmen lái kàn dá'àn. Duì la!"
     }
    ]
   },
   {
    "lb": "Câu có chữ",
    "nt": "",
    "say": [
     {
      "en": "Look and listen, then choose.",
      "zh": "看一看，听一听，再选。",
      "py": "Kàn yi kàn, tīng yi tīng, zài xuǎn."
     }
    ]
   },
   {
    "lb": "Nhiều bé chưa đúng",
    "nt": "(bấm ↺ Hỏi lại câu này)",
    "say": [
     {
      "en": "That's OK. Let's listen again.",
      "zh": "没关系，我们再听一遍。",
      "py": "Méi guānxi, wǒmen zài tīng yí biàn."
     }
    ]
   },
   {
    "lb": "Bé dùng 1 máy",
    "nt": "",
    "say": [
     {
      "en": "Show me with your fingers: is it one, two or three?",
      "zh": "用手指比一比：是一、二，还是三？",
      "py": "Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?"
     }
    ]
   }
  ],
  "tone": [
   {
    "lb": "Hiện chữ",
    "nt": "",
    "say": [
     {
      "en": "Which way does the plane fly? Listen and look, then choose.",
      "zh": "飞机怎么飞？听一听，看一看，再选一选。",
      "py": "Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn."
     }
    ]
   },
   {
    "lb": "Gợi bốn đường bay",
    "nt": "(tay vẽ theo từng đường)",
    "say": [
     {
      "en": "Fly flat… fly up… dip, then rise… dive down!",
      "zh": "平着飞，往上飞，先下后上，往下冲！",
      "py": "Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!"
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's fly with our little hands!",
      "zh": "我们用小手飞一飞！",
      "py": "Wǒmen yòng xiǎoshǒu fēi yi fēi!"
     },
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     }
    ]
   },
   {
    "lb": "Bay bằng tay",
    "nt": "",
    "say": [
     {
      "en": "Point one finger, count 3, 2, 1, then fly!",
      "zh": "伸出一根手指，三、二、一，开始飞！",
      "py": "Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!"
     }
    ]
   },
   {
    "lb": "Chưa giống",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Let's fly again together.",
      "zh": "没关系，我们一起再飞一次。",
      "py": "Méi guānxi, wǒmen yìqǐ zài fēi yí cì."
     }
    ]
   }
  ],
  "dtc": [
   {
    "lb": "Bước ①",
    "nt": "(nói theo, tiếng Anh trước rồi tiếng Trung)",
    "say": [
     {
      "en": "Listen to the teacher, then read after her.",
      "zh": "听老师读，然后跟着读。",
      "py": "Tīng lǎoshī dú, ránhòu gēnzhe dú."
     }
    ]
   },
   {
    "lb": "Bước ②",
    "nt": "",
    "say": [
     {
      "en": "Listen again, then tap the right picture.",
      "zh": "再听一遍，然后点一下对的图片。",
      "py": "Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Yes! Let's say it together.",
      "zh": "对啦！我们一起说。",
      "py": "Duì la! Wǒmen yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Who wants to read to the class?",
      "zh": "谁想读给大家听？",
      "py": "Shéi xiǎng dú gěi dàjiā tīng?"
     }
    ]
   }
  ],
  "boss": [
   {
    "lb": "Bắt đầu",
    "nt": "",
    "say": [
     {
      "en": "Look! A giant mole! Let's beat it together!",
      "zh": "看！好大的地鼠！我们一起打它！",
      "py": "Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ tắt tiếng Zoom của con giúp cô nhé."
   },
   {
    "lb": "Với các con",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully and choose fast!",
      "zh": "仔细听，快点选！",
      "py": "Zǐxì tīng, kuàidiǎn xuǎn!"
     }
    ]
   },
   {
    "lb": "Chuột nổi giận (sắp thua)",
    "nt": "",
    "say": [
     {
      "en": "Oh no! The mole is angry! Keep going!",
      "zh": "糟糕！地鼠生气了！加油！",
      "py": "Zāogāo! Dìshǔ shēngqì le! Jiāyóu!"
     }
    ]
   },
   {
    "lb": "Búa Vàng (cả lớp bứt phá)",
    "nt": "",
    "say": [
     {
      "en": "Golden hammer! We can win!",
      "zh": "金锤子来啦！我们能赢！",
      "py": "Jīn chuízi lái la! Wǒmen néng yíng!"
     }
    ]
   },
   {
    "lb": "Hết giờ",
    "nt": "",
    "say": [
     {
      "en": "Time's up! We won! Clap your hands!",
      "zh": "时间到了！我们赢啦！拍拍手！",
      "py": "Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!"
     }
    ]
   }
  ],
  "xep": [
   {
    "lb": "Nghe truyện",
    "nt": "",
    "say": [
     {
      "en": "Sit nicely. Let's listen to a story.",
      "zh": "坐好。我们来听故事。",
      "py": "Zuò hǎo. Wǒmen lái tīng gùshi."
     }
    ]
   },
   {
    "lb": "Xếp tranh",
    "nt": "",
    "say": [
     {
      "en": "Put the pictures in order.",
      "zh": "把图片按顺序排好。",
      "py": "Bǎ túpiàn àn shùnxù pái hǎo."
     }
    ]
   },
   {
    "lb": "Chờ",
    "nt": "",
    "say": [
     {
      "en": "Who's finished? We'll wait a moment.",
      "zh": "谁排好了？我们再等一等。",
      "py": "Shéi pái hǎo le? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's see if the order is right. Say it with me.",
      "zh": "我们来看看顺序对不对。跟我说。",
      "py": "Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō."
     }
    ]
   },
   {
    "lb": "Sang lượt 2",
    "nt": "",
    "say": [
     {
      "en": "This time, we listen in Chinese.",
      "zh": "这一次，我们听中文。",
      "py": "Zhè yí cì, wǒmen tīng Zhōngwén."
     }
    ]
   }
  ],
  "cn": [
   {
    "lb": "Gọi bạn",
    "nt": "",
    "say": [
     {
      "en": "[name], your turn! Look at the picture and listen.",
      "zh": "[name]，轮到你了！看图片，听一听。",
      "py": "[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng."
     }
    ]
   },
   {
    "lb": "Nêu luật",
    "nt": "",
    "say": [
     {
      "en": "I say English, you say Chinese.",
      "zh": "我说英文，你说中文。",
      "py": "Wǒ shuō Yīngwén, nǐ shuō Zhōngwén."
     }
    ]
   },
   {
    "lb": "Đổi chiều",
    "nt": "",
    "say": [
     {
      "en": "I say Chinese, you say English.",
      "zh": "我说中文，你说英文。",
      "py": "Wǒ shuō Zhōngwén, nǐ shuō Yīngwén."
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cả lớp",
    "nt": "(bấm 👂 Hiện câu)",
    "say": [
     {
      "en": "Let's listen to the answer together.",
      "zh": "我们一起听答案。",
      "py": "Wǒmen yìqǐ tīng dá'àn."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "badge": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Look at the screen! We got badges!",
      "zh": "看屏幕！我们得到徽章啦！",
      "py": "Kàn píngmù! Wǒmen dédào huīzhāng la!"
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     }
    ]
   },
   {
    "lb": "Chào tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Let's learn Day 7 on the website!",
      "zh": "我们在网站上学习第七天的内容吧！",
      "py": "Wǒmen zài wǎngzhàn shang xuéxí dì qī tiān de nèiróng ba!"
     },
     {
      "en": "Goodbye!",
      "zh": "再见！",
      "py": "Zàijiàn!"
     }
    ]
   }
  ],
  "chung": [
   {
    "lb": "Mời nghe",
    "nt": "",
    "say": [
     {
      "en": "Listen!",
      "zh": "听一听！",
      "py": "Tīng yi tīng!"
     },
     {
      "en": "Listen carefully!",
      "zh": "仔细听！",
      "py": "Zǐxì tīng!"
     }
    ]
   },
   {
    "lb": "Mời nói",
    "nt": "",
    "say": [
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     },
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Bé chưa nói được",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cần chờ",
    "nt": "",
    "say": [
     {
      "en": "Wait a moment.",
      "zh": "等一等。",
      "py": "Děng yi děng."
     }
    ]
   }
  ],
  "khen": [
   {
    "lb": "Khi con trả lời đúng",
    "nt": "",
    "say": [
     {
      "en": "Great!",
      "zh": "真棒！",
      "py": "Zhēn bàng!"
     },
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Excellent!",
      "zh": "太棒了！",
      "py": "Tài bàng le!"
     },
     {
      "en": "Awesome!",
      "zh": "真厉害！",
      "py": "Zhēn lìhai!"
     },
     {
      "en": "Nice!",
      "zh": "不错！",
      "py": "Búcuò!"
     },
     {
      "en": "That's right!",
      "zh": "对了！",
      "py": "Duì le!"
     },
     {
      "en": "Exactly!",
      "zh": "没错！",
      "py": "Méi cuò!"
     },
     {
      "en": "Perfect!",
      "zh": "全对！",
      "py": "Quán duì!"
     },
     {
      "en": "So smart!",
      "zh": "真聪明！",
      "py": "Zhēn cōngming!"
     }
    ]
   },
   {
    "lb": "Khi con nói, nghe, ngồi tốt",
    "nt": "",
    "say": [
     {
      "en": "You said it so well!",
      "zh": "说得真好！",
      "py": "Shuō de zhēn hǎo!"
     },
     {
      "en": "Loud and clear!",
      "zh": "声音又大又清楚！",
      "py": "Shēngyīn yòu dà yòu qīngchu!"
     },
     {
      "en": "You listened so carefully!",
      "zh": "听得真认真！",
      "py": "Tīng de zhēn rènzhēn!"
     },
     {
      "en": "You're sitting so nicely!",
      "zh": "坐得真好！",
      "py": "Zuò de zhēn hǎo!"
     }
    ]
   },
   {
    "lb": "Khi con chưa đúng, cần cố gắng",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Try again!",
      "zh": "没关系，再试一次！",
      "py": "Méi guānxi, zài shì yí cì!"
     },
     {
      "en": "So close! Try again!",
      "zh": "差一点点，再来一次！",
      "py": "Chà yìdiǎndiǎn, zài lái yí cì!"
     },
     {
      "en": "Keep going!",
      "zh": "加油！",
      "py": "Jiāyóu!"
     },
     {
      "en": "You can do it!",
      "zh": "你可以的！",
      "py": "Nǐ kěyǐ de!"
     },
     {
      "en": "You're working so hard!",
      "zh": "你真努力！",
      "py": "Nǐ zhēn nǔlì!"
     },
     {
      "en": "You're getting better!",
      "zh": "你进步了！",
      "py": "Nǐ jìnbù le!"
     }
    ]
   },
   {
    "lb": "Khen cả lớp",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     },
     {
      "en": "You worked so well together!",
      "zh": "大家一起做得真好！",
      "py": "Dàjiā yìqǐ zuò de zhēn hǎo!"
     },
     {
      "en": "Clap your hands!",
      "zh": "拍拍手！",
      "py": "Pāipai shǒu!"
     },
     {
      "en": "Give me five!",
      "zh": "来，击掌！",
      "py": "Lái, jīzhǎng!"
     },
     {
      "en": "Thumbs up!",
      "zh": "给你点个赞！",
      "py": "Gěi nǐ diǎn ge zàn!"
     },
     {
      "en": "Thank you, everyone!",
      "zh": "谢谢大家！",
      "py": "Xièxie dàjiā!"
     }
    ]
   },
   {
    "lb": "Khen một bạn",
    "nt": "([name] là tên bé)",
    "say": [
     {
      "en": "[name], you're great!",
      "zh": "[name]，你真棒！",
      "py": "[name], nǐ zhēn bàng!"
     },
     {
      "en": "[name], you did it!",
      "zh": "[name]，你做到了！",
      "py": "[name], nǐ zuòdào le!"
     }
    ]
   }
  ]
 },
 "ls-c1t2": {
  "cho": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Hello, everyone! Can you hear me? Wave to me!",
      "zh": "大家好！你们听得见我吗？向我挥挥手！",
      "py": "Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời."
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Let's wait for the other kids.",
      "zh": "我们再等一等其他小朋友吧。",
      "py": "Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba."
     },
     {
      "en": "Let's wave to each other!",
      "zh": "我们互相挥挥手！",
      "py": "Wǒmen hùxiāng huīhui shǒu!"
     }
    ]
   }
  ],
  "hat": [
   {
    "lb": "Trước bài",
    "nt": "",
    "say": [
     {
      "en": "Stand up! Let's sing and move!",
      "zh": "站起来！我们一起唱歌，做动作！",
      "py": "Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!"
     }
    ]
   },
   {
    "lb": "Sau bài",
    "nt": "",
    "say": [
     {
      "en": "Great! Let's say hello to each other!",
      "zh": "真棒！我们互相问好吧！",
      "py": "Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!"
     },
     {
      "en": "Hello!",
      "zh": "你好！",
      "py": "Nǐ hǎo!"
     }
    ]
   }
  ],
  "intro": [
   {
    "lb": "Mở vòng quay",
    "nt": "(đến lượt bạn được chọn)",
    "say": [
     {
      "en": "[name], your turn!",
      "zh": "[name]，轮到你了！",
      "py": "[name], lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cả lớp · Hỏi tên",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: Hello! What's your name?",
      "zh": "大家一起问：你好！你叫什么名字？",
      "py": "Dàjiā yìqǐ wèn: Nǐ hǎo! Nǐ jiào shénme míngzi?"
     }
    ]
   },
   {
    "lb": "Với bạn được chọn",
    "nt": "(bạn nghe mẫu trên máy mình)",
    "say": [
     {
      "en": "Listen, then say it to everyone.",
      "zh": "听一听，再跟大家说。",
      "py": "Tīng yi tīng, zài gēn dàjiā shuō."
     }
    ]
   },
   {
    "lb": "Lượt thứ hai · Cùng đếm",
    "nt": "",
    "say": [
     {
      "en": "Everyone, say: Let's count! One, two, three!",
      "zh": "大家一起说：我们数一数！一、二、三！",
      "py": "Dàjiā yìqǐ shuō: Wǒmen shǔ yi shǔ! Yī, èr, sān!"
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "noi": [
   {
    "lb": "Mở đầu",
    "nt": "(nghe tiếng “tách” là đến lượt con)",
    "say": [
     {
      "en": "I say first, then you say it after me.",
      "zh": "我先说，你们跟着说。",
      "py": "Wǒ xiān shuō, nǐmen gēnzhe shuō."
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Say it together!",
      "zh": "大家一起说！",
      "py": "Dàjiā yìqǐ shuō!"
     }
    ]
   },
   {
    "lb": "Con nói nhỏ",
    "nt": "",
    "say": [
     {
      "en": "Louder, please!",
      "zh": "大声一点。",
      "py": "Dàshēng yìdiǎn."
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "(bấm 🔁 Đọc lại)",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Chuyển mục",
    "nt": "",
    "say": [
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Next one!",
      "zh": "下一个！",
      "py": "Xià yí ge!"
     }
    ]
   }
  ],
  "on": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully, then tap the right picture.",
      "zh": "仔细听，然后点一下对的图片。",
      "py": "Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Chờ các con",
    "nt": "",
    "say": [
     {
      "en": "Have you chosen? We'll wait a moment.",
      "zh": "选好了吗？我们再等一等。",
      "py": "Xuǎn hǎo le ma? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's check the answer. Yes!",
      "zh": "我们来看答案。对啦！",
      "py": "Wǒmen lái kàn dá'àn. Duì la!"
     }
    ]
   },
   {
    "lb": "Câu có chữ",
    "nt": "",
    "say": [
     {
      "en": "Look and listen, then choose.",
      "zh": "看一看，听一听，再选。",
      "py": "Kàn yi kàn, tīng yi tīng, zài xuǎn."
     }
    ]
   },
   {
    "lb": "Nhiều bé chưa đúng",
    "nt": "(bấm ↺ Hỏi lại câu này)",
    "say": [
     {
      "en": "That's OK. Let's listen again.",
      "zh": "没关系，我们再听一遍。",
      "py": "Méi guānxi, wǒmen zài tīng yí biàn."
     }
    ]
   },
   {
    "lb": "Bé dùng 1 máy",
    "nt": "",
    "say": [
     {
      "en": "Show me with your fingers: is it one, two or three?",
      "zh": "用手指比一比：是一、二，还是三？",
      "py": "Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?"
     }
    ]
   }
  ],
  "tone": [
   {
    "lb": "Hiện chữ",
    "nt": "",
    "say": [
     {
      "en": "Which way does the plane fly? Listen and look, then choose.",
      "zh": "飞机怎么飞？听一听，看一看，再选一选。",
      "py": "Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn."
     }
    ]
   },
   {
    "lb": "Gợi bốn đường bay",
    "nt": "(tay vẽ theo từng đường)",
    "say": [
     {
      "en": "Fly flat… fly up… dip, then rise… dive down!",
      "zh": "平着飞，往上飞，先下后上，往下冲！",
      "py": "Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!"
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's fly with our little hands!",
      "zh": "我们用小手飞一飞！",
      "py": "Wǒmen yòng xiǎoshǒu fēi yi fēi!"
     },
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     }
    ]
   },
   {
    "lb": "Bay bằng tay",
    "nt": "",
    "say": [
     {
      "en": "Point one finger, count 3, 2, 1, then fly!",
      "zh": "伸出一根手指，三、二、一，开始飞！",
      "py": "Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!"
     }
    ]
   },
   {
    "lb": "Chưa giống",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Let's fly again together.",
      "zh": "没关系，我们一起再飞一次。",
      "py": "Méi guānxi, wǒmen yìqǐ zài fēi yí cì."
     }
    ]
   }
  ],
  "dtc": [
   {
    "lb": "Bước ①",
    "nt": "(nói theo, tiếng Anh trước rồi tiếng Trung)",
    "say": [
     {
      "en": "Listen to the teacher, then read after her.",
      "zh": "听老师读，然后跟着读。",
      "py": "Tīng lǎoshī dú, ránhòu gēnzhe dú."
     }
    ]
   },
   {
    "lb": "Bước ②",
    "nt": "",
    "say": [
     {
      "en": "Listen again, then tap the right picture.",
      "zh": "再听一遍，然后点一下对的图片。",
      "py": "Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Yes! Let's say it together.",
      "zh": "对啦！我们一起说。",
      "py": "Duì la! Wǒmen yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Who wants to read to the class?",
      "zh": "谁想读给大家听？",
      "py": "Shéi xiǎng dú gěi dàjiā tīng?"
     }
    ]
   }
  ],
  "boss": [
   {
    "lb": "Bắt đầu",
    "nt": "",
    "say": [
     {
      "en": "Look! A giant mole! Let's beat it together!",
      "zh": "看！好大的地鼠！我们一起打它！",
      "py": "Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ tắt tiếng Zoom của con giúp cô nhé."
   },
   {
    "lb": "Với các con",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully and choose fast!",
      "zh": "仔细听，快点选！",
      "py": "Zǐxì tīng, kuàidiǎn xuǎn!"
     }
    ]
   },
   {
    "lb": "Chuột nổi giận (sắp thua)",
    "nt": "",
    "say": [
     {
      "en": "Oh no! The mole is angry! Keep going!",
      "zh": "糟糕！地鼠生气了！加油！",
      "py": "Zāogāo! Dìshǔ shēngqì le! Jiāyóu!"
     }
    ]
   },
   {
    "lb": "Búa Vàng (cả lớp bứt phá)",
    "nt": "",
    "say": [
     {
      "en": "Golden hammer! We can win!",
      "zh": "金锤子来啦！我们能赢！",
      "py": "Jīn chuízi lái la! Wǒmen néng yíng!"
     }
    ]
   },
   {
    "lb": "Hết giờ",
    "nt": "",
    "say": [
     {
      "en": "Time's up! We won! Clap your hands!",
      "zh": "时间到了！我们赢啦！拍拍手！",
      "py": "Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!"
     }
    ]
   }
  ],
  "xep": [
   {
    "lb": "Nghe truyện",
    "nt": "",
    "say": [
     {
      "en": "Sit nicely. Let's listen to a story.",
      "zh": "坐好。我们来听故事。",
      "py": "Zuò hǎo. Wǒmen lái tīng gùshi."
     }
    ]
   },
   {
    "lb": "Xếp tranh",
    "nt": "",
    "say": [
     {
      "en": "Put the pictures in order.",
      "zh": "把图片按顺序排好。",
      "py": "Bǎ túpiàn àn shùnxù pái hǎo."
     }
    ]
   },
   {
    "lb": "Chờ",
    "nt": "",
    "say": [
     {
      "en": "Who's finished? We'll wait a moment.",
      "zh": "谁排好了？我们再等一等。",
      "py": "Shéi pái hǎo le? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's see if the order is right. Say it with me.",
      "zh": "我们来看看顺序对不对。跟我说。",
      "py": "Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō."
     }
    ]
   },
   {
    "lb": "Sang lượt 2",
    "nt": "",
    "say": [
     {
      "en": "This time, we listen in Chinese.",
      "zh": "这一次，我们听中文。",
      "py": "Zhè yí cì, wǒmen tīng Zhōngwén."
     }
    ]
   }
  ],
  "cn": [
   {
    "lb": "Gọi bạn",
    "nt": "",
    "say": [
     {
      "en": "[name], your turn! Look at the picture and listen.",
      "zh": "[name]，轮到你了！看图片，听一听。",
      "py": "[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng."
     }
    ]
   },
   {
    "lb": "Nêu luật",
    "nt": "",
    "say": [
     {
      "en": "I say English, you say Chinese.",
      "zh": "我说英文，你说中文。",
      "py": "Wǒ shuō Yīngwén, nǐ shuō Zhōngwén."
     }
    ]
   },
   {
    "lb": "Đổi chiều",
    "nt": "",
    "say": [
     {
      "en": "I say Chinese, you say English.",
      "zh": "我说中文，你说英文。",
      "py": "Wǒ shuō Zhōngwén, nǐ shuō Yīngwén."
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cả lớp",
    "nt": "(bấm 👂 Hiện câu)",
    "say": [
     {
      "en": "Let's listen to the answer together.",
      "zh": "我们一起听答案。",
      "py": "Wǒmen yìqǐ tīng dá'àn."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "badge": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Look at the screen! We got badges!",
      "zh": "看屏幕！我们得到徽章啦！",
      "py": "Kàn píngmù! Wǒmen dédào huīzhāng la!"
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     }
    ]
   },
   {
    "lb": "Chào tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Let's learn Day 13 on the website!",
      "zh": "我们在网站上学习第十三天的内容吧！",
      "py": "Wǒmen zài wǎngzhàn shang xuéxí dì shísān tiān de nèiróng ba!"
     },
     {
      "en": "Goodbye!",
      "zh": "再见！",
      "py": "Zàijiàn!"
     }
    ]
   }
  ],
  "chung": [
   {
    "lb": "Mời nghe",
    "nt": "",
    "say": [
     {
      "en": "Listen!",
      "zh": "听一听！",
      "py": "Tīng yi tīng!"
     },
     {
      "en": "Listen carefully!",
      "zh": "仔细听！",
      "py": "Zǐxì tīng!"
     }
    ]
   },
   {
    "lb": "Mời nói",
    "nt": "",
    "say": [
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     },
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Bé chưa nói được",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cần chờ",
    "nt": "",
    "say": [
     {
      "en": "Wait a moment.",
      "zh": "等一等。",
      "py": "Děng yi děng."
     }
    ]
   }
  ],
  "khen": [
   {
    "lb": "Khi con trả lời đúng",
    "nt": "",
    "say": [
     {
      "en": "Great!",
      "zh": "真棒！",
      "py": "Zhēn bàng!"
     },
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Excellent!",
      "zh": "太棒了！",
      "py": "Tài bàng le!"
     },
     {
      "en": "Awesome!",
      "zh": "真厉害！",
      "py": "Zhēn lìhai!"
     },
     {
      "en": "Nice!",
      "zh": "不错！",
      "py": "Búcuò!"
     },
     {
      "en": "That's right!",
      "zh": "对了！",
      "py": "Duì le!"
     },
     {
      "en": "Exactly!",
      "zh": "没错！",
      "py": "Méi cuò!"
     },
     {
      "en": "Perfect!",
      "zh": "全对！",
      "py": "Quán duì!"
     },
     {
      "en": "So smart!",
      "zh": "真聪明！",
      "py": "Zhēn cōngming!"
     }
    ]
   },
   {
    "lb": "Khi con nói, nghe, ngồi tốt",
    "nt": "",
    "say": [
     {
      "en": "You said it so well!",
      "zh": "说得真好！",
      "py": "Shuō de zhēn hǎo!"
     },
     {
      "en": "Loud and clear!",
      "zh": "声音又大又清楚！",
      "py": "Shēngyīn yòu dà yòu qīngchu!"
     },
     {
      "en": "You listened so carefully!",
      "zh": "听得真认真！",
      "py": "Tīng de zhēn rènzhēn!"
     },
     {
      "en": "You're sitting so nicely!",
      "zh": "坐得真好！",
      "py": "Zuò de zhēn hǎo!"
     }
    ]
   },
   {
    "lb": "Khi con chưa đúng, cần cố gắng",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Try again!",
      "zh": "没关系，再试一次！",
      "py": "Méi guānxi, zài shì yí cì!"
     },
     {
      "en": "So close! Try again!",
      "zh": "差一点点，再来一次！",
      "py": "Chà yìdiǎndiǎn, zài lái yí cì!"
     },
     {
      "en": "Keep going!",
      "zh": "加油！",
      "py": "Jiāyóu!"
     },
     {
      "en": "You can do it!",
      "zh": "你可以的！",
      "py": "Nǐ kěyǐ de!"
     },
     {
      "en": "You're working so hard!",
      "zh": "你真努力！",
      "py": "Nǐ zhēn nǔlì!"
     },
     {
      "en": "You're getting better!",
      "zh": "你进步了！",
      "py": "Nǐ jìnbù le!"
     }
    ]
   },
   {
    "lb": "Khen cả lớp",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     },
     {
      "en": "You worked so well together!",
      "zh": "大家一起做得真好！",
      "py": "Dàjiā yìqǐ zuò de zhēn hǎo!"
     },
     {
      "en": "Clap your hands!",
      "zh": "拍拍手！",
      "py": "Pāipai shǒu!"
     },
     {
      "en": "Give me five!",
      "zh": "来，击掌！",
      "py": "Lái, jīzhǎng!"
     },
     {
      "en": "Thumbs up!",
      "zh": "给你点个赞！",
      "py": "Gěi nǐ diǎn ge zàn!"
     },
     {
      "en": "Thank you, everyone!",
      "zh": "谢谢大家！",
      "py": "Xièxie dàjiā!"
     }
    ]
   },
   {
    "lb": "Khen một bạn",
    "nt": "([name] là tên bé)",
    "say": [
     {
      "en": "[name], you're great!",
      "zh": "[name]，你真棒！",
      "py": "[name], nǐ zhēn bàng!"
     },
     {
      "en": "[name], you did it!",
      "zh": "[name]，你做到了！",
      "py": "[name], nǐ zuòdào le!"
     }
    ]
   }
  ]
 },
 "sd-c1t2": {
  "cho": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Hello, everyone! Can you hear me? Wave to me!",
      "zh": "大家好！你们听得见我吗？向我挥挥手！",
      "py": "Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời."
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Let's wait for the other kids.",
      "zh": "我们再等一等其他小朋友吧。",
      "py": "Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba."
     },
     {
      "en": "Let's wave to each other!",
      "zh": "我们互相挥挥手！",
      "py": "Wǒmen hùxiāng huīhui shǒu!"
     }
    ]
   }
  ],
  "hat": [
   {
    "lb": "Trước bài",
    "nt": "",
    "say": [
     {
      "en": "Stand up! Let's sing and move!",
      "zh": "站起来！我们一起唱歌，做动作！",
      "py": "Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!"
     }
    ]
   },
   {
    "lb": "Sau bài",
    "nt": "",
    "say": [
     {
      "en": "Great! Let's say hello to each other!",
      "zh": "真棒！我们互相问好吧！",
      "py": "Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!"
     },
     {
      "en": "Hello!",
      "zh": "你好！",
      "py": "Nǐ hǎo!"
     }
    ]
   }
  ],
  "intro": [
   {
    "lb": "Mở vòng quay",
    "nt": "(đến lượt bạn được chọn)",
    "say": [
     {
      "en": "Now [name] is Xiaomei!",
      "zh": "现在[name]来当Xiaomei！",
      "py": "Xiànzài [name] lái dāng Xiaomei!"
     }
    ]
   },
   {
    "lb": "Cả lớp · Hỏi tuổi",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: Hello, Xiaomei! How old are you?",
      "zh": "大家一起问：你好，Xiaomei！你几岁？",
      "py": "Dàjiā yìqǐ wèn: Nǐ hǎo, Xiaomei! Nǐ jǐ suì?"
     }
    ]
   },
   {
    "lb": "Với bạn được chọn",
    "nt": "(bạn nghe mẫu trên máy mình)",
    "say": [
     {
      "en": "Listen, then say it to everyone.",
      "zh": "听一听，再跟大家说。",
      "py": "Tīng yi tīng, zài gēn dàjiā shuō."
     }
    ]
   },
   {
    "lb": "Lượt thứ hai · Hỏi tên",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: What's your name?",
      "zh": "大家一起问：你叫什么名字？",
      "py": "Dàjiā yìqǐ wèn: Nǐ jiào shénme míngzi?"
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "noi": [
   {
    "lb": "Mở đầu",
    "nt": "(nghe tiếng “tách” là đến lượt con)",
    "say": [
     {
      "en": "I say first, then you say it after me.",
      "zh": "我先说，你们跟着说。",
      "py": "Wǒ xiān shuō, nǐmen gēnzhe shuō."
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Say it together!",
      "zh": "大家一起说！",
      "py": "Dàjiā yìqǐ shuō!"
     }
    ]
   },
   {
    "lb": "Con nói nhỏ",
    "nt": "",
    "say": [
     {
      "en": "Louder, please!",
      "zh": "大声一点。",
      "py": "Dàshēng yìdiǎn."
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "(bấm 🔁 Đọc lại)",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Chuyển mục",
    "nt": "",
    "say": [
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Next one!",
      "zh": "下一个！",
      "py": "Xià yí ge!"
     }
    ]
   }
  ],
  "on": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully, then tap the right picture.",
      "zh": "仔细听，然后点一下对的图片。",
      "py": "Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Chờ các con",
    "nt": "",
    "say": [
     {
      "en": "Have you chosen? We'll wait a moment.",
      "zh": "选好了吗？我们再等一等。",
      "py": "Xuǎn hǎo le ma? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's check the answer. Yes!",
      "zh": "我们来看答案。对啦！",
      "py": "Wǒmen lái kàn dá'àn. Duì la!"
     }
    ]
   },
   {
    "lb": "Câu có chữ",
    "nt": "",
    "say": [
     {
      "en": "Look and listen, then choose.",
      "zh": "看一看，听一听，再选。",
      "py": "Kàn yi kàn, tīng yi tīng, zài xuǎn."
     }
    ]
   },
   {
    "lb": "Nhiều bé chưa đúng",
    "nt": "(bấm ↺ Hỏi lại câu này)",
    "say": [
     {
      "en": "That's OK. Let's listen again.",
      "zh": "没关系，我们再听一遍。",
      "py": "Méi guānxi, wǒmen zài tīng yí biàn."
     }
    ]
   },
   {
    "lb": "Bé dùng 1 máy",
    "nt": "",
    "say": [
     {
      "en": "Show me with your fingers: is it one, two or three?",
      "zh": "用手指比一比：是一、二，还是三？",
      "py": "Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?"
     }
    ]
   }
  ],
  "tone": [
   {
    "lb": "Hiện chữ",
    "nt": "",
    "say": [
     {
      "en": "Which way does the plane fly? Listen and look, then choose.",
      "zh": "飞机怎么飞？听一听，看一看，再选一选。",
      "py": "Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn."
     }
    ]
   },
   {
    "lb": "Gợi bốn đường bay",
    "nt": "(tay vẽ theo từng đường)",
    "say": [
     {
      "en": "Fly flat… fly up… dip, then rise… dive down!",
      "zh": "平着飞，往上飞，先下后上，往下冲！",
      "py": "Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!"
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's fly with our little hands!",
      "zh": "我们用小手飞一飞！",
      "py": "Wǒmen yòng xiǎoshǒu fēi yi fēi!"
     },
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     }
    ]
   },
   {
    "lb": "Bay bằng tay",
    "nt": "",
    "say": [
     {
      "en": "Point one finger, count 3, 2, 1, then fly!",
      "zh": "伸出一根手指，三、二、一，开始飞！",
      "py": "Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!"
     }
    ]
   },
   {
    "lb": "Chưa giống",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Let's fly again together.",
      "zh": "没关系，我们一起再飞一次。",
      "py": "Méi guānxi, wǒmen yìqǐ zài fēi yí cì."
     }
    ]
   }
  ],
  "dtc": [
   {
    "lb": "Bước ①",
    "nt": "(nói theo, tiếng Anh trước rồi tiếng Trung)",
    "say": [
     {
      "en": "Listen to the teacher, then read after her.",
      "zh": "听老师读，然后跟着读。",
      "py": "Tīng lǎoshī dú, ránhòu gēnzhe dú."
     }
    ]
   },
   {
    "lb": "Bước ②",
    "nt": "",
    "say": [
     {
      "en": "Listen again, then tap the right picture.",
      "zh": "再听一遍，然后点一下对的图片。",
      "py": "Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Yes! Let's say it together.",
      "zh": "对啦！我们一起说。",
      "py": "Duì la! Wǒmen yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Who wants to read to the class?",
      "zh": "谁想读给大家听？",
      "py": "Shéi xiǎng dú gěi dàjiā tīng?"
     }
    ]
   }
  ],
  "boss": [
   {
    "lb": "Bắt đầu",
    "nt": "",
    "say": [
     {
      "en": "Look! A giant mole! Let's beat it together!",
      "zh": "看！好大的地鼠！我们一起打它！",
      "py": "Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ tắt tiếng Zoom của con giúp cô nhé."
   },
   {
    "lb": "Với các con",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully and choose fast!",
      "zh": "仔细听，快点选！",
      "py": "Zǐxì tīng, kuàidiǎn xuǎn!"
     }
    ]
   },
   {
    "lb": "Chuột nổi giận (sắp thua)",
    "nt": "",
    "say": [
     {
      "en": "Oh no! The mole is angry! Keep going!",
      "zh": "糟糕！地鼠生气了！加油！",
      "py": "Zāogāo! Dìshǔ shēngqì le! Jiāyóu!"
     }
    ]
   },
   {
    "lb": "Búa Vàng (cả lớp bứt phá)",
    "nt": "",
    "say": [
     {
      "en": "Golden hammer! We can win!",
      "zh": "金锤子来啦！我们能赢！",
      "py": "Jīn chuízi lái la! Wǒmen néng yíng!"
     }
    ]
   },
   {
    "lb": "Hết giờ",
    "nt": "",
    "say": [
     {
      "en": "Time's up! We won! Clap your hands!",
      "zh": "时间到了！我们赢啦！拍拍手！",
      "py": "Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!"
     }
    ]
   }
  ],
  "xep": [
   {
    "lb": "Nghe truyện",
    "nt": "",
    "say": [
     {
      "en": "Sit nicely. Let's listen to a story.",
      "zh": "坐好。我们来听故事。",
      "py": "Zuò hǎo. Wǒmen lái tīng gùshi."
     }
    ]
   },
   {
    "lb": "Xếp tranh",
    "nt": "",
    "say": [
     {
      "en": "Put the pictures in order.",
      "zh": "把图片按顺序排好。",
      "py": "Bǎ túpiàn àn shùnxù pái hǎo."
     }
    ]
   },
   {
    "lb": "Chờ",
    "nt": "",
    "say": [
     {
      "en": "Who's finished? We'll wait a moment.",
      "zh": "谁排好了？我们再等一等。",
      "py": "Shéi pái hǎo le? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's see if the order is right. Say it with me.",
      "zh": "我们来看看顺序对不对。跟我说。",
      "py": "Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō."
     }
    ]
   },
   {
    "lb": "Sang lượt 2",
    "nt": "",
    "say": [
     {
      "en": "This time, we listen in Chinese.",
      "zh": "这一次，我们听中文。",
      "py": "Zhè yí cì, wǒmen tīng Zhōngwén."
     }
    ]
   }
  ],
  "cn": [
   {
    "lb": "Gọi bạn",
    "nt": "",
    "say": [
     {
      "en": "[name], your turn! Look at the picture and listen.",
      "zh": "[name]，轮到你了！看图片，听一听。",
      "py": "[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng."
     }
    ]
   },
   {
    "lb": "Nêu luật",
    "nt": "",
    "say": [
     {
      "en": "I say English, you say Chinese.",
      "zh": "我说英文，你说中文。",
      "py": "Wǒ shuō Yīngwén, nǐ shuō Zhōngwén."
     }
    ]
   },
   {
    "lb": "Đổi chiều",
    "nt": "",
    "say": [
     {
      "en": "I say Chinese, you say English.",
      "zh": "我说中文，你说英文。",
      "py": "Wǒ shuō Zhōngwén, nǐ shuō Yīngwén."
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cả lớp",
    "nt": "(bấm 👂 Hiện câu)",
    "say": [
     {
      "en": "Let's listen to the answer together.",
      "zh": "我们一起听答案。",
      "py": "Wǒmen yìqǐ tīng dá'àn."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "badge": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Look at the screen! We got badges!",
      "zh": "看屏幕！我们得到徽章啦！",
      "py": "Kàn píngmù! Wǒmen dédào huīzhāng la!"
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     }
    ]
   },
   {
    "lb": "Chào tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Let's learn Day 13 on the website!",
      "zh": "我们在网站上学习第十三天的内容吧！",
      "py": "Wǒmen zài wǎngzhàn shang xuéxí dì shísān tiān de nèiróng ba!"
     },
     {
      "en": "Goodbye!",
      "zh": "再见！",
      "py": "Zàijiàn!"
     }
    ]
   }
  ],
  "chung": [
   {
    "lb": "Mời nghe",
    "nt": "",
    "say": [
     {
      "en": "Listen!",
      "zh": "听一听！",
      "py": "Tīng yi tīng!"
     },
     {
      "en": "Listen carefully!",
      "zh": "仔细听！",
      "py": "Zǐxì tīng!"
     }
    ]
   },
   {
    "lb": "Mời nói",
    "nt": "",
    "say": [
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     },
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Bé chưa nói được",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cần chờ",
    "nt": "",
    "say": [
     {
      "en": "Wait a moment.",
      "zh": "等一等。",
      "py": "Děng yi děng."
     }
    ]
   }
  ],
  "khen": [
   {
    "lb": "Khi con trả lời đúng",
    "nt": "",
    "say": [
     {
      "en": "Great!",
      "zh": "真棒！",
      "py": "Zhēn bàng!"
     },
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Excellent!",
      "zh": "太棒了！",
      "py": "Tài bàng le!"
     },
     {
      "en": "Awesome!",
      "zh": "真厉害！",
      "py": "Zhēn lìhai!"
     },
     {
      "en": "Nice!",
      "zh": "不错！",
      "py": "Búcuò!"
     },
     {
      "en": "That's right!",
      "zh": "对了！",
      "py": "Duì le!"
     },
     {
      "en": "Exactly!",
      "zh": "没错！",
      "py": "Méi cuò!"
     },
     {
      "en": "Perfect!",
      "zh": "全对！",
      "py": "Quán duì!"
     },
     {
      "en": "So smart!",
      "zh": "真聪明！",
      "py": "Zhēn cōngming!"
     }
    ]
   },
   {
    "lb": "Khi con nói, nghe, ngồi tốt",
    "nt": "",
    "say": [
     {
      "en": "You said it so well!",
      "zh": "说得真好！",
      "py": "Shuō de zhēn hǎo!"
     },
     {
      "en": "Loud and clear!",
      "zh": "声音又大又清楚！",
      "py": "Shēngyīn yòu dà yòu qīngchu!"
     },
     {
      "en": "You listened so carefully!",
      "zh": "听得真认真！",
      "py": "Tīng de zhēn rènzhēn!"
     },
     {
      "en": "You're sitting so nicely!",
      "zh": "坐得真好！",
      "py": "Zuò de zhēn hǎo!"
     }
    ]
   },
   {
    "lb": "Khi con chưa đúng, cần cố gắng",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Try again!",
      "zh": "没关系，再试一次！",
      "py": "Méi guānxi, zài shì yí cì!"
     },
     {
      "en": "So close! Try again!",
      "zh": "差一点点，再来一次！",
      "py": "Chà yìdiǎndiǎn, zài lái yí cì!"
     },
     {
      "en": "Keep going!",
      "zh": "加油！",
      "py": "Jiāyóu!"
     },
     {
      "en": "You can do it!",
      "zh": "你可以的！",
      "py": "Nǐ kěyǐ de!"
     },
     {
      "en": "You're working so hard!",
      "zh": "你真努力！",
      "py": "Nǐ zhēn nǔlì!"
     },
     {
      "en": "You're getting better!",
      "zh": "你进步了！",
      "py": "Nǐ jìnbù le!"
     }
    ]
   },
   {
    "lb": "Khen cả lớp",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     },
     {
      "en": "You worked so well together!",
      "zh": "大家一起做得真好！",
      "py": "Dàjiā yìqǐ zuò de zhēn hǎo!"
     },
     {
      "en": "Clap your hands!",
      "zh": "拍拍手！",
      "py": "Pāipai shǒu!"
     },
     {
      "en": "Give me five!",
      "zh": "来，击掌！",
      "py": "Lái, jīzhǎng!"
     },
     {
      "en": "Thumbs up!",
      "zh": "给你点个赞！",
      "py": "Gěi nǐ diǎn ge zàn!"
     },
     {
      "en": "Thank you, everyone!",
      "zh": "谢谢大家！",
      "py": "Xièxie dàjiā!"
     }
    ]
   },
   {
    "lb": "Khen một bạn",
    "nt": "([name] là tên bé)",
    "say": [
     {
      "en": "[name], you're great!",
      "zh": "[name]，你真棒！",
      "py": "[name], nǐ zhēn bàng!"
     },
     {
      "en": "[name], you did it!",
      "zh": "[name]，你做到了！",
      "py": "[name], nǐ zuòdào le!"
     }
    ]
   }
  ]
 },
 "ls-c2t1": {
  "cho": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Hello, everyone! Can you hear me? Wave to me!",
      "zh": "大家好！你们听得见我吗？向我挥挥手！",
      "py": "Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời."
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Let's wait for the other kids.",
      "zh": "我们再等一等其他小朋友吧。",
      "py": "Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba."
     },
     {
      "en": "Let's wave to each other!",
      "zh": "我们互相挥挥手！",
      "py": "Wǒmen hùxiāng huīhui shǒu!"
     }
    ]
   }
  ],
  "hat": [
   {
    "lb": "Trước bài",
    "nt": "",
    "say": [
     {
      "en": "Stand up! Let's sing and move!",
      "zh": "站起来！我们一起唱歌，做动作！",
      "py": "Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!"
     }
    ]
   },
   {
    "lb": "Sau bài",
    "nt": "",
    "say": [
     {
      "en": "Great! Let's say hello to each other!",
      "zh": "真棒！我们互相问好吧！",
      "py": "Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!"
     },
     {
      "en": "Hello!",
      "zh": "你好！",
      "py": "Nǐ hǎo!"
     }
    ]
   }
  ],
  "intro": [
   {
    "lb": "Mở vòng quay",
    "nt": "(đến lượt bạn được chọn)",
    "say": [
     {
      "en": "[name], your turn!",
      "zh": "[name]，轮到你了！",
      "py": "[name], lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cả lớp · Hỏi tên",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: What's your name?",
      "zh": "大家一起问：你叫什么名字？",
      "py": "Dàjiā yìqǐ wèn: Nǐ jiào shénme míngzi?"
     }
    ]
   },
   {
    "lb": "Với bạn được chọn",
    "nt": "(bạn nghe mẫu trên máy mình)",
    "say": [
     {
      "en": "Listen, then say it to everyone.",
      "zh": "听一听，再跟大家说。",
      "py": "Tīng yi tīng, zài gēn dàjiā shuō."
     }
    ]
   },
   {
    "lb": "Lượt thứ hai · Hỏi tuổi",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: How old are you, Bông?",
      "zh": "大家一起问：Bông，你几岁？",
      "py": "Dàjiā yìqǐ wèn: Bông, nǐ jǐ suì?"
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "noi": [
   {
    "lb": "Mở đầu",
    "nt": "(nghe tiếng “tách” là đến lượt con)",
    "say": [
     {
      "en": "I say first, then you say it after me.",
      "zh": "我先说，你们跟着说。",
      "py": "Wǒ xiān shuō, nǐmen gēnzhe shuō."
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Say it together!",
      "zh": "大家一起说！",
      "py": "Dàjiā yìqǐ shuō!"
     }
    ]
   },
   {
    "lb": "Con nói nhỏ",
    "nt": "",
    "say": [
     {
      "en": "Louder, please!",
      "zh": "大声一点。",
      "py": "Dàshēng yìdiǎn."
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "(bấm 🔁 Đọc lại)",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Chuyển mục",
    "nt": "",
    "say": [
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Next one!",
      "zh": "下一个！",
      "py": "Xià yí ge!"
     }
    ]
   }
  ],
  "on": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully, then tap the right picture.",
      "zh": "仔细听，然后点一下对的图片。",
      "py": "Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Chờ các con",
    "nt": "",
    "say": [
     {
      "en": "Have you chosen? We'll wait a moment.",
      "zh": "选好了吗？我们再等一等。",
      "py": "Xuǎn hǎo le ma? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's check the answer. Yes!",
      "zh": "我们来看答案。对啦！",
      "py": "Wǒmen lái kàn dá'àn. Duì la!"
     }
    ]
   },
   {
    "lb": "Câu có chữ",
    "nt": "",
    "say": [
     {
      "en": "Look and listen, then choose.",
      "zh": "看一看，听一听，再选。",
      "py": "Kàn yi kàn, tīng yi tīng, zài xuǎn."
     }
    ]
   },
   {
    "lb": "Nhiều bé chưa đúng",
    "nt": "(bấm ↺ Hỏi lại câu này)",
    "say": [
     {
      "en": "That's OK. Let's listen again.",
      "zh": "没关系，我们再听一遍。",
      "py": "Méi guānxi, wǒmen zài tīng yí biàn."
     }
    ]
   },
   {
    "lb": "Bé dùng 1 máy",
    "nt": "",
    "say": [
     {
      "en": "Show me with your fingers: is it one, two or three?",
      "zh": "用手指比一比：是一、二，还是三？",
      "py": "Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?"
     }
    ]
   }
  ],
  "tone": [
   {
    "lb": "Hiện chữ",
    "nt": "",
    "say": [
     {
      "en": "Which way does the plane fly? Listen and look, then choose.",
      "zh": "飞机怎么飞？听一听，看一看，再选一选。",
      "py": "Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn."
     }
    ]
   },
   {
    "lb": "Gợi bốn đường bay",
    "nt": "(tay vẽ theo từng đường)",
    "say": [
     {
      "en": "Fly flat… fly up… dip, then rise… dive down!",
      "zh": "平着飞，往上飞，先下后上，往下冲！",
      "py": "Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!"
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's fly with our little hands!",
      "zh": "我们用小手飞一飞！",
      "py": "Wǒmen yòng xiǎoshǒu fēi yi fēi!"
     },
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     }
    ]
   },
   {
    "lb": "Bay bằng tay",
    "nt": "",
    "say": [
     {
      "en": "Point one finger, count 3, 2, 1, then fly!",
      "zh": "伸出一根手指，三、二、一，开始飞！",
      "py": "Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!"
     }
    ]
   },
   {
    "lb": "Chưa giống",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Let's fly again together.",
      "zh": "没关系，我们一起再飞一次。",
      "py": "Méi guānxi, wǒmen yìqǐ zài fēi yí cì."
     }
    ]
   }
  ],
  "dtc": [
   {
    "lb": "Bước ①",
    "nt": "(nói theo, tiếng Anh trước rồi tiếng Trung)",
    "say": [
     {
      "en": "Listen to the teacher, then read after her.",
      "zh": "听老师读，然后跟着读。",
      "py": "Tīng lǎoshī dú, ránhòu gēnzhe dú."
     }
    ]
   },
   {
    "lb": "Bước ②",
    "nt": "",
    "say": [
     {
      "en": "Listen again, then tap the right picture.",
      "zh": "再听一遍，然后点一下对的图片。",
      "py": "Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Yes! Let's say it together.",
      "zh": "对啦！我们一起说。",
      "py": "Duì la! Wǒmen yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Who wants to read to the class?",
      "zh": "谁想读给大家听？",
      "py": "Shéi xiǎng dú gěi dàjiā tīng?"
     }
    ]
   }
  ],
  "boss": [
   {
    "lb": "Bắt đầu",
    "nt": "",
    "say": [
     {
      "en": "Look! A giant mole! Let's beat it together!",
      "zh": "看！好大的地鼠！我们一起打它！",
      "py": "Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ tắt tiếng Zoom của con giúp cô nhé."
   },
   {
    "lb": "Với các con",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully and choose fast!",
      "zh": "仔细听，快点选！",
      "py": "Zǐxì tīng, kuàidiǎn xuǎn!"
     }
    ]
   },
   {
    "lb": "Chuột nổi giận (sắp thua)",
    "nt": "",
    "say": [
     {
      "en": "Oh no! The mole is angry! Keep going!",
      "zh": "糟糕！地鼠生气了！加油！",
      "py": "Zāogāo! Dìshǔ shēngqì le! Jiāyóu!"
     }
    ]
   },
   {
    "lb": "Búa Vàng (cả lớp bứt phá)",
    "nt": "",
    "say": [
     {
      "en": "Golden hammer! We can win!",
      "zh": "金锤子来啦！我们能赢！",
      "py": "Jīn chuízi lái la! Wǒmen néng yíng!"
     }
    ]
   },
   {
    "lb": "Hết giờ",
    "nt": "",
    "say": [
     {
      "en": "Time's up! We won! Clap your hands!",
      "zh": "时间到了！我们赢啦！拍拍手！",
      "py": "Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!"
     }
    ]
   }
  ],
  "xep": [
   {
    "lb": "Nghe truyện",
    "nt": "",
    "say": [
     {
      "en": "Sit nicely. Let's listen to a story.",
      "zh": "坐好。我们来听故事。",
      "py": "Zuò hǎo. Wǒmen lái tīng gùshi."
     }
    ]
   },
   {
    "lb": "Xếp tranh",
    "nt": "",
    "say": [
     {
      "en": "Put the pictures in order.",
      "zh": "把图片按顺序排好。",
      "py": "Bǎ túpiàn àn shùnxù pái hǎo."
     }
    ]
   },
   {
    "lb": "Chờ",
    "nt": "",
    "say": [
     {
      "en": "Who's finished? We'll wait a moment.",
      "zh": "谁排好了？我们再等一等。",
      "py": "Shéi pái hǎo le? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's see if the order is right. Say it with me.",
      "zh": "我们来看看顺序对不对。跟我说。",
      "py": "Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō."
     }
    ]
   },
   {
    "lb": "Sang lượt 2",
    "nt": "",
    "say": [
     {
      "en": "This time, we listen in Chinese.",
      "zh": "这一次，我们听中文。",
      "py": "Zhè yí cì, wǒmen tīng Zhōngwén."
     }
    ]
   }
  ],
  "cn": [
   {
    "lb": "Gọi bạn",
    "nt": "",
    "say": [
     {
      "en": "[name], your turn! Look at the picture and listen.",
      "zh": "[name]，轮到你了！看图片，听一听。",
      "py": "[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng."
     }
    ]
   },
   {
    "lb": "Nêu luật",
    "nt": "",
    "say": [
     {
      "en": "I say English, you say Chinese.",
      "zh": "我说英文，你说中文。",
      "py": "Wǒ shuō Yīngwén, nǐ shuō Zhōngwén."
     }
    ]
   },
   {
    "lb": "Đổi chiều",
    "nt": "",
    "say": [
     {
      "en": "I say Chinese, you say English.",
      "zh": "我说中文，你说英文。",
      "py": "Wǒ shuō Zhōngwén, nǐ shuō Yīngwén."
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cả lớp",
    "nt": "(bấm 👂 Hiện câu)",
    "say": [
     {
      "en": "Let's listen to the answer together.",
      "zh": "我们一起听答案。",
      "py": "Wǒmen yìqǐ tīng dá'àn."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "badge": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Look at the screen! We got badges!",
      "zh": "看屏幕！我们得到徽章啦！",
      "py": "Kàn píngmù! Wǒmen dédào huīzhāng la!"
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     }
    ]
   },
   {
    "lb": "Chào tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Let's learn Day 21 on the website!",
      "zh": "我们在网站上学习第二十一天的内容吧！",
      "py": "Wǒmen zài wǎngzhàn shang xuéxí dì èrshíyī tiān de nèiróng ba!"
     },
     {
      "en": "Goodbye!",
      "zh": "再见！",
      "py": "Zàijiàn!"
     }
    ]
   }
  ],
  "chung": [
   {
    "lb": "Mời nghe",
    "nt": "",
    "say": [
     {
      "en": "Listen!",
      "zh": "听一听！",
      "py": "Tīng yi tīng!"
     },
     {
      "en": "Listen carefully!",
      "zh": "仔细听！",
      "py": "Zǐxì tīng!"
     }
    ]
   },
   {
    "lb": "Mời nói",
    "nt": "",
    "say": [
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     },
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Bé chưa nói được",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cần chờ",
    "nt": "",
    "say": [
     {
      "en": "Wait a moment.",
      "zh": "等一等。",
      "py": "Děng yi děng."
     }
    ]
   }
  ],
  "khen": [
   {
    "lb": "Khi con trả lời đúng",
    "nt": "",
    "say": [
     {
      "en": "Great!",
      "zh": "真棒！",
      "py": "Zhēn bàng!"
     },
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Excellent!",
      "zh": "太棒了！",
      "py": "Tài bàng le!"
     },
     {
      "en": "Awesome!",
      "zh": "真厉害！",
      "py": "Zhēn lìhai!"
     },
     {
      "en": "Nice!",
      "zh": "不错！",
      "py": "Búcuò!"
     },
     {
      "en": "That's right!",
      "zh": "对了！",
      "py": "Duì le!"
     },
     {
      "en": "Exactly!",
      "zh": "没错！",
      "py": "Méi cuò!"
     },
     {
      "en": "Perfect!",
      "zh": "全对！",
      "py": "Quán duì!"
     },
     {
      "en": "So smart!",
      "zh": "真聪明！",
      "py": "Zhēn cōngming!"
     }
    ]
   },
   {
    "lb": "Khi con nói, nghe, ngồi tốt",
    "nt": "",
    "say": [
     {
      "en": "You said it so well!",
      "zh": "说得真好！",
      "py": "Shuō de zhēn hǎo!"
     },
     {
      "en": "Loud and clear!",
      "zh": "声音又大又清楚！",
      "py": "Shēngyīn yòu dà yòu qīngchu!"
     },
     {
      "en": "You listened so carefully!",
      "zh": "听得真认真！",
      "py": "Tīng de zhēn rènzhēn!"
     },
     {
      "en": "You're sitting so nicely!",
      "zh": "坐得真好！",
      "py": "Zuò de zhēn hǎo!"
     }
    ]
   },
   {
    "lb": "Khi con chưa đúng, cần cố gắng",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Try again!",
      "zh": "没关系，再试一次！",
      "py": "Méi guānxi, zài shì yí cì!"
     },
     {
      "en": "So close! Try again!",
      "zh": "差一点点，再来一次！",
      "py": "Chà yìdiǎndiǎn, zài lái yí cì!"
     },
     {
      "en": "Keep going!",
      "zh": "加油！",
      "py": "Jiāyóu!"
     },
     {
      "en": "You can do it!",
      "zh": "你可以的！",
      "py": "Nǐ kěyǐ de!"
     },
     {
      "en": "You're working so hard!",
      "zh": "你真努力！",
      "py": "Nǐ zhēn nǔlì!"
     },
     {
      "en": "You're getting better!",
      "zh": "你进步了！",
      "py": "Nǐ jìnbù le!"
     }
    ]
   },
   {
    "lb": "Khen cả lớp",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     },
     {
      "en": "You worked so well together!",
      "zh": "大家一起做得真好！",
      "py": "Dàjiā yìqǐ zuò de zhēn hǎo!"
     },
     {
      "en": "Clap your hands!",
      "zh": "拍拍手！",
      "py": "Pāipai shǒu!"
     },
     {
      "en": "Give me five!",
      "zh": "来，击掌！",
      "py": "Lái, jīzhǎng!"
     },
     {
      "en": "Thumbs up!",
      "zh": "给你点个赞！",
      "py": "Gěi nǐ diǎn ge zàn!"
     },
     {
      "en": "Thank you, everyone!",
      "zh": "谢谢大家！",
      "py": "Xièxie dàjiā!"
     }
    ]
   },
   {
    "lb": "Khen một bạn",
    "nt": "([name] là tên bé)",
    "say": [
     {
      "en": "[name], you're great!",
      "zh": "[name]，你真棒！",
      "py": "[name], nǐ zhēn bàng!"
     },
     {
      "en": "[name], you did it!",
      "zh": "[name]，你做到了！",
      "py": "[name], nǐ zuòdào le!"
     }
    ]
   }
  ]
 },
 "sd-c2t1": {
  "cho": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Hello, everyone! Can you hear me? Wave to me!",
      "zh": "大家好！你们听得见我吗？向我挥挥手！",
      "py": "Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời."
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Let's wait for the other kids.",
      "zh": "我们再等一等其他小朋友吧。",
      "py": "Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba."
     },
     {
      "en": "Let's wave to each other!",
      "zh": "我们互相挥挥手！",
      "py": "Wǒmen hùxiāng huīhui shǒu!"
     }
    ]
   }
  ],
  "hat": [
   {
    "lb": "Trước bài",
    "nt": "",
    "say": [
     {
      "en": "Stand up! Let's sing and move!",
      "zh": "站起来！我们一起唱歌，做动作！",
      "py": "Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!"
     }
    ]
   },
   {
    "lb": "Sau bài",
    "nt": "",
    "say": [
     {
      "en": "Great! Let's say hello to each other!",
      "zh": "真棒！我们互相问好吧！",
      "py": "Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!"
     },
     {
      "en": "Hello!",
      "zh": "你好！",
      "py": "Nǐ hǎo!"
     }
    ]
   }
  ],
  "intro": [
   {
    "lb": "Mở vòng quay",
    "nt": "(đến lượt bạn được chọn)",
    "say": [
     {
      "en": "Now [name] is Xiaomei!",
      "zh": "现在[name]来当Xiaomei！",
      "py": "Xiànzài [name] lái dāng Xiaomei!"
     }
    ]
   },
   {
    "lb": "Cả lớp · Hỏi tuổi",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: Hello, Xiaomei! How old are you?",
      "zh": "大家一起问：你好，Xiaomei！你几岁？",
      "py": "Dàjiā yìqǐ wèn: Nǐ hǎo, Xiaomei! Nǐ jǐ suì?"
     }
    ]
   },
   {
    "lb": "Với bạn được chọn",
    "nt": "(bạn nghe mẫu trên máy mình)",
    "say": [
     {
      "en": "Listen, then say it to everyone.",
      "zh": "听一听，再跟大家说。",
      "py": "Tīng yi tīng, zài gēn dàjiā shuō."
     }
    ]
   },
   {
    "lb": "Lượt thứ hai · Hỏi người thân",
    "nt": "",
    "say": [
     {
      "en": "Everyone, ask: Who is she?",
      "zh": "大家一起问：她是谁？",
      "py": "Dàjiā yìqǐ wèn: Tā shì shéi?"
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "noi": [
   {
    "lb": "Mở đầu",
    "nt": "(nghe tiếng “tách” là đến lượt con)",
    "say": [
     {
      "en": "I say first, then you say it after me.",
      "zh": "我先说，你们跟着说。",
      "py": "Wǒ xiān shuō, nǐmen gēnzhe shuō."
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Say it together!",
      "zh": "大家一起说！",
      "py": "Dàjiā yìqǐ shuō!"
     }
    ]
   },
   {
    "lb": "Con nói nhỏ",
    "nt": "",
    "say": [
     {
      "en": "Louder, please!",
      "zh": "大声一点。",
      "py": "Dàshēng yìdiǎn."
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "(bấm 🔁 Đọc lại)",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Chuyển mục",
    "nt": "",
    "say": [
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Next one!",
      "zh": "下一个！",
      "py": "Xià yí ge!"
     }
    ]
   }
  ],
  "on": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully, then tap the right picture.",
      "zh": "仔细听，然后点一下对的图片。",
      "py": "Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Chờ các con",
    "nt": "",
    "say": [
     {
      "en": "Have you chosen? We'll wait a moment.",
      "zh": "选好了吗？我们再等一等。",
      "py": "Xuǎn hǎo le ma? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's check the answer. Yes!",
      "zh": "我们来看答案。对啦！",
      "py": "Wǒmen lái kàn dá'àn. Duì la!"
     }
    ]
   },
   {
    "lb": "Câu có chữ",
    "nt": "",
    "say": [
     {
      "en": "Look and listen, then choose.",
      "zh": "看一看，听一听，再选。",
      "py": "Kàn yi kàn, tīng yi tīng, zài xuǎn."
     }
    ]
   },
   {
    "lb": "Nhiều bé chưa đúng",
    "nt": "(bấm ↺ Hỏi lại câu này)",
    "say": [
     {
      "en": "That's OK. Let's listen again.",
      "zh": "没关系，我们再听一遍。",
      "py": "Méi guānxi, wǒmen zài tīng yí biàn."
     }
    ]
   },
   {
    "lb": "Bé dùng 1 máy",
    "nt": "",
    "say": [
     {
      "en": "Show me with your fingers: is it one, two or three?",
      "zh": "用手指比一比：是一、二，还是三？",
      "py": "Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?"
     }
    ]
   }
  ],
  "tone": [
   {
    "lb": "Hiện chữ",
    "nt": "",
    "say": [
     {
      "en": "Which way does the plane fly? Listen and look, then choose.",
      "zh": "飞机怎么飞？听一听，看一看，再选一选。",
      "py": "Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn."
     }
    ]
   },
   {
    "lb": "Gợi bốn đường bay",
    "nt": "(tay vẽ theo từng đường)",
    "say": [
     {
      "en": "Fly flat… fly up… dip, then rise… dive down!",
      "zh": "平着飞，往上飞，先下后上，往下冲！",
      "py": "Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!"
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's fly with our little hands!",
      "zh": "我们用小手飞一飞！",
      "py": "Wǒmen yòng xiǎoshǒu fēi yi fēi!"
     },
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     }
    ]
   },
   {
    "lb": "Bay bằng tay",
    "nt": "",
    "say": [
     {
      "en": "Point one finger, count 3, 2, 1, then fly!",
      "zh": "伸出一根手指，三、二、一，开始飞！",
      "py": "Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!"
     }
    ]
   },
   {
    "lb": "Chưa giống",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Let's fly again together.",
      "zh": "没关系，我们一起再飞一次。",
      "py": "Méi guānxi, wǒmen yìqǐ zài fēi yí cì."
     }
    ]
   }
  ],
  "dtc": [
   {
    "lb": "Bước ①",
    "nt": "(nói theo, tiếng Anh trước rồi tiếng Trung)",
    "say": [
     {
      "en": "Listen to the teacher, then read after her.",
      "zh": "听老师读，然后跟着读。",
      "py": "Tīng lǎoshī dú, ránhòu gēnzhe dú."
     }
    ]
   },
   {
    "lb": "Bước ②",
    "nt": "",
    "say": [
     {
      "en": "Listen again, then tap the right picture.",
      "zh": "再听一遍，然后点一下对的图片。",
      "py": "Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Yes! Let's say it together.",
      "zh": "对啦！我们一起说。",
      "py": "Duì la! Wǒmen yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Mời một bạn",
    "nt": "",
    "say": [
     {
      "en": "Who wants to read to the class?",
      "zh": "谁想读给大家听？",
      "py": "Shéi xiǎng dú gěi dàjiā tīng?"
     }
    ]
   }
  ],
  "boss": [
   {
    "lb": "Bắt đầu",
    "nt": "",
    "say": [
     {
      "en": "Look! A giant mole! Let's beat it together!",
      "zh": "看！好大的地鼠！我们一起打它！",
      "py": "Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!"
     }
    ]
   },
   {
    "lb": "Với ba mẹ (tiếng Việt)",
    "nt": "",
    "say": [],
    "vi": "Ba mẹ tắt tiếng Zoom của con giúp cô nhé."
   },
   {
    "lb": "Với các con",
    "nt": "",
    "say": [
     {
      "en": "Listen carefully and choose fast!",
      "zh": "仔细听，快点选！",
      "py": "Zǐxì tīng, kuàidiǎn xuǎn!"
     }
    ]
   },
   {
    "lb": "Chuột nổi giận (sắp thua)",
    "nt": "",
    "say": [
     {
      "en": "Oh no! The mole is angry! Keep going!",
      "zh": "糟糕！地鼠生气了！加油！",
      "py": "Zāogāo! Dìshǔ shēngqì le! Jiāyóu!"
     }
    ]
   },
   {
    "lb": "Búa Vàng (cả lớp bứt phá)",
    "nt": "",
    "say": [
     {
      "en": "Golden hammer! We can win!",
      "zh": "金锤子来啦！我们能赢！",
      "py": "Jīn chuízi lái la! Wǒmen néng yíng!"
     }
    ]
   },
   {
    "lb": "Hết giờ",
    "nt": "",
    "say": [
     {
      "en": "Time's up! We won! Clap your hands!",
      "zh": "时间到了！我们赢啦！拍拍手！",
      "py": "Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!"
     }
    ]
   }
  ],
  "xep": [
   {
    "lb": "Nghe truyện",
    "nt": "",
    "say": [
     {
      "en": "Sit nicely. Let's listen to a story.",
      "zh": "坐好。我们来听故事。",
      "py": "Zuò hǎo. Wǒmen lái tīng gùshi."
     }
    ]
   },
   {
    "lb": "Xếp tranh",
    "nt": "",
    "say": [
     {
      "en": "Put the pictures in order.",
      "zh": "把图片按顺序排好。",
      "py": "Bǎ túpiàn àn shùnxù pái hǎo."
     }
    ]
   },
   {
    "lb": "Chờ",
    "nt": "",
    "say": [
     {
      "en": "Who's finished? We'll wait a moment.",
      "zh": "谁排好了？我们再等一等。",
      "py": "Shéi pái hǎo le? Wǒmen zài děng yi děng."
     }
    ]
   },
   {
    "lb": "Hiện đáp án",
    "nt": "",
    "say": [
     {
      "en": "Let's see if the order is right. Say it with me.",
      "zh": "我们来看看顺序对不对。跟我说。",
      "py": "Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō."
     }
    ]
   },
   {
    "lb": "Sang lượt 2",
    "nt": "",
    "say": [
     {
      "en": "This time, we listen in Chinese.",
      "zh": "这一次，我们听中文。",
      "py": "Zhè yí cì, wǒmen tīng Zhōngwén."
     }
    ]
   }
  ],
  "cn": [
   {
    "lb": "Gọi bạn",
    "nt": "",
    "say": [
     {
      "en": "[name], your turn! Look at the picture and listen.",
      "zh": "[name]，轮到你了！看图片，听一听。",
      "py": "[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng."
     }
    ]
   },
   {
    "lb": "Nêu luật",
    "nt": "",
    "say": [
     {
      "en": "I say English, you say Chinese.",
      "zh": "我说英文，你说中文。",
      "py": "Wǒ shuō Yīngwén, nǐ shuō Zhōngwén."
     }
    ]
   },
   {
    "lb": "Đổi chiều",
    "nt": "",
    "say": [
     {
      "en": "I say Chinese, you say English.",
      "zh": "我说中文，你说英文。",
      "py": "Wǒ shuō Zhōngwén, nǐ shuō Yīngwén."
     }
    ]
   },
   {
    "lb": "Bạn chưa nhớ",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cả lớp",
    "nt": "(bấm 👂 Hiện câu)",
    "say": [
     {
      "en": "Let's listen to the answer together.",
      "zh": "我们一起听答案。",
      "py": "Wǒmen yìqǐ tīng dá'àn."
     }
    ]
   },
   {
    "lb": "Xong lượt",
    "nt": "",
    "say": [
     {
      "en": "Let's clap for [name]!",
      "zh": "我们给[name]拍拍手！",
      "py": "Wǒmen gěi [name] pāipai shǒu!"
     }
    ]
   }
  ],
  "badge": [
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Look at the screen! We got badges!",
      "zh": "看屏幕！我们得到徽章啦！",
      "py": "Kàn píngmù! Wǒmen dédào huīzhāng la!"
     }
    ]
   },
   {
    "lb": "",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     }
    ]
   },
   {
    "lb": "Chào tạm biệt",
    "nt": "",
    "say": [
     {
      "en": "Let's learn Day 21 on the website!",
      "zh": "我们在网站上学习第二十一天的内容吧！",
      "py": "Wǒmen zài wǎngzhàn shang xuéxí dì èrshíyī tiān de nèiróng ba!"
     },
     {
      "en": "Goodbye!",
      "zh": "再见！",
      "py": "Zàijiàn!"
     }
    ]
   }
  ],
  "chung": [
   {
    "lb": "Mời nghe",
    "nt": "",
    "say": [
     {
      "en": "Listen!",
      "zh": "听一听！",
      "py": "Tīng yi tīng!"
     },
     {
      "en": "Listen carefully!",
      "zh": "仔细听！",
      "py": "Zǐxì tīng!"
     }
    ]
   },
   {
    "lb": "Mời nói",
    "nt": "",
    "say": [
     {
      "en": "Say it with me!",
      "zh": "跟我说！",
      "py": "Gēn wǒ shuō!"
     },
     {
      "en": "Your turn!",
      "zh": "轮到你了！",
      "py": "Lúndào nǐ le!"
     }
    ]
   },
   {
    "lb": "Cần nghe lại",
    "nt": "",
    "say": [
     {
      "en": "Again, please!",
      "zh": "请再说一遍。",
      "py": "Qǐng zài shuō yí biàn."
     }
    ]
   },
   {
    "lb": "Bé chưa nói được",
    "nt": "",
    "say": [
     {
      "en": "It's OK. I'll say it with you.",
      "zh": "没关系，我和你一起说。",
      "py": "Méi guānxi, wǒ hé nǐ yìqǐ shuō."
     }
    ]
   },
   {
    "lb": "Cần chờ",
    "nt": "",
    "say": [
     {
      "en": "Wait a moment.",
      "zh": "等一等。",
      "py": "Děng yi děng."
     }
    ]
   }
  ],
  "khen": [
   {
    "lb": "Khi con trả lời đúng",
    "nt": "",
    "say": [
     {
      "en": "Great!",
      "zh": "真棒！",
      "py": "Zhēn bàng!"
     },
     {
      "en": "Well done!",
      "zh": "做得好！",
      "py": "Zuò de hǎo!"
     },
     {
      "en": "Excellent!",
      "zh": "太棒了！",
      "py": "Tài bàng le!"
     },
     {
      "en": "Awesome!",
      "zh": "真厉害！",
      "py": "Zhēn lìhai!"
     },
     {
      "en": "Nice!",
      "zh": "不错！",
      "py": "Búcuò!"
     },
     {
      "en": "That's right!",
      "zh": "对了！",
      "py": "Duì le!"
     },
     {
      "en": "Exactly!",
      "zh": "没错！",
      "py": "Méi cuò!"
     },
     {
      "en": "Perfect!",
      "zh": "全对！",
      "py": "Quán duì!"
     },
     {
      "en": "So smart!",
      "zh": "真聪明！",
      "py": "Zhēn cōngming!"
     }
    ]
   },
   {
    "lb": "Khi con nói, nghe, ngồi tốt",
    "nt": "",
    "say": [
     {
      "en": "You said it so well!",
      "zh": "说得真好！",
      "py": "Shuō de zhēn hǎo!"
     },
     {
      "en": "Loud and clear!",
      "zh": "声音又大又清楚！",
      "py": "Shēngyīn yòu dà yòu qīngchu!"
     },
     {
      "en": "You listened so carefully!",
      "zh": "听得真认真！",
      "py": "Tīng de zhēn rènzhēn!"
     },
     {
      "en": "You're sitting so nicely!",
      "zh": "坐得真好！",
      "py": "Zuò de zhēn hǎo!"
     }
    ]
   },
   {
    "lb": "Khi con chưa đúng, cần cố gắng",
    "nt": "",
    "say": [
     {
      "en": "It's OK. Try again!",
      "zh": "没关系，再试一次！",
      "py": "Méi guānxi, zài shì yí cì!"
     },
     {
      "en": "So close! Try again!",
      "zh": "差一点点，再来一次！",
      "py": "Chà yìdiǎndiǎn, zài lái yí cì!"
     },
     {
      "en": "Keep going!",
      "zh": "加油！",
      "py": "Jiāyóu!"
     },
     {
      "en": "You can do it!",
      "zh": "你可以的！",
      "py": "Nǐ kěyǐ de!"
     },
     {
      "en": "You're working so hard!",
      "zh": "你真努力！",
      "py": "Nǐ zhēn nǔlì!"
     },
     {
      "en": "You're getting better!",
      "zh": "你进步了！",
      "py": "Nǐ jìnbù le!"
     }
    ]
   },
   {
    "lb": "Khen cả lớp",
    "nt": "",
    "say": [
     {
      "en": "Great job, everyone!",
      "zh": "大家真棒！",
      "py": "Dàjiā zhēn bàng!"
     },
     {
      "en": "You worked so well together!",
      "zh": "大家一起做得真好！",
      "py": "Dàjiā yìqǐ zuò de zhēn hǎo!"
     },
     {
      "en": "Clap your hands!",
      "zh": "拍拍手！",
      "py": "Pāipai shǒu!"
     },
     {
      "en": "Give me five!",
      "zh": "来，击掌！",
      "py": "Lái, jīzhǎng!"
     },
     {
      "en": "Thumbs up!",
      "zh": "给你点个赞！",
      "py": "Gěi nǐ diǎn ge zàn!"
     },
     {
      "en": "Thank you, everyone!",
      "zh": "谢谢大家！",
      "py": "Xièxie dàjiā!"
     }
    ]
   },
   {
    "lb": "Khen một bạn",
    "nt": "([name] là tên bé)",
    "say": [
     {
      "en": "[name], you're great!",
      "zh": "[name]，你真棒！",
      "py": "[name], nǐ zhēn bàng!"
     },
     {
      "en": "[name], you did it!",
      "zh": "[name]，你做到了！",
      "py": "[name], nǐ zuòdào le!"
     }
    ]
   }
  ]
 }
};
