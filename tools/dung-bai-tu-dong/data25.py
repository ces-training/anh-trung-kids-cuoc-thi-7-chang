from mk import run
S=[(18.59,20.99,3,'涂涂走过了田野。','Tutu walks across the field.','Đồ Đồ đi qua cánh đồng.',['涂涂','走过了','田野']),
(24.07,26.78,3,'他吃了一些草。','He eats some grass.','Cậu ăn một ít cỏ.',['他吃了','一些','草']),
(32.50,35.21,4,'涂涂走过了几棵树。','Tutu walks past some trees.','Đồ Đồ đi qua vài cái cây.',['涂涂','走过了','几棵树']),
(38.35,41.75,4,'他吃了一些树叶。','He eats some leaves.','Cậu ăn một ít lá cây.',['他吃了','一些','树叶']),
(47.67,52.59,5,'然后，涂涂发现了很多莓果。','Then, Tutu finds lots of berries.','Rồi Đồ Đồ thấy thật nhiều quả mọng.',['然后','涂涂发现了','很多','莓果']),
(60.73,63.38,6,'那些莓果看起来很甜！','Those berries look so sweet!','Những quả mọng đó trông ngọt quá!',['那些莓果','看起来','很甜']),
(77.95,83.83,7,'涂涂吃了更多的莓果。','Tutu eats even more berries.','Đồ Đồ ăn thêm nhiều quả mọng.',['涂涂','吃了','更多的','莓果']),
(104.40,109.00,9,'他们会吃掉所有的莓果。','They will eat all the berries.','Họ sẽ ăn hết tất cả quả mọng.',['他们','会吃掉','所有的','莓果']),
(139.91,141.70,12,'涂涂躺在地上。','Tutu lies on the ground.','Đồ Đồ nằm trên mặt đất.',['涂涂','躺在','地上'])]
W=[(0,2,3,'field','cánh đồng'),(1,2,3,'grass','cỏ'),(3,2,3,'leaves','lá cây'),(4,3,4,'berries','quả mọng'),(5,2,3,'sweet','ngọt')]
P=[(0,1,3,'walk across the field','đi qua cánh đồng'),(1,0,3,'eat some grass','ăn một ít cỏ'),(4,1,4,'find lots of berries','thấy thật nhiều quả mọng'),(6,1,4,'ate more berries','ăn thêm nhiều quả mọng'),(8,1,3,'lies on the ground','nằm trên mặt đất')]
run(25,'Quả mọng màu tím',S,W,P)
