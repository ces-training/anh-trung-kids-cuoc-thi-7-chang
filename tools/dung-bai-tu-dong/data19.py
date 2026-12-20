from mk import run
S=[(39.60,41.80,5,'大家沿着小溪跑。','Everyone runs along the stream.','Mọi người chạy dọc theo con suối.',['大家','沿着','小溪','跑']),
(45.53,49.17,5,'莎莎想要抓住多多。','Sasha wants to catch Duoduo.','Sa Sa muốn nắm lấy Đa Đa.',['莎莎','想要抓住','多多']),
(57.48,59.45,6,'我看到了一个木头。','I see a log.','Mình thấy một khúc gỗ.',['我看到了','一个','木头']),
(61.69,63.94,6,'木头横跨在小溪上。','The log lies across the stream.','Khúc gỗ nằm vắt ngang con suối.',['木头','横跨在','小溪','上']),
(65.29,66.41,6,'我们快过去吧！','Let’s hurry over!','Chúng mình mau qua đó đi!',['我们','快','过去吧']),
(90.60,91.78,8,'我来抓住她！','I will catch her!','Để mình giữ cậu ấy lại!',['我来','抓住','她']),
(94.29,96.15,9,'涂涂放下他的尾巴。','Tutu lowers his tail.','Đồ Đồ hạ đuôi xuống.',['涂涂','放下','他的','尾巴']),
(97.84,99.48,9,'抓住我的尾巴！','Hold my tail!','Nắm lấy đuôi mình!',['抓住','我的','尾巴']),
(106.74,109.10,11,'多多撞到了涂涂的尾巴。','Duoduo bumps into Tutu’s tail.','Đa Đa đụng vào đuôi của Đồ Đồ.',['多多','撞到了','涂涂的','尾巴'])]
W=[(2,2,3,'log','khúc gỗ'),(3,2,3,'stream','con suối'),(6,3,4,'tail','cái đuôi'),(7,0,1,'hold','nắm'),(1,2,3,'Duoduo','Đa Đa')]
P=[(0,1,4,'run along the stream','chạy dọc con suối'),(1,1,2,'wants to catch','muốn nắm lấy'),(3,1,4,'lies across the stream','nằm vắt ngang con suối'),(4,1,3,'hurry over','mau qua đó'),(8,1,4,'bump into Tutu’s tail','đụng vào đuôi Đồ Đồ')]
run(19,'Khúc gỗ',S,W,P)
