from mk import run
S=[(14.13,16.87,3,'老鼠们跳进他们的洞里。','The mice jump into their hole.','Những chú chuột nhảy vào hang.',['老鼠们','跳进','他们的','洞里']),
(23.13,24.68,4,'莎莎点了点头。','Shasha nods.','Sa Sa gật đầu.',['莎莎','点了','点头']),
(25.34,27.47,4,'我们去别的地方吧。','Let us go somewhere else.','Mình đi chỗ khác đi.',['我们','去','别的','地方吧']),
(64.38,65.76,7,'好棒的声音！','What a great sound!','Âm thanh hay quá!',['好棒的','声音']),
(86.95,88.35,9,'对不起！','Sorry!','Xin lỗi!',['对','不起']),
(90.45,93.50,9,'可是，蜥蜴们已经不见了。','But the lizards were gone.','Nhưng những con thằn lằn đã biến mất.',['可是','蜥蜴们','已经','不见了']),
(107.23,109.19,11,'乐乐还在堆塔。','Lele is still stacking the tower.','Lạc Lạc vẫn đang xếp tháp.',['乐乐','还在','堆塔']),
(111.63,113.01,11,'嘿，乐乐。','Hey, Lele.','Này, Lạc Lạc.',['嘿','乐乐']),
(115.26,117.28,11,'我们在演奏音乐。','We are playing music.','Chúng mình đang chơi nhạc.',['我们','在','演奏','音乐'])]
W=[(0,3,4,'hole','cái hang'),(3,1,2,'sound','âm thanh'),(5,1,2,'lizards','thằn lằn'),(8,3,4,'music','âm nhạc'),(1,2,3,'nod','gật đầu')]
P=[(0,1,2,'jump into','nhảy vào'),(2,2,4,'somewhere else','chỗ khác'),(5,3,4,'were gone','đã biến mất'),(6,2,3,'stack the tower','xếp tháp'),(8,2,4,'play music','chơi nhạc')]
run(31,'Những âm thanh khác nhau',S,W,P)
