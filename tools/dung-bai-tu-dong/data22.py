from mk import run
S=[(19.45,22.69,3,'你的吼叫声毁了我们的堡垒！','Your roar ruined our fort!','Tiếng gầm của cậu làm hỏng pháo đài của chúng mình rồi!',['你的','吼叫声','毁了','我们的','堡垒']),
(29.87,31.61,4,'大家捡起了树枝。','Everyone picks up branches.','Mọi người nhặt cành cây lên.',['大家','捡起了','树枝']),
(34.41,36.65,5,'涂涂开始堆树枝。','Tutu starts to pile up branches.','Đồ Đồ bắt đầu chất cành cây.',['涂涂','开始','堆','树枝']),
(48.01,49.54,5,'我在盖屋顶。','I am building the roof.','Mình đang làm mái nhà.',['我在','盖','屋顶']),
(54.00,56.27,6,'涂涂看了看那个屋顶。','Tutu looks at the roof.','Đồ Đồ nhìn cái mái nhà.',['涂涂','看了看','那个','屋顶']),
(61.58,63.11,7,'多多皱起了眉头。','Duoduo frowns.','Đa Đa cau mày.',['多多','皱起了','眉头']),
(81.08,83.30,9,'乐乐咬着嘴唇。','Lele bites his lip.','Lạc Lạc cắn môi.',['乐乐','咬着','嘴唇']),
(85.79,89.08,9,'这可能确实太低了。','Maybe it really is too low.','Có lẽ nó đúng là thấp quá thật.',['这可能','确实','太低了']),
(92.76,94.76,10,'那你们自己盖吧！','Then build it yourselves!','Vậy các cậu tự xây đi!',['那你们','自己','盖吧'])]
W=[(0,4,5,'fort','pháo đài'),(1,2,3,'branches','cành cây'),(3,2,3,'roof','mái nhà'),(6,2,3,'lips','đôi môi'),(7,2,3,'too low','thấp quá')]
P=[(0,2,5,'ruined our fort','làm hỏng pháo đài của chúng mình'),(1,1,3,'pick up branches','nhặt cành cây'),(2,2,4,'pile up branches','chất cành cây'),(6,1,3,'bites his lip','cắn môi'),(8,1,3,'build it yourselves','tự xây đi')]
run(22,'Đa Đa giận dỗi',S,W,P)
