from mk import run
G=['每个坑里','都是','不同的','颜色','这个山洞真奇怪']
S=[(17.98,22.39,3,'大家在山洞里。','Everyone is in the cave.','Mọi người đang ở trong hang.',['大家在','山洞','里']),
(28.25,31.98,3,'他看到了一些小坑。','He sees some small holes.','Cậu thấy một vài cái hố nhỏ.',['他看到了','一些','小坑']),
(32.34,37.40,4,'乐乐仔细看着其中一个小坑。','Lele looks closely at one of the holes.','Lạc Lạc nhìn kỹ một trong những cái hố.',['乐乐','仔细看着','其中','一个小坑']),
(41.21,43.56,4,'我看到了红色油漆！','I see red paint!','Mình thấy sơn màu đỏ!',['我看到了','红色','油漆']),
(57.57,64.98,6,'每个坑里都是不同的颜色！','Every hole has a different color!','Mỗi cái hố có một màu khác nhau!',G,(0,4)),
(57.57,64.98,7,'这个山洞真奇怪。','This cave is so strange.','Cái hang này lạ thật.',G,(4,5)),
(67.18,68.84,7,'我们画画吧！','Let’s paint!','Chúng mình vẽ tranh đi!',['我们','画画','吧']),
(94.39,97.52,10,'乐乐画了一只大霸王龙。','Lele paints a big T. rex.','Lạc Lạc vẽ một chú khủng long bạo chúa to.',['乐乐','画了','一只大','霸王龙']),
(106.31,107.60,11,'让我看看！','Let me see!','Cho mình xem với!',['让我','看看'])]
W=[(0,1,2,'cave','cái hang'),(3,2,3,'paint','sơn'),(3,1,2,'red','màu đỏ'),(6,1,2,'paint a picture','vẽ tranh'),(7,3,4,'T. rex','khủng long bạo chúa')]
P=[(1,1,3,'some small holes','vài cái hố nhỏ'),(2,2,4,'one of the holes','một trong những cái hố'),(4,2,4,'different colors','những màu khác nhau'),(7,1,4,'painted a big T. rex','vẽ một chú khủng long bạo chúa to'),(8,0,2,'let me see','cho mình xem')]
run(14,'Cái hang',S,W,P)
