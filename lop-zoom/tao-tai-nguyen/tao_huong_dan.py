#!/usr/bin/env python3
"""Sinh lop-zoom/huong-dan.html từ huong-dan.mau.html + ls-c1t1.json + sd-c1t1.json.

Chạy:  node lop-zoom/tao-tai-nguyen/tao_ls_c1t1.js && node lop-zoom/tao-tai-nguyen/tao_sd_c1t1.js
       python3 lop-zoom/tao-tai-nguyen/tao_huong_dan.py
Không sửa tay huong-dan.html: sửa mẫu hoặc tệp này rồi sinh lại.
"""
import html
import json
import os

AQUI = os.path.dirname(os.path.abspath(__file__))
LOP = os.path.dirname(AQUI)
e = html.escape

TEN = {'ls': 'Little Seed', 'sd': 'Seedling'}
VAI = {'ls': 'cô giáo', 'sd': 'cô Lan'}
NGAN = {1: 'ngang', 2: 'lên', 3: 'lượn', 4: 'xuống'}


def doc(f):
    with open(os.path.join(AQUI, f), encoding='utf8') as fh:
        return json.load(fh)


def zh(t):
    return '<b class="zh">%s</b>' % e(t)


def muc(W, k):
    w = W[k]
    return '<b>%s</b> · %s <span class="small">%s</span>' % (e(w['en']), zh(w['zh']), e(w.get('py', '')))


def bay(o):
    s = str(o)
    return ' + '.join(NGAN[int(c)] for c in s) if len(s) == 2 else NGAN[int(s)]


def danh_sach(W, noi, g):
    ks = [x['k'] for x in noi if x['g'] == g]
    return '<ul class="ds">%s</ul>' % ''.join('<li>%s</li>' % muc(W, k) for k in ks)


def tone_tom(T):
    out = []
    for t in T:
        dap = t['o'][t['t'] - 1] if 'o' in t else t['t']
        out.append('%s <span class="small">%s</span> (đáp án: %s)' % (zh(t['c']), e(t['py']), e(bay(dap))))
    return '<ul class="ds">%s</ul>' % ''.join('<li>%s</li>' % x for x in out)


def story(S, title, xep):
    li = []
    for i, s in enumerate(S):
        li.append('<li><b>%s</b> · %s</li>' % (e(s['en']), zh(s['zh'])))
    xs = ''.join('<li>%s: %s → %s</li>' % (e(x['title']), 'tiếng Anh' if x['from'] == 'en' else 'tiếng Trung',
                                           'lời tiếng Trung' if x['to'] == 'zh' else 'lời tiếng Anh') for x in xep)
    return '<p><b>%s</b> (8 cảnh):</p><ol class="ds">%s</ol><p class="small">Hai lượt xếp tranh:</p><ul class="ds">%s</ul>' % (
        e(title), ''.join(li), xs)


def cn_tom(CN):
    out = []
    for c in CN:
        out.append(' / '.join('%s · %s' % (e(x['en']), zh(x['zh'])) for x in c['lines']))
    return '<ol class="ds">%s</ol>' % ''.join('<li>%s</li>' % x for x in out)


