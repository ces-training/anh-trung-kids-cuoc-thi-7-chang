from mk import run
S=[(28.33,29.79,3,'他在堆石塔。','He is stacking a stone tower.','Cậu ấy đang xếp tháp đá.',['他','在','堆','石塔']),
(49.18,52.69,5,'石塔倒了。','The stone tower fell.','Tháp đá đổ rồi.',['石塔','倒了']),
(63.38,65.49,6,'你想玩儿游戏吗？','Do you want to play a game?','Cậu có muốn chơi trò chơi không?',['你','想','玩儿','游戏','吗']),
(69.79,71.26,7,'我很忙。','I am busy.','Mình đang bận.',['我','很','忙']),
(79.19,81.00,8,'莎莎走来走去。','Shasha walks back and forth.','Sa Sa đi đi lại lại.',['莎莎','走来','走去']),
(89.40,92.13,9,'莎莎捡起两个豆荚。','Shasha picks up two pods.','Sa Sa nhặt hai quả đậu.',['莎莎','捡起','两个','豆荚']),
(92.90,94.94,9,'莎莎摇了摇豆荚。','Shasha shakes the pods.','Sa Sa lắc lắc quả đậu.',['莎莎','摇了摇','豆荚']),
(102.27,104.01,10,'我喜欢这个声音！','I like this sound!','Mình thích âm thanh này!',['我','喜欢','这个','声音']),
(113.69,115.17,12,'乐乐不开心了。','Lele is unhappy.','Lạc Lạc không vui rồi.',['乐乐','不开心','了'])]
W=[(0,3,4,'stone tower','tháp đá'),(2,3,4,'game','trò chơi'),(5,3,4,'pod','quả đậu'),(7,3,4,'sound','âm thanh'),(1,1,2,'fell','đổ'),]
P=[(0,2,4,'stack a stone tower','xếp tháp đá'),(3,1,3,'very busy','rất bận'),(4,1,3,'walk back and forth','đi đi lại lại'),(5,1,4,'picked up two pods','nhặt hai quả đậu'),(6,1,3,'shook the pods','lắc quả đậu')]
run(29,'Tháp đá',S,W,P)
