from mk import run
G=['朋友们来郊游了','他们坐在','一条小溪旁']
S=[(17.39,20.23,3,'我喜欢吃东西！','I love to eat!','Mình thích ăn lắm!',['我','喜欢','吃东西']),
(20.39,30.12,4,'他们坐在一条小溪旁。','They sit by a stream.','Họ ngồi bên một dòng suối nhỏ.',G,(1,3)),
(34.86,37.34,5,'多多皱起了眉头。','Duoduo frowns.','Đa Đa cau mày.',['多多','皱起了','眉头']),
(37.94,40.70,5,'要是有更多的食物就好了。','I wish there were more food.','Giá mà có thêm đồ ăn thì tốt quá.',['要是有','更多的','食物','就好了']),
(61.35,64.16,6,'他们开始玩儿游戏。','They start to play a game.','Họ bắt đầu chơi trò chơi.',['他们','开始','玩儿','游戏']),
(70.77,73.55,7,'今天真热。','It is so hot today.','Hôm nay nóng thật.',['今天','真热']),
(76.05,81.13,8,'乐乐把脚伸进了小溪里。','Lele puts his feet into the stream.','Lạc Lạc thò chân xuống suối.',['乐乐','把脚','伸进了','小溪','里']),
(81.74,84.75,8,'我们去游泳吧！','Let’s go swimming!','Chúng mình đi bơi đi!',['我们','去','游泳','吧']),
(123.10,125.95,12,'乐乐跳进了水里。','Lele jumps into the water.','Lạc Lạc nhảy xuống nước.',['乐乐','跳进了','水','里'])]
W=[(3,2,3,'food','đồ ăn'),(6,3,4,'stream','dòng suối'),(7,2,3,'swim','bơi'),(5,1,2,'hot','nóng'),(8,2,3,'water','nước')]
P=[(3,1,3,'more food','thêm đồ ăn'),(4,2,4,'play a game','chơi trò chơi'),(6,2,5,'put into the stream','thò xuống suối'),(7,1,3,'go swimming','đi bơi'),(8,1,4,'jumped into the water','nhảy xuống nước')]
run(17,'Đi dã ngoại',S,W,P)
