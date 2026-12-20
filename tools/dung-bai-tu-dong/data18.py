from mk import run
S=[(31.74,33.65,4,'多多叹了一口气。','Duoduo sighs.','Đa Đa thở dài.',['多多','叹了','一口气']),
(38.26,40.43,5,'我也被淋湿了。','I got wet too.','Mình cũng bị ướt rồi.',['我也','被淋湿了']),
(44.32,45.58,5,'这感觉真好。','It feels so good.','Cảm giác thật dễ chịu.',['这感觉','真好']),
(47.30,51.00,5,'今天太热了。','It is too hot today.','Hôm nay nóng quá.',['今天','太','热了']),
(51.91,53.26,6,'涂涂站了起来。','Tutu stands up.','Đồ Đồ đứng dậy.',['涂涂','站了起来']),
(62.88,64.26,7,'我也要游泳！','I want to swim too!','Mình cũng muốn bơi!',['我也','要','游泳']),
(109.70,113.01,10,'她伸手想抓石头。','She reaches out to grab the stone.','Cô ấy đưa tay định lấy hòn đá.',['她','伸手','想抓','石头']),
(113.21,116.20,11,'突然，有一条鱼游过。','Suddenly, a fish swims by.','Bỗng có một con cá bơi qua.',['突然','有一条','鱼','游过']),
(118.36,121.44,11,'多多跟着它潜入了水里。','Duoduo follows it and dives into the water.','Đa Đa đuổi theo nó và lặn xuống nước.',['多多','跟着它','潜入了','水里'])]
W=[(6,3,4,'stone','hòn đá'),(7,2,3,'fish','con cá'),(5,2,3,'swim','bơi'),(8,3,4,'in the water','trong nước'),(3,2,3,'hot','nóng')]
P=[(0,1,3,'sighed','thở dài'),(1,1,2,'got wet','bị ướt'),(4,1,2,'stood up','đứng dậy'),(6,2,4,'wants to grab','định lấy'),(8,2,4,'dived into the water','lặn xuống nước')]
run(18,'Bơi lội',S,W,P)
