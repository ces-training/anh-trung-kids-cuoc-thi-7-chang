"""Lời cô nói với các bé: tiếng Anh + tiếng Trung (kèm pinyin). Nguồn chung cho:
  - lop-zoom/huong-dan.html (tao_huong_dan.py)
  - lop-zoom/lz-loi-co.js  (màn cô co.html, có nút chọn Anh / Trung / Cả hai)
Câu Trung mới đã tra CC-CEDICT/pypinyin, đối chiếu nguồn mở và có người rà độc lập (02/12/2026);
xem Project: claude/LoiCo_TiengTrung_ChoDuyet.md. Chữ [name] là tên bé. Lời nhắc ba mẹ giữ tiếng Việt."""

BI = {
    'g1': ('Listen!', '听一听！', 'Tīng yi tīng!'),
    'g2': ('Say it with me!', '跟我说！', 'Gēn wǒ shuō!'),
    'g3': ('Your turn!', '轮到你了！', 'Lúndào nǐ le!'),
    'g4': ('Great!', '真棒！', 'Zhēn bàng!'),
    'g5': ('Well done!', '做得好！', 'Zuò de hǎo!'),
    'g6': ('Again, please!', '请再说一遍。', 'Qǐng zài shuō yí biàn.'),
    'g7': ('Louder, please!', '大声一点。', 'Dàshēng yìdiǎn.'),
    'g8': ('It\'s OK.', '没关系。', 'Méi guānxi.'),
    'g9': ('Wait a moment.', '等一等。', 'Děng yi děng.'),
    'g10': ('Let\'s say it together.', '我们一起说。', 'Wǒmen yìqǐ shuō.'),
    'g11': ('Clap your hands!', '拍拍手！', 'Pāipai shǒu!'),
    'g12': ('Listen carefully!', '仔细听！', 'Zǐxì tīng!'),
    'p1a': ('Hello, everyone! Can you hear me? Wave to me!', '大家好！你们听得见我吗？向我挥挥手！', 'Dàjiā hǎo! Nǐmen tīng de jiàn wǒ ma? Xiàng wǒ huīhui shǒu!'),
    'p1b': ('Let\'s wait for the other kids.', '我们再等一等其他小朋友吧。', 'Wǒmen zài děng yi děng qítā xiǎopéngyǒu ba.'),
    'p1c': ('Let\'s wave to each other!', '我们互相挥挥手！', 'Wǒmen hùxiāng huīhui shǒu!'),
    'p2a': ('Stand up! Let\'s sing and move!', '站起来！我们一起唱歌，做动作！', 'Zhàn qǐlai! Wǒmen yìqǐ chànggē, zuò dòngzuò!'),
    'p2b': ('Great! Let\'s say hello to each other!', '真棒！我们互相问好吧！', 'Zhēn bàng! Wǒmen hùxiāng wènhǎo ba!'),
    'p3a_ls': ('Now [name] is our little teacher!', '现在[name]来当小老师！', 'Xiànzài [name] lái dāng xiǎo lǎoshī!'),
    'p3a_sd': ('Now [name] is Mrs Lan!', '现在[name]来当Lan老师！', 'Xiànzài [name] lái dāng Lan lǎoshī!'),
    # ---- Buổi Chặng 2 · Zoom 1 (08/12/2026): chỉ đổi vai và số ngày, ghép từ mẫu câu đã duyệt ([name]，轮到你了！ = g3 + tên; 来当 như Lan老师; 第七天 → 第二十一天)
    'p3a_ls_c2': ('[name], your turn!', '[name]，轮到你了！', '[name], lúndào nǐ le!'),
    'p3a_sd_c2': ('Now [name] is Xiaomei!', '现在[name]来当Xiaomei！', 'Xiànzài [name] lái dāng Xiaomei!'),
    'p11c_c2': ('Let\'s learn Day 21 on the website!', '我们在网站上学习第二十一天的内容吧！', 'Wǒmen zài wǎngzhàn shang xuéxí dì èrshíyī tiān de nèiróng ba!'),
    # ---- Buổi Chặng 1 · Zoom 2 (12–13/12/2026): ngày kế tiếp là Ngày 13 (ghép từ số đã duyệt: 第二十一天 → 第十三天)
    'p11c_13': ('Let\'s learn Day 13 on the website!', '我们在网站上学习第十三天的内容吧！', 'Wǒmen zài wǎngzhàn shang xuéxí dì shísān tiān de nèiróng ba!'),
    'p3b': ('Everyone, say hello!', '大家一起打招呼！', 'Dàjiā yìqǐ dǎ zhāohu!'),
    'p3c': ('Listen, then say it to everyone.', '听一听，再跟大家说。', 'Tīng yi tīng, zài gēn dàjiā shuō.'),
    'p3d': ('Now let\'s say goodbye.', '现在我们说再见。', 'Xiànzài wǒmen shuō zàijiàn.'),
    'p3e': ('It\'s OK. I\'ll say it with you.', '没关系，我和你一起说。', 'Méi guānxi, wǒ hé nǐ yìqǐ shuō.'),
    'p3f': ('Let\'s clap for [name]!', '我们给[name]拍拍手！', 'Wǒmen gěi [name] pāipai shǒu!'),
    'p4a': ('I say first, then you say it after me.', '我先说，你们跟着说。', 'Wǒ xiān shuō, nǐmen gēnzhe shuō.'),
    'p4b': ('Say it together!', '大家一起说！', 'Dàjiā yìqǐ shuō!'),
    'p4c': ('Next one!', '下一个！', 'Xià yí ge!'),
    'p5a': ('Listen carefully, then tap the right picture.', '仔细听，然后点一下对的图片。', 'Zǐxì tīng, ránhòu diǎn yíxià duì de túpiàn.'),
    'p5b': ('Have you chosen? We\'ll wait a moment.', '选好了吗？我们再等一等。', 'Xuǎn hǎo le ma? Wǒmen zài děng yi děng.'),
    'p5c': ('Let\'s check the answer. Yes!', '我们来看答案。对啦！', 'Wǒmen lái kàn dá\'àn. Duì la!'),
    'p5d': ('Look and listen, then choose.', '看一看，听一听，再选。', 'Kàn yi kàn, tīng yi tīng, zài xuǎn.'),
    'p5e': ('That\'s OK. Let\'s listen again.', '没关系，我们再听一遍。', 'Méi guānxi, wǒmen zài tīng yí biàn.'),
    'p5f': ('Show me with your fingers: is it one, two or three?', '用手指比一比：是一、二，还是三？', 'Yòng shǒuzhǐ bǐ yi bǐ: shì yī, èr, háishi sān?'),
    'p6a': ('Which way does the plane fly? Listen and look, then choose.', '飞机怎么飞？听一听，看一看，再选一选。', 'Fēijī zěnme fēi? Tīng yi tīng, kàn yi kàn, zài xuǎn yi xuǎn.'),
    'p6b': ('Fly flat… fly up… dip, then rise… dive down!', '平着飞，往上飞，先下后上，往下冲！', 'Píngzhe fēi, wǎng shàng fēi, xiān xià hòu shàng, wǎng xià chōng!'),
    'p6c': ('Let\'s fly with our little hands!', '我们用小手飞一飞！', 'Wǒmen yòng xiǎoshǒu fēi yi fēi!'),
    'p6d': ('Point one finger, count 3, 2, 1, then fly!', '伸出一根手指，三、二、一，开始飞！', 'Shēnchū yì gēn shǒuzhǐ, sān, èr, yī, kāishǐ fēi!'),
    'p6e': ('It\'s OK. Let\'s fly again together.', '没关系，我们一起再飞一次。', 'Méi guānxi, wǒmen yìqǐ zài fēi yí cì.'),
    'p7a': ('Listen to the teacher, then read after her.', '听老师读，然后跟着读。', 'Tīng lǎoshī dú, ránhòu gēnzhe dú.'),
    'p7b': ('Listen again, then tap the right picture.', '再听一遍，然后点一下对的图片。', 'Zài tīng yí biàn, ránhòu diǎn yíxià duì de túpiàn.'),
    'p7c': ('Yes! Let\'s say it together.', '对啦！我们一起说。', 'Duì la! Wǒmen yìqǐ shuō.'),
    'p7d': ('Who wants to read to the class?', '谁想读给大家听？', 'Shéi xiǎng dú gěi dàjiā tīng?'),
    'p8a': ('Look! A giant mole! Let\'s beat it together!', '看！好大的地鼠！我们一起打它！', 'Kàn! Hǎo dà de dìshǔ! Wǒmen yìqǐ dǎ tā!'),
    'p8b': ('Listen carefully and choose fast!', '仔细听，快点选！', 'Zǐxì tīng, kuàidiǎn xuǎn!'),
    'p8c': ('Oh no! The mole is angry! Keep going!', '糟糕！地鼠生气了！加油！', 'Zāogāo! Dìshǔ shēngqì le! Jiāyóu!'),
    'p8e': ('Golden hammer! We can win!', '金锤子来啦！我们能赢！', 'Jīn chuízi lái la! Wǒmen néng yíng!'),
    'p8d': ('Time\'s up! We won! Clap your hands!', '时间到了！我们赢啦！拍拍手！', 'Shíjiān dào le! Wǒmen yíng la! Pāipai shǒu!'),
    'p9a': ('Sit nicely. Let\'s listen to a story.', '坐好。我们来听故事。', 'Zuò hǎo. Wǒmen lái tīng gùshi.'),
    'p9b': ('Put the pictures in order.', '把图片按顺序排好。', 'Bǎ túpiàn àn shùnxù pái hǎo.'),
    'p9c': ('Who\'s finished? We\'ll wait a moment.', '谁排好了？我们再等一等。', 'Shéi pái hǎo le? Wǒmen zài děng yi děng.'),
    'p9d': ('Let\'s see if the order is right. Say it with me.', '我们来看看顺序对不对。跟我说。', 'Wǒmen lái kànkan shùnxù duì bu duì. Gēn wǒ shuō.'),
    'p9e': ('This time, we listen in Chinese.', '这一次，我们听中文。', 'Zhè yí cì, wǒmen tīng Zhōngwén.'),
    'p10a': ('[name], your turn! Look at the picture and listen.', '[name]，轮到你了！看图片，听一听。', '[name], lúndào nǐ le! Kàn túpiàn, tīng yi tīng.'),
    'p10b': ('I say English, you say Chinese.', '我说英文，你说中文。', 'Wǒ shuō Yīngwén, nǐ shuō Zhōngwén.'),
    'p10c': ('I say Chinese, you say English.', '我说中文，你说英文。', 'Wǒ shuō Zhōngwén, nǐ shuō Yīngwén.'),
    'p10d': ('Let\'s listen to the answer together.', '我们一起听答案。', 'Wǒmen yìqǐ tīng dá\'àn.'),
    'p11a': ('Look at the screen! We got badges!', '看屏幕！我们得到徽章啦！', 'Kàn píngmù! Wǒmen dédào huīzhāng la!'),
    'p11b': ('Great job, everyone!', '大家真棒！', 'Dàjiā zhēn bàng!'),
    'p11c': ('Let\'s learn Day 7 on the website!', '我们在网站上学习第七天的内容吧！', 'Wǒmen zài wǎngzhàn shang xuéxí dì qī tiān de nèiróng ba!'),
    'p11d': ('Goodbye!', '再见！', 'Zàijiàn!'),
    # ---- Lời khen (02/12/2026): tra CC-CEDICT/pypinyin, nguồn ChineseClass101, một người rà độc lập; xem Project: claude/LoiCo_TiengTrung_ChoDuyet.md
    'k_excellent': ('Excellent!', '太棒了！', 'Tài bàng le!'),
    'k_awesome': ('Awesome!', '真厉害！', 'Zhēn lìhai!'),
    'k_nice': ('Nice!', '不错！', 'Búcuò!'),
    'k_right': ('That\'s right!', '对了！', 'Duì le!'),
    'k_exactly': ('Exactly!', '没错！', 'Méi cuò!'),
    'k_perfect': ('Perfect!', '全对！', 'Quán duì!'),
    'k_smart': ('So smart!', '真聪明！', 'Zhēn cōngming!'),
    'k_said': ('You said it so well!', '说得真好！', 'Shuō de zhēn hǎo!'),
    'k_loud': ('Loud and clear!', '声音又大又清楚！', 'Shēngyīn yòu dà yòu qīngchu!'),
    'k_listen': ('You listened so carefully!', '听得真认真！', 'Tīng de zhēn rènzhēn!'),
    'k_sit': ('You\'re sitting so nicely!', '坐得真好！', 'Zuò de zhēn hǎo!'),
    'k_again1': ('It\'s OK. Try again!', '没关系，再试一次！', 'Méi guānxi, zài shì yí cì!'),
    'k_again2': ('So close! Try again!', '差一点点，再来一次！', 'Chà yìdiǎndiǎn, zài lái yí cì!'),
    'k_keep': ('Keep going!', '加油！', 'Jiāyóu!'),
    'k_can': ('You can do it!', '你可以的！', 'Nǐ kěyǐ de!'),
    'k_hard': ('You\'re working so hard!', '你真努力！', 'Nǐ zhēn nǔlì!'),
    'k_better': ('You\'re getting better!', '你进步了！', 'Nǐ jìnbù le!'),
    'k_team': ('You worked so well together!', '大家一起做得真好！', 'Dàjiā yìqǐ zuò de zhēn hǎo!'),
    'k_five': ('Give me five!', '来，击掌！', 'Lái, jīzhǎng!'),
    'k_thumb': ('Thumbs up!', '给你点个赞！', 'Gěi nǐ diǎn ge zàn!'),
    'k_thanks': ('Thank you, everyone!', '谢谢大家！', 'Xièxie dàjiā!'),
    'k_n1': ('[name], you\'re great!', '[name]，你真棒！', '[name], nǐ zhēn bàng!'),
    'k_n2': ('[name], you did it!', '[name]，你做到了！', '[name], nǐ zuòdào le!'),
}

