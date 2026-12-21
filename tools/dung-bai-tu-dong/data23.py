from mk import run
S=[(14.01,16.09,3,'这个堡垒一定很棒。','This fort will be great.','Pháo đài này chắc chắn sẽ tuyệt lắm.',['这个','堡垒','一定很棒']),
(18.33,21.52,3,'他把一个大树枝放到堡垒上。','He puts a big branch on the fort.','Cậu đặt một cành cây to lên pháo đài.',['他把','一个大树枝','放到','堡垒上']),
(29.43,32.49,4,'多多和涂涂在盖屋顶。','Duoduo and Tutu are building the roof.','Đa Đa và Đồ Đồ đang làm mái nhà.',['多多和涂涂','在盖','屋顶']),
(39.60,42.11,5,'不久，堡垒盖好了。','Soon, the fort is finished.','Chẳng bao lâu, pháo đài đã xây xong.',['不久','堡垒','盖好了']),
(43.16,44.32,5,'我们进去吧！','Let’s go inside!','Chúng mình vào trong đi!',['我们','进去吧']),
(56.80,58.48,7,'给我留一点地方。','Leave me a little room.','Chừa cho mình một chút chỗ nhé.',['给我','留一点','地方']),
(70.52,73.39,8,'这个堡垒太小了！','This fort is too small!','Pháo đài này nhỏ quá!',['这个','堡垒','太小了']),
(89.64,92.36,10,'我们盖一个更大的堡垒吧。','Let’s build a bigger fort.','Chúng mình xây một pháo đài lớn hơn đi.',['我们','盖一个','更大的','堡垒吧']),
(95.54,98.19,11,'大家找来了更多的树枝。','Everyone finds more branches.','Mọi người tìm thêm nhiều cành cây.',['大家','找来了','更多的','树枝'])]
W=[(0,1,2,'fort','pháo đài'),(8,3,4,'branches','cành cây'),(2,2,3,'roof','mái nhà'),(5,2,3,'room, place','chỗ'),(6,2,3,'too small','nhỏ quá')]
P=[(1,2,4,'put on the fort','đặt lên pháo đài'),(2,1,3,'building the roof','đang làm mái nhà'),(3,2,3,'finished building','xây xong'),(5,1,3,'leave a little room','chừa một chút chỗ'),(7,2,4,'a bigger fort','một pháo đài lớn hơn')]
run(23,'Pháo đài',S,W,P)
