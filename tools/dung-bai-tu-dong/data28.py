from mk import run
S=[(28.65,31.37,4,'乐乐听见吃东西的声音。','Lele hears the sound of eating.','Lạc Lạc nghe thấy tiếng ăn.',['乐乐','听见','吃东西的','声音']),
(48.38,51.70,6,'朋友们发现了莓果。','The friends find berries.','Các bạn tìm thấy quả mọng.',['朋友们','发现了','莓果']),
(78.93,81.68,8,'多多四处看了看。','Duoduo looks around.','Đa Đa nhìn quanh.',['多多','四处','看了看']),
(97.63,101.31,10,'涂涂停了下来。','Tutu stops.','Đồ Đồ dừng lại.',['涂涂','停了','下来']),
(105.77,107.04,11,'你没生病！','You are not sick!','Cậu đâu có ốm!',['你','没','生病']),
(109.15,111.08,11,'你骗了我们！','You tricked us!','Cậu lừa bọn mình!',['你','骗了','我们']),
(122.44,124.34,12,'你们也想吃莓果吗？','Do you want to eat berries too?','Các cậu cũng muốn ăn quả mọng không?',['你们','也想','吃','莓果吗']),
(136.13,139.77,13,'四个朋友吃了莓果。','The four friends eat berries.','Bốn người bạn ăn quả mọng.',['四个','朋友','吃了','莓果']),
(144.93,146.92,13,'涂涂吃了太多。','Tutu ate too many.','Đồ Đồ ăn quá nhiều.',['涂涂','吃了','太多'])]
W=[(0,3,4,'sound','âm thanh'),(1,2,3,'berries','quả mọng'),(7,1,2,'friend','bạn'),(4,2,3,'sick','ốm'),(5,2,3,'us','chúng mình')]
P=[(1,1,3,'found berries','tìm thấy quả mọng'),(2,1,3,'looked around','nhìn quanh'),(7,2,4,'ate berries','ăn quả mọng'),(8,1,3,'ate too much','ăn quá nhiều'),(3,1,3,'stopped','dừng lại')]
run(28,'Ăn quá nhiều quả mọng',S,W,P)
