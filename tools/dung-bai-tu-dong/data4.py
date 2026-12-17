from mk import run
S=[(33.28,37.31,5,'多多叹了一口气。','Duoduo sighs.','Đa Đa thở dài.',['多多','叹了','一口气']),
(66.11,68.46,6,'我要砍倒这棵树。','I will chop down this tree.','Mình sẽ chặt đổ cái cây này.',['我要','砍倒','这棵树']),
(70.63,72.70,6,'涂涂咽了一口口水。','Tutu gulps.','Đồ Đồ nuốt nước bọt.',['涂涂','咽了','一口口水']),
(73.95,75.07,7,'我来帮忙！','I will help!','Để mình giúp!',['我来','帮忙']),
(76.23,78.51,7,'有一只恐龙跑了过来。','A dinosaur runs over.','Có một chú khủng long chạy tới.',['有一只','恐龙','跑了过来']),
(107.51,108.59,10,'谢谢你！','Thank you!','Cảm ơn cậu!',['谢谢你']),
(111.44,113.11,10,'我叫莎莎。','My name is Sasha.','Mình tên là Sa Sa.',['我叫','莎莎']),
(117.41,120.27,11,'这是乐乐和多多。','This is Lele and Duoduo.','Đây là Lạc Lạc và Đa Đa.',['这是','乐乐','和','多多']),
(139.25,140.93,13,'这真好玩儿。','This is so much fun.','Vui quá đi.',['这真','好玩儿'])]
W=[(6,1,2,'Sasha','Sa Sa'),(3,1,2,'help','giúp đỡ'),(4,1,2,'dinosaur','khủng long'),(5,0,1,'thank you','cảm ơn'),(8,1,2,'fun','vui')]
P=[(0,1,3,'sighed','thở dài'),(1,1,3,'chop down this tree','chặt đổ cái cây này'),(2,1,3,'gulped','nuốt nước bọt'),(4,2,3,'ran over','chạy tới'),(7,1,4,'Lele and Duoduo','Lạc Lạc và Đa Đa')]
run(4,'Bạn mới',S,W,P)