def noi_dung(key, D):
    W, noi = D['W'], D['NOI']
    nt = sum(1 for x in noi if x['g'] == 'tu')
    nc = sum(1 for x in noi if x['g'] == 'cum')
    nca = sum(1 for x in noi if x['g'] == 'cau')
    I = D['INTRO']
    cls = 'only-seed' if key == 'ls' else 'only-canopy'
    ten = 'Little Seed' if key == 'ls' else 'Seedling'
    chude = ('Chào hỏi và gia đình, một ngày của Bông' if key == 'ls'
             else 'Chào hỏi ở lớp, cô Lan, ông và Bông, các bộ phận cơ thể')
    return '''<div class="%s">
    <p>Buổi 1 · <b>%s</b> · chủ đề: %s. Mọi từ, câu, tranh, giọng đều lấy từ bài ngày 1–6 của khoá; <b>không có chữ Trung mới</b>.</p>
    <div class="grid g2">
      <div class="card"><h3>Nói theo cô · %d mục</h3>
        <p class="small">%d từ</p>%s
        <p class="small">%d cụm</p>%s
        <p class="small">%d câu</p>%s</div>
      <div class="card"><h3>Máy bay thanh điệu · %d chữ</h3>%s
        <h3 style="margin-top:14px">Chào bạn mới (bạn đóng vai %s)</h3>
        <ul class="ds"><li>Cả lớp: <b>%s</b> / %s → bạn: <b>%s</b> / %s</li>
        <li>Lúc tạm biệt: cả lớp: <b>%s</b> / %s → bạn: <b>%s</b> / %s</li></ul></div>
      <div class="card"><h3>Nghe truyện, xếp tranh</h3>%s</div>
      <div class="card"><h3>Cô nói, con nói tiếng kia · %d lượt mẫu</h3>%s
        <p class="small">Mỗi bạn một tranh; bạn thứ n lấy tranh thứ n (vòng lại khi lớp đông hơn số tranh).</p></div>
    </div>
    <p class="small">Ôn nhanh: %d câu (nghe tiếng Anh, nghe tiếng Trung, nghe và nhìn chữ). Đọc theo cô: %d lượt. Rồng Lửa: %d câu ngẫu nhiên.</p>
  </div>''' % (
        cls, ten, chude,
        len(noi), nt, danh_sach(W, noi, 'tu'), nc, danh_sach(W, noi, 'cum'), nca, danh_sach(W, noi, 'cau'),
        len(D['TONES']), tone_tom(D['TONES']), VAI[key],
        e(I['ask']['en']['t']), zh(I['ask']['zh']['t']), e(I['model']['en']['t']), zh(I['model']['zh']['t']),
        e(I['dad']['ask']['en']['t']), zh(I['dad']['ask']['zh']['t']), e(I['dad']['model']['en']['t']), zh(I['dad']['model']['zh']['t']),
        story(D['STORY'], D['STORY_TITLE'], D['XEP']),
        len(D['CN']), cn_tom(D['CN']),
        len(D['QUIZ']), len(D['DTC']), D['BOSS']['soCau'])


