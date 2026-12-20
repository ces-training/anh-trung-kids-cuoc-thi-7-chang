from mk import run
G=['莎莎笑了','我们','盖一个','堡垒','吧']
S=[(17.67,19.48,3,'真无聊！','So boring!','Chán quá!',['真','无聊']),
(24.12,26.21,3,'没什么可做的。','There is nothing to do.','Chẳng có gì để làm cả.',['没什么','可做的']),
(29.20,32.81,4,'多多在她的包里找到一个球。','Duoduo finds a ball in her bag.','Đa Đa tìm thấy một quả bóng trong túi.',['多多','在她的','包里','找到','一个','球']),
(60.17,63.09,7,'莎莎看向洞里。','Sasha looks into the hole.','Sa Sa nhìn vào trong hố.',['莎莎','看向','洞里']),
(63.92,66.28,7,'那只老鼠生气了。','The mouse is angry.','Con chuột nhắt nổi giận.',['那只老鼠','生气了']),
(79.81,83.81,9,'莎莎笑了。','Sasha laughs.','Sa Sa bật cười.',G,(0,1)),
(79.81,83.81,9,'我们盖一个堡垒吧！','Let’s build a fort!','Chúng mình xây một pháo đài đi!',G,(1,5)),
(111.00,113.47,11,'我们需要更多的树枝！','We need more branches!','Chúng mình cần thêm nhiều cành cây!',['我们需要','更多的','树枝']),
(128.59,130.14,12,'你力气真大！','You are so strong!','Cậu khỏe thật đấy!',['你','力气','真大'])]
W=[(0,1,2,'boring','chán'),(2,5,6,'ball','quả bóng'),(4,0,1,'mouse','con chuột nhắt'),(6,3,4,'fort','pháo đài'),(7,2,3,'branches','cành cây')]
P=[(2,3,6,'find a ball','tìm thấy một quả bóng'),(3,1,3,'look into the hole','nhìn vào hố'),(4,1,2,'angry','nổi giận'),(6,2,4,'build a fort','xây một pháo đài'),(7,1,3,'more branches','thêm cành cây')]
run(21,'Chán quá',S,W,P)