PHASE_ID = {'🚪': 'cho', '🎵': 'hat', '🎡': 'intro', '🗣️': 'noi', '⚡': 'on', '✈️': 'tone', '📖': 'dtc', '🔨': 'boss', '🧩': 'xep', '🔁': 'cn', '🏅': 'badge'}

BA_ME_CHO = 'Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời.'
BA_ME_BOSS = 'Ba mẹ tắt tiếng Zoom của con giúp cô nhé.'

# pinyin các câu chào lấy từ dữ liệu buổi học (dữ liệu không có pinyin)
PY_CHAO = {
    '老师，你好！': 'Lǎoshī, nǐ hǎo!', '老师，再见！': 'Lǎoshī, zàijiàn!',
    'Lan老师，早上好！': 'Lan lǎoshī, zǎoshang hǎo!', 'Lan老师再见！': 'Lan lǎoshī zàijiàn!',
    # Chặng 2 · Zoom 1: câu hỏi của cả lớp, lấy từ bài ngày 15–20
    '你叫什么名字？': 'Nǐ jiào shénme míngzi?', 'Bông，你几岁？': 'Bông, nǐ jǐ suì?',
    '你好，Xiaomei！你几岁？': 'Nǐ hǎo, Xiaomei! Nǐ jǐ suì?', '她是谁？': 'Tā shì shéi?',
    # Chặng 1 · Zoom 2: lấy từ bài ngày 10 và 12 (Little Seed)
    '你好！你叫什么名字？': 'Nǐ hǎo! Nǐ jiào shénme míngzi?', '我们数一数！一、二、三！': 'Wǒmen shǔ yi shǔ! Yī, èr, sān!',
}


