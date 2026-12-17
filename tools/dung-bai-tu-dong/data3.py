from mk import run
S=[(10.21,14.12,3,'乐乐抬起头。','Lele looks up.','Lạc Lạc ngẩng đầu lên.',['乐乐','抬起头']),
(16.58,19.47,3,'一只恐龙正在揉腿。','A dinosaur is rubbing her leg.','Một chú khủng long đang xoa chân.',['一只恐龙','正在','揉腿']),
(19.71,21.83,3,'她有一张尖嘴。','She has a pointy beak.','Cô ấy có một chiếc mỏ nhọn.',['她有','一张','尖嘴']),
(24.92,26.80,3,'她还有一个包。','She also has a bag.','Cô ấy còn có một cái túi.',['她还有','一个','包']),
(36.87,38.56,5,'乐乐站了起来。','Lele stands up.','Lạc Lạc đứng dậy.',['乐乐','站了起来']),
(47.48,49.22,5,'我很友好！','I am friendly!','Mình rất thân thiện!',['我','很','友好']),
(54.96,57.89,5,'他的尾巴卡住了。','His tail is stuck.','Cái đuôi của cậu ấy bị kẹt rồi.',['他的','尾巴','卡住了']),
(71.08,72.33,6,'我叫多多。','My name is Duoduo.','Mình tên là Đa Đa.',['我叫','多多']),
(60.17,61.94,6,'他跑回涂涂身边。','He runs back to Tutu.','Cậu chạy về bên cạnh Đồ Đồ.',['他','跑回','涂涂','身边'])]
W=[(2,2,3,'beak','cái mỏ'),(3,2,3,'bag','cái túi'),(5,2,3,'friendly','thân thiện'),(6,1,2,'tail','cái đuôi'),(7,1,2,'Duoduo','Đa Đa')]
P=[(1,2,3,'rub her leg','xoa chân'),(4,1,2,'stood up','đứng dậy'),(6,2,3,'got stuck','bị kẹt'),(2,1,3,'a pointy beak','một chiếc mỏ nhọn'),(8,1,4,'ran back to Tutu','chạy về bên Đồ Đồ')]
run(3,'Thêm người giúp',S,W,P)
