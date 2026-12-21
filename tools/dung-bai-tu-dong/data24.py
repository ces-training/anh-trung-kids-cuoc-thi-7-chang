from mk import run
S=[(20.61,22.29,3,'老鼠洞！','A mouse hole!','Hang chuột!',['老鼠','洞']),
(22.92,26.17,3,'我们把堡垒盖到洞上了。','We built the fort over the hole.','Chúng mình xây pháo đài lên trên cái hang rồi.',['我们','把堡垒','盖到','洞上了']),
(30.18,32.46,4,'乐乐捂住他的耳朵。','Lele covers his ears.','Lạc Lạc bịt tai lại.',['乐乐','捂住','他的','耳朵']),
(40.18,42.97,5,'多多拿出了她的球。','Duoduo takes out her ball.','Đa Đa lấy quả bóng của mình ra.',['多多','拿出了','她的','球']),
(43.28,47.34,5,'她用球堵住了洞口。','She blocks the hole with the ball.','Cô ấy dùng bóng chặn miệng hang.',['她','用球','堵住了','洞口']),
(51.25,54.13,6,'现在，我们听不到老鼠叫了！','Now we can’t hear the mouse!','Giờ chúng mình không nghe thấy chuột kêu nữa!',['现在','我们','听不到','老鼠叫了']),
(66.69,70.30,7,'莎莎接住了球。','Sasha catches the ball.','Sa Sa bắt được quả bóng.',['莎莎','接住了','球']),
(90.64,93.29,9,'这次，乐乐接住了它。','This time, Lele catches it.','Lần này, Lạc Lạc bắt được nó.',['这次','乐乐','接住了','它']),
(131.90,134.63,13,'乐乐把球放在洞口。','Lele puts the ball at the hole.','Lạc Lạc đặt quả bóng ở miệng hang.',['乐乐','把球','放在','洞口'])]
W=[(0,0,1,'mouse','con chuột'),(0,1,2,'hole','cái hang'),(3,3,4,'ball','quả bóng'),(2,3,4,'ear','cái tai'),(4,3,4,'hole opening','miệng hang')]
P=[(1,2,4,'built over the hole','xây lên trên hang'),(2,1,4,'cover his ears','bịt tai'),(4,2,4,'blocked the hole','chặn miệng hang'),(5,2,4,'can’t hear the mouse','không nghe thấy chuột'),(6,1,3,'caught the ball','bắt được bóng')]
run(24,'Bịch!',S,W,P)