def mach(L, S):
    def hai(a, b):
        return '<span class="only-seed">%s</span><span class="only-canopy">%s</span>' % (a, b)

    def doc_theo(key, D):
        W = D['W']
        s = []
        for q in D['QUIZ']:
            if q['l'] == 'doc':
                s.append(zh(q['chu']))
        return '、'.join(s)

    def tones(D):
        return ' '.join('<span class="zh">%s</span>' % e(t['c']) for t in D['TONES'])

    def dtc(D):
        W = D['W']
        return ', '.join(e(W[x['k']]['en']) for x in D['DTC'])

    ph = []

    # Lời cô nói với các con: tiếng Anh + tiếng Trung (kèm pinyin). Lời nhắc ba mẹ: tiếng Việt.
    # Câu Trung mới đã tra CC-CEDICT/pypinyin, đối chiếu nguồn mở và có người rà độc lập (02/12/2026);
    # xem Project: claude/LoiCo_TiengTrung_ChoDuyet.md. Chữ [name] là tên bé.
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
        'p8a': ('The Fire Dragon is here! Let\'s beat it together!', '火龙来啦！我们一起打败它！', 'Huǒlóng lái la! Wǒmen yìqǐ dǎbài tā!'),
        'p8b': ('Listen carefully and choose fast!', '仔细听，快点选！', 'Zǐxì tīng, kuàidiǎn xuǎn!'),
        'p8c': ('The dragon is angry! Pull it back together!', '火龙生气啦！我们一起拉住它！', 'Huǒlóng shēngqì la! Wǒmen yìqǐ lāzhù tā!'),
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
    }

    def bi(*ids):
        out = ''
        for i in ids:
            en_t, zh_t, py = BI[i]
            out += '<div class="bi"><span class="en">“%s”</span><span class="zh zl">%s</span><span class="py">%s</span></div>' % (e(en_t), e(zh_t), e(py))
        return out

    def cau(ask):
        """Câu mẫu lấy thẳng từ dữ liệu buổi học (Anh + Trung)"""
        return '<div class="bi"><span class="en">“Everyone, say: %s”</span><span class="zh zl">%s</span></div>' % (e(ask['en']['t']), e(ask['zh']['t']))

    ba_me = '<b>Với ba mẹ (tiếng Việt):</b> '
    ban_la = hai(bi('p3a_ls'), bi('p3a_sd'))
    chao = hai(cau(L['INTRO']['ask']), cau(S['INTRO']['ask']))
    tam_biet = hai(bi('p3d') + cau(L['INTRO']['dad']['ask']), bi('p3d') + cau(S['INTRO']['dad']['ask']))

    # Lời cô nói theo từng phần. Nguyên tắc "3 KHÔNG": không chê, không so sánh, không gọi tên bé chưa đúng.
    LOI = {
        '🚪': [bi('p1a'),
               ba_me + '“Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào. Khi cô nói thì con tắt mic nhé, đến lượt con nói cô sẽ mời.”',
               bi('p1b', 'p1c')],
        '🎵': ['<b>Trước bài:</b> ' + bi('p2a'),
               '<b>Trong bài (động tác):</b> <span class="zh">你好</span> — wave · <span class="zh">早上好</span> — raise your hands like the sun · <span class="zh">晚上好</span> — put your hands on your cheeks',
               '<b>Sau bài:</b> ' + bi('p2b') + '<div class="bi"><span class="en">“Hello!”</span><span class="zh zl">你好！</span></div>'],
        '🎡': ['<b>Mở vòng quay</b> (đến lượt bạn được chọn): ' + ban_la,
               '<b>Cả lớp chào:</b> ' + bi('p3b') + chao,
               '<b>Với bạn được chọn</b> (bạn nghe mẫu trên máy mình): ' + bi('p3c'),
               '<b>Lượt tạm biệt:</b> ' + tam_biet,
               '<b>Bạn chưa nhớ:</b> ' + bi('p3e') + '<b>Xong lượt:</b> ' + bi('p3f')],
        '🗣️': ['<b>Mở đầu</b> (nghe tiếng “tách” là đến lượt con): ' + bi('p4a'),
               bi('p4b'),
               '<b>Con nói nhỏ:</b> ' + bi('g7') + '<b>Cần nghe lại</b> (bấm 🔁 Đọc lại): ' + bi('g6'),
               '<b>Mời một bạn:</b> ' + bi('g3') + '<b>Chuyển mục:</b> ' + bi('g5', 'p4c')],
        '⚡': [bi('p5a'),
               '<b>Chờ các con:</b> ' + bi('p5b') + '<b>Hiện đáp án:</b> ' + bi('p5c'),
               '<b>Câu có chữ:</b> ' + bi('p5d'),
               '<b>Nhiều bé chưa đúng</b> (bấm ↺ Hỏi lại câu này): ' + bi('p5e'),
               '<b>Bé dùng 1 máy:</b> ' + bi('p5f')],
        '✈️': ['<b>Hiện chữ:</b> ' + bi('p6a'),
               '<b>Gợi bốn đường bay</b> (tay vẽ theo từng đường): ' + bi('p6b'),
               '<b>Hiện đáp án:</b> ' + bi('p6c', 'g2'),
               '<b>Bay bằng tay:</b> ' + bi('p6d') + '<b>Chưa giống:</b> ' + bi('p6e')],
        '📖': ['<b>Bước ①</b> (nói theo, tiếng Anh trước rồi tiếng Trung): ' + bi('p7a'),
               '<b>Bước ②:</b> ' + bi('p7b'),
               '<b>Hiện đáp án:</b> ' + bi('p7c') + '<b>Mời một bạn:</b> ' + bi('p7d')],
        '🐉': ['<b>Bắt đầu:</b> ' + bi('p8a'),
               ba_me + '“Ba mẹ tắt tiếng Zoom của con giúp cô nhé.”  <b>Với các con:</b> ' + bi('p8b'),
               '<b>Giữa trận:</b> ' + bi('p8c'),
               '<b>Hết giờ:</b> ' + bi('p8d')],
        '🧩': ['<b>Nghe truyện:</b> ' + bi('p9a'),
               '<b>Xếp tranh:</b> ' + bi('p9b') + '<b>Chờ:</b> ' + bi('p9c'),
               '<b>Hiện đáp án:</b> ' + bi('p9d'),
               '<b>Sang lượt 2:</b> ' + bi('p9e')],
        '🔁': ['<b>Gọi bạn:</b> ' + bi('p10a'),
               '<b>Nêu luật:</b> ' + bi('p10b') + '<b>Đổi chiều:</b> ' + bi('p10c'),
               '<b>Bạn chưa nhớ:</b> ' + bi('p3e') + '<b>Cả lớp</b> (bấm 👂 Hiện câu): ' + bi('p10d'),
               '<b>Xong lượt:</b> ' + bi('p3f')],
        '🏅': [bi('p11a'),
               bi('p11b'),
               '<b>Chào tạm biệt:</b> ' + bi('p11c', 'p11d')],
    }

    def phase(ic, ten, phut, rows, extra=''):
        rows = list(rows)
        if ic in LOI:
            rows.append(('🗣 Cô nói', '<ul class="loi">%s</ul>' % ''.join('<li>%s</li>' % x for x in LOI[ic])))
        r = ''.join('<dt>%s</dt><dd>%s</dd>' % (a, b) for a, b in rows)
        ph.append('<div class="phase"><div class="phase-h"><span class="ic">%s</span><h3>%s</h3>%s</div><dl class="rows">%s</dl>%s</div>' % (
            ic, ten, ('<span class="min">phút %s</span>' % phut) if phut else '', r, extra))

    phase('🚪', 'Chờ vào lớp', '', [
        ('Mục tiêu', 'Đón các con vào phòng, kiểm tra tiếng và hình, nhận tên bé.'),
        ('Cô làm', 'Mở màn cô, đọc mã phòng hoặc dán link vào chat Zoom. Các con vào bằng mã, gõ tên con (và tên ba mẹ), chọn bạn đồng hành. Bé nào máy đã chuẩn bị thì tên điền sẵn. Đủ bé thì bấm <span class="pill">▶ Bắt đầu: Hát chào</span>.'),
        ('Lưu ý', 'Nhớ bấm <span class="pill">Bắt đầu chiếu</span> trên màn chiếu và tích "Chia sẻ âm thanh" khi chia sẻ lên Zoom.')])

    phase('🎵', 'Hát chào', '0–2', [
        ('Mục tiêu', 'Khởi động cơ thể, làm quen tiếng Trung bằng bài hát chào.'),
        ('Cô bấm', '<span class="pill">▶ Phát bài hát</span>. Video <b>Hello Song · 你好歌</b> (Little Fox Chinese) phát trên màn chiếu, máy các con hiện lời để hát và làm động tác: 你好 vẫy tay, 早上好 giơ tay như mặt trời mọc, 晚上好 áp hai tay lên má.'),
        ('Sau bài', 'Cô nói: <b>Giỏi quá! Cả lớp cùng chào nhau nào: Hello! <span class="zh">你好！</span></b>')])

    phase('🎡', 'Chào bạn mới · bạn đóng vai ' + hai('cô giáo', 'cô Lan'), '2–5', [
        ('Mục tiêu', 'Mỗi bạn được gọi tên, đứng trước lớp <b>đóng vai ' + hai('cô giáo', 'cô Lan') + '</b>: cả lớp chào, bạn chào lại như cô.'),
        ('Cô bấm', hai('<span class="pill">🎡 Chào cô · tiếng Anh / tiếng Trung</span> hoặc <span class="pill">🎡 Tạm biệt cô · tiếng Anh / tiếng Trung</span>.',
                       '<span class="pill">🎡 Chào buổi sáng · tiếng Anh / tiếng Trung</span> hoặc <span class="pill">🎡 Tạm biệt cô · tiếng Anh / tiếng Trung</span>.') + ' Vòng quay ưu tiên bạn chưa được cô chấm; bấm 🎯 cạnh tên bé để chọn đúng một bạn.'),
        ('Các con làm', hai('Cả lớp nói <b>%s</b> / %s, bạn được chọn trả lời <b>%s</b> / %s. Lượt tạm biệt: <b>%s</b> → <b>%s</b>.' % (
                e(L['INTRO']['ask']['en']['t']), zh(L['INTRO']['ask']['zh']['t']), e(L['INTRO']['model']['en']['t']), zh(L['INTRO']['model']['zh']['t']),
                e(L['INTRO']['dad']['ask']['en']['t']), e(L['INTRO']['dad']['model']['en']['t'])),
                '<b>%s</b> / %s → <b>%s</b> / %s. Lượt tạm biệt: <b>%s</b> → <b>%s</b>.' % (
                e(S['INTRO']['ask']['en']['t']), zh(S['INTRO']['ask']['zh']['t']), e(S['INTRO']['model']['en']['t']), zh(S['INTRO']['model']['zh']['t']),
                e(S['INTRO']['dad']['ask']['en']['t']), e(S['INTRO']['dad']['model']['en']['t'])))),
        ('Cô chấm', 'Cột phải, nút <span class="pill">EN</span> <span class="pill">ZH</span>: bấm 1 lần = ✓ con tự nói, bấm lần 2 = ~ nói cùng cô, bấm lần 3 = bỏ. Bé ngại thì cô nói cùng, không ép.')])

    phase('🗣️', 'Nói theo cô', '5–9', [
        ('Mục tiêu', 'Nói lại cả loạt từ, cụm, câu của 6 ngày bằng miệng trước khi kiểm tra chạm tranh.'),
        ('Nội dung', hai('%d mục: %d từ → %d cụm → %d câu (chi tiết ở mục "Nội dung buổi 1").' % (len(L['NOI']), sum(1 for x in L['NOI'] if x['g'] == 'tu'), sum(1 for x in L['NOI'] if x['g'] == 'cum'), sum(1 for x in L['NOI'] if x['g'] == 'cau')),
                        '%d mục: %d từ → %d cụm → %d câu (từ chào hỏi rồi các bộ phận cơ thể).' % (len(S['NOI']), sum(1 for x in S['NOI'] if x['g'] == 'tu'), sum(1 for x in S['NOI'] if x['g'] == 'cum'), sum(1 for x in S['NOI'] if x['g'] == 'cau')))),
        ('Cách chạy', 'Màn chiếu hiện tranh, đọc tiếng Anh rồi tiếng Trung. Sau mỗi tiếng có tiếng “tách”, chữ “Cả lớp nói theo!” và thanh thời gian: các con nói theo trong khoảng lặng đó.'),
        ('Cô bấm', '<span class="pill">▶ Tự chạy</span> (phím <kbd>Space</kbd>) để web tự sang mục sau, hoặc <span class="pill">Tiếp ▶</span> từng mục; <span class="pill">🔁 Đọc lại</span> khi các con chưa nói kịp. Cô bật mic cho cả lớp nói cùng lúc, hoặc mời 1–2 bạn nói to.')])

    phase('⚡', 'Ôn nhanh', '9–14', [
        ('Mục tiêu', 'Kiểm tra nhanh từ và câu của 6 ngày bằng cả hai tiếng, có số liệu từng bé.'),
        ('Nội dung', '10 câu: nghe tiếng Anh, nghe tiếng Trung, và 2 câu vừa nghe vừa nhìn chữ ' + hai(doc_theo('ls', L), doc_theo('sd', S)) + ' (chữ hiện kèm giọng đọc, con không phải tự đọc chữ). Mỗi câu 3 tranh, con chạm 1 tranh.'),
        ('Cô bấm', 'Chờ các con chọn (màn cô hiện "N/6 bạn đã chọn") → <span class="pill">👁 Hiện đáp án</span> (<kbd>Space</kbd>) → <span class="pill">Câu tiếp ▶</span> (<kbd>→</kbd>). Nhiều bé chưa đúng: <span class="pill">↺ Hỏi lại câu này</span>.'),
        ('Cô chấm', 'Tự động: đúng/chưa và thời gian phản hồi. Bé 1 máy giơ 1-2-3 ngón tay, cô bấm hộ số tranh ở cột phải.')],
        extra='<figure style="max-width:760px"><img src="huong-dan-anh/cham-tu-dong.webp" alt="Màn cô trong phần Ôn nhanh: mỗi bé có trạng thái đã chọn và nút bấm hộ" loading="lazy"><figcaption>Ảnh minh hoạ giao diện: cột Các bé có ✓ đúng / ○ chưa đúng / … chưa chọn, kèm số giây; nút 1-2-3 để bấm hộ.</figcaption></figure>')

    phase('✈️', 'Máy bay thanh điệu', '14–19', [
        ('Mục tiêu', 'Nghe ra và nói đúng thanh điệu tiếng Trung của các từ đã học.'),
        ('Nội dung', hai('%d chữ: %s. Phần lớn là từ hai chữ nên con chọn 1 trong 4 <b>đường bay hai chặng</b> (ví dụ "lượn + ngang" cho lǎoshī); các lựa chọn sai chỉ khác đáp án ở một chữ.' % (len(L['TONES']), tones(L)),
                        '%d chữ: %s (头, 腿 là chữ đơn: 4 đường bay một chặng; các từ còn lại là hai chặng).' % (len(S['TONES']), tones(S)))),
        ('Pinyin', 'Pinyin <b>có dấu thanh</b> (ví dụ lǎoshī) luôn hiện trên màn bé và màn chiếu, ngay từ khi hiện chữ, để con không bị rối; con nghe, nhìn dấu rồi chọn đường bay.'),
        ('Bay bằng tay', 'Trên máy bé có nút <span class="pill">✋ Bay bằng tay</span>: con giơ ngón trỏ trước camera, đếm 3-2-1, nghe “tách” thì bay tay theo thanh. Máy vẽ lại đường tay và chọn đường bay giống nhất. Lần đầu ba mẹ bấm đồng ý dùng camera; hình chỉ xử lý trên máy, không ghi, không gửi. Cô tắt bằng ô <i>✋ Cho các con bay bằng tay</i>.'),
        ('Cô bấm', 'Hiện đáp án → màn chiếu hiện pinyin và máy bay bay mẫu; cô hô <b>"Cả lớp đưa tay bay theo, nói theo nhé!"</b> → Câu tiếp.'),
        ('Cô chấm', 'Từng bé ở cột phải khi con nói: <span class="pill">Chuẩn</span> <span class="pill">Gần</span> <span class="pill">Luyện</span>. Bé 1 máy: bấm hộ số đường bay 1–4.')],
        extra='<figure style="max-width:640px"><img src="huong-dan-anh/thanh-dieu.webp" alt="Màn chiếu thanh điệu: chữ, pinyin và đường bay hai chặng" loading="lazy"><figcaption>Ảnh minh hoạ giao diện: sau khi hiện đáp án, máy bay bay mẫu.</figcaption></figure>')

    phase('📖', 'Đọc theo cô', '19–28', [
        ('Mục tiêu', 'Nghe cô đọc, nói theo, rồi nghe lại bằng một tiếng và chọn tranh: hiểu nghĩa chứ không chỉ lặp lại.'),
        ('Nội dung', '8 lượt, mỗi lượt hai bước: ' + hai(dtc(L), dtc(S)) + '.'),
        ('Mỗi lượt', '① Cô Hươu đọc tiếng Anh rồi tiếng Trung, cả lớp nói theo. ② Bấm <span class="pill">👉 Cho các con chọn tranh</span>: cô Hươu đọc lại bằng một tiếng (xen kẽ Anh / Trung), các con chạm 1 trong 3 tranh → <span class="pill">👁 Hiện đáp án</span> → <span class="pill">Lượt tiếp ▶</span>.'),
        ('Cô chấm', 'Tự động; bé nói tốt ở bước ① cô bấm 🎤.')])

    phase('🐉', 'Cả lớp đấu Rồng Lửa', '28–31', [
        ('Mục tiêu', 'Vận động mạnh, ngắn; cả lớp cùng thắng, không xếp hạng ai.'),
        ('Nội dung', hai('Rồng Lửa làm lẫn lộn lời chào của Bông: %d câu ngẫu nhiên, nghe tiếng Anh hoặc tiếng Trung, từ các từ (mẹ, ba, mèo con, chó con, cô giáo, xin chào, tạm biệt) và 7 câu chào của ngày 1–5, thêm 4 câu vừa nghe vừa nhìn chữ <b class="zh">爸爸 妈妈 老师 小猫</b>.' % L['BOSS']['soCau'],
                         'Rồng Lửa làm rối lời chào ở trường và các bộ phận cơ thể: %d câu ngẫu nhiên, nghe tiếng Anh hoặc tiếng Trung, từ các bộ phận cơ thể (đầu, mắt, mũi, miệng, tai, tóc, ngón tay, vai, đầu gối, bàn chân, chân tay, ngón chân), lời chào (Hello, kids! · sorry · good morning), thêm 4 câu vừa nghe vừa nhìn chữ <b class="zh">头 耳朵 腿 脚</b>.' % S['BOSS']['soCau'])),
        ('Cô bấm', 'Chọn thời gian (mặc định 2 phút) → bấm <b>Tắt tiếng tất cả</b> trên Zoom → <span class="pill">⚔️ Bắt đầu trận đấu</span>. Các con tự trả lời câu ngẫu nhiên trên máy mình, mỗi câu đúng +1 ⚡. Giữa trận rồng nổi giận, các con tiếp sức kéo lại; hết giờ cả lớp thắng.'),
        ('Bé 1 máy', 'Con trả lời trên Zoom, cô bấm <span class="pill">⚡ +1</span> cạnh tên con.')])

    phase('🧩', 'Nghe truyện, xếp tranh', '31–35', [
        ('Nội dung', hai('Truyện <b>%s</b> chia đôi. Lượt 1: nghe tiếng Anh, xếp tranh có lời tiếng Trung (cảnh 1–4). Lượt 2: nghe tiếng Trung, xếp tranh có lời tiếng Anh (cảnh 5–8).' % e(L['STORY_TITLE']),
                         'Truyện <b>%s</b> chia đôi. Lượt 1: nghe tiếng Anh về cô Lan (chào cô, xin lỗi, tạm biệt), xếp tranh có lời tiếng Trung. Lượt 2: nghe tiếng Trung về Bông và ông xem biểu diễn (các bộ phận cơ thể), xếp tranh có lời tiếng Anh.' % e(S['STORY_TITLE']))),
        ('Cô bấm', 'Phát 4 cảnh (<span class="pill">Cảnh tiếp ▶</span>) → <span class="pill">🧩 Cho các con xếp tranh</span> → chờ "N bạn đã xếp xong" → <span class="pill">👁 Hiện đáp án</span> → đọc từng cảnh bằng tiếng kia, cả lớp nói theo → sang lượt 2.'),
        ('Cô chấm', 'Tự động: đúng cả 4 / số vị trí đúng. Bé 1 máy nói thứ tự trên Zoom, cô bấm <span class="pill">Đúng</span> / <span class="pill">Chưa</span>.')])

    phase('🔁', 'Cô nói, con nói tiếng kia', '35–38', [
        ('Mục tiêu', 'Mỗi bạn một lượt nói trước cả lớp; chuyển ngữ từ tiếng này sang tiếng kia.'),
        ('Cách chơi', 'Mỗi bạn một tranh và 2–3 câu mẫu (xem mục "Nội dung buổi 1"); với Little Seed, ba bạn đầu luyện chào cô, chào cả lớp, chào bạn. Cô Hươu nói câu bằng một tiếng trên màn chiếu, bạn nói lại bằng tiếng kia. Bạn nói chưa được: cô nói cùng, không dừng lại sửa.'),
        ('Cô bấm', '<span class="pill">👂 Hiện câu</span> để nghe mẫu của tiếng kia; <span class="pill">⇄ Đổi chiều</span> nếu lượt đó khó; chấm <span class="pill">Tự nói</span> / <span class="pill">Nói cùng cô</span> / <span class="pill">Chưa</span> cho từng câu → Câu tiếp / Bạn tiếp.')])

    phase('🏅', 'Huy hiệu Khởi hành', '38–40', [
        ('Cô làm', 'Màn chiếu vinh danh từng bạn theo thứ tự trong lớp (không xếp hạng): ảnh, danh hiệu theo việc con làm nhiều nhất, số sao; rồi huy hiệu cả nhóm và thanh năng lượng đầy. Cô khen cả nhóm, chào tạm biệt, nhắc các con vào web cuộc thi học ngày 7 tiếp theo.'),
        ('Sau đó', 'Cô bấm <span class="pill">📤 Gửi về Sheet &amp; cộng sao vào web cuộc thi</span> (xem mục "Sau buổi"). Sao chỉ vào ví sao của con sau khi cô bấm Gửi.')])

    chung = ('<div class="card"><h3>🗣 Câu cô dùng suốt buổi</h3><div class="grid g2">'
             '<ul class="loi"><li><b>Mời nghe:</b> ' + bi('g1', 'g12') + '</li><li><b>Mời nói:</b> ' + bi('g2', 'g3') + '</li><li><b>Cần nghe lại:</b> ' + bi('g6') + '</li></ul>'
             '<ul class="loi"><li><b>Khen:</b> ' + bi('g4', 'g5', 'g11') + '</li><li><b>Bé chưa nói được:</b> ' + bi('p3e') + '</li><li><b>Cần chờ:</b> ' + bi('g9') + '</li></ul></div>'
             '<p class="small">Lời cô nói với các con dùng tiếng Anh và tiếng Trung (có pinyin); chỉ lời nhắc ba mẹ (loa, mic, tiếng Zoom) dùng tiếng Việt. Không chê, không so sánh, không gọi tên bé chưa đúng.</p></div>')

    return '''<section id="mach">
  <h2>⏱ Mạch 40 phút</h2>
  <p>Bấm lần lượt các phần ở cột trái màn cô. Đồng hồ chạy từ lúc bắt đầu phần đầu tiên và chuyển đỏ khi quá giờ của phần. Mỗi câu thường là: <b>các con chọn → Hiện đáp án → Câu tiếp</b>. Hai khoá chạy cùng một mạch 11 phần, chỉ khác nội dung.</p>
  <div class="lv-switch" role="tablist" aria-label="Chọn khoá"><button data-lv="seed" class="on">🌱 Little Seed</button><button data-lv="canopy">🌳 Seedling</button></div>
  %s
  %s
</section>''' % (chung, '\n  '.join(ph))


def main():
    L, S = doc('ls-c1t1.json'), doc('sd-c1t1.json')
    tpl = open(os.path.join(AQUI, 'huong-dan.mau.html'), encoding='utf8').read()
    nd = '''<section id="noi-dung">
  <h2>📚 Nội dung buổi 1</h2>
  <p>Hai khoá dùng chung một mạch, nhưng nội dung khác nhau. Chọn khoá để xem đúng từ, câu và tranh sẽ gặp.</p>
  <div class="lv-switch" role="tablist" aria-label="Chọn khoá"><button data-lv="seed" class="on">🌱 Little Seed</button><button data-lv="canopy">🌳 Seedling</button></div>
  %s
  %s
</section>''' % (noi_dung('ls', L), noi_dung('sd', S))
    out = tpl.replace('{{NOI_DUNG}}', nd).replace('{{MACH}}', mach(L, S))
    assert '{{' not in out
    # nút chuyển khoá: một nút dùng chung cho mọi thanh .lv-switch (script ở cuối mẫu bắt theo class)
    dest = os.path.join(LOP, 'huong-dan.html')
    open(dest, 'w', encoding='utf8').write(out)
    print('đã ghi', dest, len(out), 'byte')


if __name__ == '__main__':
    main()