def say(i):
    en, zh, py = BI[i]
    return {'en': en, 'zh': zh, 'py': py}


def build(key, D, c2=False, p11c=None):
    """Trả {mã phần: [mục]}; mục = {lb, nt, say:[{en,zh,py}], vi}. 'chung' là các câu dùng suốt buổi; 'khen' là bộ lời khen.
    c2=True: buổi có phần Chào bạn mới là hỏi – đáp (INTRO.chao = False) thay vì chào – chào lại (Chặng 2 · Zoom 1, Chặng 1 · Zoom 2).
    p11c: mã lời kết buổi (mặc định p11c_c2 khi c2, ngược lại p11c = Ngày 7)."""
    I = D['INTRO']
    hoi = c2 and I.get('chao') is False

    def chao(ask):
        zh = ask['zh']['t']
        assert zh in PY_CHAO, 'thiếu pinyin cho câu chào: ' + zh
        if hoi and ask['en']['t'].rstrip().endswith('?'):
            return {'en': 'Everyone, ask: ' + ask['en']['t'], 'zh': '大家一起问：' + zh, 'py': 'Dàjiā yìqǐ wèn: ' + PY_CHAO[zh]}
        return {'en': 'Everyone, say: ' + ask['en']['t'], 'zh': '大家一起说：' + zh, 'py': 'Dàjiā yìqǐ shuō: ' + PY_CHAO[zh]}

    out = {}

    def add(p, lb='', ids=(), nt='', vi=None, extra=None):
        it = {'lb': lb, 'nt': nt, 'say': [say(i) for i in ids] + ([extra] if extra else [])}
        if vi:
            it['vi'] = vi
        out.setdefault(p, []).append(it)

    def chao_it(ask):
        return chao(ask)

    add('cho', '', ['p1a'])
    add('cho', 'Với ba mẹ (tiếng Việt)', vi=BA_ME_CHO)
    add('cho', '', ['p1b', 'p1c'])
    add('hat', 'Trước bài', ['p2a'])
    add('hat', 'Sau bài', ['p2b'], extra={'en': 'Hello!', 'zh': '你好！', 'py': 'Nǐ hǎo!'})
    add('intro', 'Mở vòng quay', ['p3a_' + key + ('_c2' if c2 else '')], nt='(đến lượt bạn được chọn)')
    if hoi:
        add('intro', 'Cả lớp · ' + I['lb'][0], [], extra=chao(I['ask']))
    else:
        add('intro', 'Cả lớp chào', ['p3b'], extra=chao(I['ask']))
    add('intro', 'Với bạn được chọn', ['p3c'], nt='(bạn nghe mẫu trên máy mình)')
    if hoi:
        add('intro', 'Lượt thứ hai · ' + I['lb'][1], [], extra=chao(I['dad']['ask']))
    else:
        add('intro', 'Lượt tạm biệt', ['p3d'], extra=chao(I['dad']['ask']))
    add('intro', 'Bạn chưa nhớ', ['p3e'])
    add('intro', 'Xong lượt', ['p3f'])
    add('noi', 'Mở đầu', ['p4a'], nt='(nghe tiếng “tách” là đến lượt con)')
    add('noi', '', ['p4b'])
    add('noi', 'Con nói nhỏ', ['g7'])
    add('noi', 'Cần nghe lại', ['g6'], nt='(bấm 🔁 Đọc lại)')
    add('noi', 'Mời một bạn', ['g3'])
    add('noi', 'Chuyển mục', ['g5', 'p4c'])
    add('on', '', ['p5a'])
    add('on', 'Chờ các con', ['p5b'])
    add('on', 'Hiện đáp án', ['p5c'])
    add('on', 'Câu có chữ', ['p5d'])
    add('on', 'Nhiều bé chưa đúng', ['p5e'], nt='(bấm ↺ Hỏi lại câu này)')
    add('on', 'Bé dùng 1 máy', ['p5f'])
    add('tone', 'Hiện chữ', ['p6a'])
    add('tone', 'Gợi bốn đường bay', ['p6b'], nt='(tay vẽ theo từng đường)')
    add('tone', 'Hiện đáp án', ['p6c', 'g2'])
    add('tone', 'Bay bằng tay', ['p6d'])
    add('tone', 'Chưa giống', ['p6e'])
    add('dtc', 'Bước ①', ['p7a'], nt='(nói theo, tiếng Anh trước rồi tiếng Trung)')
    add('dtc', 'Bước ②', ['p7b'])
    add('dtc', 'Hiện đáp án', ['p7c'])
    add('dtc', 'Mời một bạn', ['p7d'])
    add('boss', 'Bắt đầu', ['p8a'])
    add('boss', 'Với ba mẹ (tiếng Việt)', vi=BA_ME_BOSS)
    add('boss', 'Với các con', ['p8b'])
    add('boss', 'Chuột nổi giận (sắp thua)', ['p8c'])
    add('boss', 'Búa Vàng (cả lớp bứt phá)', ['p8e'])
    add('boss', 'Hết giờ', ['p8d'])
    add('xep', 'Nghe truyện', ['p9a'])
    add('xep', 'Xếp tranh', ['p9b'])
    add('xep', 'Chờ', ['p9c'])
    add('xep', 'Hiện đáp án', ['p9d'])
    add('xep', 'Sang lượt 2', ['p9e'])
    add('cn', 'Gọi bạn', ['p10a'])
    add('cn', 'Nêu luật', ['p10b'])
    add('cn', 'Đổi chiều', ['p10c'])
    add('cn', 'Bạn chưa nhớ', ['p3e'])
    add('cn', 'Cả lớp', ['p10d'], nt='(bấm 👂 Hiện câu)')
    add('cn', 'Xong lượt', ['p3f'])
    add('badge', '', ['p11a'])
    add('badge', '', ['p11b'])
    add('badge', 'Chào tạm biệt', [p11c or ('p11c_c2' if c2 else 'p11c'), 'p11d'])
    add('chung', 'Mời nghe', ['g1', 'g12'])
    add('chung', 'Mời nói', ['g2', 'g3'])
    add('chung', 'Cần nghe lại', ['g6'])
    add('chung', 'Bé chưa nói được', ['p3e'])
    add('chung', 'Cần chờ', ['g9'])
    # 'khen': bộ lời khen, hiện ở mọi phần của màn cô và thành thẻ riêng ở trang hướng dẫn
    add('khen', 'Khi con trả lời đúng', ['g4', 'g5', 'k_excellent', 'k_awesome', 'k_nice', 'k_right', 'k_exactly', 'k_perfect', 'k_smart'])
    add('khen', 'Khi con nói, nghe, ngồi tốt', ['k_said', 'k_loud', 'k_listen', 'k_sit'])
    add('khen', 'Khi con chưa đúng, cần cố gắng', ['k_again1', 'k_again2', 'k_keep', 'k_can', 'k_hard', 'k_better'])
    add('khen', 'Khen cả lớp', ['p11b', 'k_team', 'g11', 'k_five', 'k_thumb', 'k_thanks'])
    add('khen', 'Khen một bạn', ['k_n1', 'k_n2'], nt='([name] là tên bé)')
    return out
