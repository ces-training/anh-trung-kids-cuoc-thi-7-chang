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

    ten_be = '<i>[tên bé]</i>'
    vai = hai('cô giáo', 'cô Lan')
    cau_chao = hai('<b>%s</b>' % e(L['INTRO']['ask']['en']['t']), '<b>%s</b>' % e(S['INTRO']['ask']['en']['t']))
    cau_tam_biet = hai('<b>%s</b>' % e(L['INTRO']['dad']['ask']['en']['t']), '<b>%s</b>' % e(S['INTRO']['dad']['ask']['en']['t']))

    # Lời cô nói với các con ở từng phần (tiếng Việt, ngắn, theo "3 KHÔNG": không ép, không chê, không so sánh)
    LOI = {
        '🚪': ['“Chào các con! Con nghe thấy cô không? Con vẫy tay cho cô xem nào.”',
               '“Ba mẹ giúp con bật loa nhé. Máy thứ hai mở trang lớp, con gõ tên con vào.”',
               '“Khi cô nói thì con tắt mic nhé. Đến lượt con nói, cô sẽ mời.”',
               '“Mình chờ thêm các bạn một chút. Cả lớp vẫy tay chào nhau nào!”'],
        '🎵': ['Trước bài: “Cả lớp đứng lên nào! Cô hát, con làm động tác theo cô nhé.”',
               'Trong bài: “<b class="zh">你好</b> — vẫy tay! <b class="zh">早上好</b> — giơ tay như mặt trời mọc! <b class="zh">晚上好</b> — áp hai tay lên má!”',
               'Sau bài: “Giỏi quá! Cả lớp cùng chào nhau nào: Hello! <b class="zh">你好！</b>”'],
        '🎡': ['Mở vòng quay: “Bây giờ có một bạn làm ' + vai + '! Cô quay vòng quay nhé… Đến lượt bạn ' + ten_be + '!”',
               'Cả lớp chào: “Cả lớp chào ' + vai + ' nào: ' + cau_chao + '”',
               'Với bạn được chọn: “' + ten_be + ' ơi, con nghe mẫu trên máy con rồi chào lại cả lớp nhé.”',
               'Lúc tạm biệt: “Bây giờ là lúc tạm biệt nhé. Cả lớp nói: ' + cau_tam_biet + '”',
               'Bạn chưa nhớ: “Không sao, cô nói cùng con nhé.” Xong lượt: “Cả lớp vỗ tay cho bạn ' + ten_be + ' nào!”'],
        '🗣️': ['“Cô đọc trước, con nói theo. Nghe tiếng “tách” là đến lượt con nhé!”',
               '“Cả lớp cùng nói nào!”',
               'Con nói nhỏ: “Nói to hơn một chút nào, cô chưa nghe thấy!”  Cần nghe lại: “Một lần nữa nhé.” (bấm 🔁 Đọc lại)',
               'Mời một bạn: “Bạn ' + ten_be + ' nói cho cả lớp nghe nhé.”  Chuyển mục: “Giỏi lắm! Mình sang từ tiếp theo.”'],
        '⚡': ['“Nghe kỹ nhé, rồi chạm vào tranh đúng.”',
               'Chờ các con: “Con chọn xong thì chờ cô một chút nhé.”  Hiện đáp án: “Cả lớp cùng xem đáp án nào… Đúng rồi!”',
               'Câu có chữ: “Câu này con vừa nghe vừa nhìn chữ. Con không cần đọc chữ, cứ nghe rồi chọn tranh nhé.”',
               'Nhiều bé chưa đúng: “Không sao, mình nghe lại một lần nữa nhé.” (bấm ↺ Hỏi lại câu này)',
               'Bé dùng 1 máy: “Con giơ 1, 2 hoặc 3 ngón tay cho cô: tranh số mấy?”'],
        '✈️': ['Hiện chữ: “Chữ này bay theo đường nào? Con nghe, nhìn dấu trên chữ rồi chọn đường bay nhé.”',
               'Gợi bốn đường bay: “Bay ngang… bay lên… lượn xuống rồi lên… lao xuống!” (tay vẽ theo từng đường)',
               'Hiện đáp án: “Cả lớp đưa tay bay theo, nói theo nhé!”',
               'Bay bằng tay: “Con giơ ngón trỏ lên, đếm 3-2-1, nghe “tách” thì bay nhé.”  Chưa giống: “Không sao, mình bay lại cùng cô.”'],
        '📖': ['Bước ①: “Nghe cô Hươu đọc, con đọc theo nhé: tiếng Anh trước, rồi tiếng Trung.”',
               'Bước ②: “Bây giờ cô Hươu đọc lại một lần nữa. Con nghe rồi chạm vào tranh đúng nào.”',
               'Hiện đáp án: “Đúng rồi! Cả lớp nói lại cùng cô nào.”  Mời một bạn: “Bạn nào muốn đọc cho cả lớp nghe?”'],
        '🐉': ['Bắt đầu: “Rồng Lửa đến rồi! Cả lớp cùng đánh bại rồng nào!”',
               '“Ba mẹ tắt tiếng Zoom của con giúp cô. Con nghe thật kỹ, chạm tranh đúng thật nhanh!”',
               'Giữa trận: “Rồng nổi giận rồi! Cả lớp tiếp sức kéo rồng lại nào!”',
               'Hết giờ: “Hết giờ! Cả lớp thắng rồng rồi, vỗ tay nào!”'],
        '🧩': ['Nghe truyện: “Cả lớp ngồi yên nghe truyện nhé.”',
               'Xếp tranh: “Bây giờ con xếp các tranh theo đúng thứ tự câu chuyện nhé.”  Chờ: “Ai xếp xong rồi? Cô chờ thêm một chút.”',
               'Hiện đáp án: “Mình xem thứ tự đúng nào. Cảnh 1… cả lớp nói theo cô.”',
               'Sang lượt 2: “Lần này con nghe tiếng Trung, tranh có lời tiếng Anh nhé.”'],
        '🔁': ['Gọi bạn: “' + ten_be + ' ơi, đến lượt con! Nhìn tranh, nghe cô nói nhé.”',
               'Nêu luật chơi: “Cô nói tiếng Anh, con nói tiếng Trung.” Đổi chiều: “Lần này cô nói tiếng Trung, con nói tiếng Anh nhé.”',
               'Bạn chưa nhớ: “Không sao, cô nói cùng con.”  Cả lớp giúp bạn: “Cả lớp nghe đáp án nào.” (bấm 👂 Hiện câu)',
               'Xong lượt: “Cả lớp vỗ tay cho bạn ' + ten_be + ' nào!”'],
        '🏅': ['“Cả lớp nhìn màn hình nào: hôm nay mình có những huy hiệu gì?”',
               '“Hôm nay cả lớp giỏi lắm! Cô khen cả nhóm!”',
               'Chào tạm biệt: “Các con vào web cuộc thi học ngày 7 nhé. Goodbye! <b class="zh">再见！</b>”'],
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

    return '''<section id="mach">
  <h2>⏱ Mạch 40 phút</h2>
  <p>Bấm lần lượt các phần ở cột trái màn cô. Đồng hồ chạy từ lúc bắt đầu phần đầu tiên và chuyển đỏ khi quá giờ của phần. Mỗi câu thường là: <b>các con chọn → Hiện đáp án → Câu tiếp</b>. Hai khoá chạy cùng một mạch 11 phần, chỉ khác nội dung.</p>
  <div class="lv-switch" role="tablist" aria-label="Chọn khoá"><button data-lv="seed" class="on">🌱 Little Seed</button><button data-lv="canopy">🌳 Seedling</button></div>
  <div class="card"><h3>🗣 Câu cô dùng suốt buổi</h3>
    <div class="grid g2">
      <ul class="loi"><li><b>Mời nghe:</b> “Nghe nhé!” · “Nghe kỹ nào!”</li><li><b>Mời nói:</b> “Con nói theo cô nhé.” · “Đến lượt con!”</li><li><b>Cần nghe lại:</b> “Một lần nữa nhé.”</li></ul>
      <ul class="loi"><li><b>Khen:</b> “Giỏi quá!” · “Hay lắm!” · “Cả lớp vỗ tay nào!”</li><li><b>Bé chưa nói được:</b> “Không sao, cô nói cùng con.”</li><li><b>Cần chờ:</b> “Cô chờ con một chút nhé.”</li></ul>
    </div>
    <p class="small">Có thể xen câu tiếng Anh quen tai: Listen! · Say it with me! · Your turn! · Well done! · Again! Không chê, không so sánh, không gọi tên bé chưa đúng.</p></div>
  %s
</section>''' % '\n  '.join(ph)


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
