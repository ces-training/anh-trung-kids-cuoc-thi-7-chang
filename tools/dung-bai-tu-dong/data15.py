from mk import run
G1=['涂涂','多多大喊道','你毁了','我们的','画']
G2=['涂涂','低下了头','对不起']
G3=['莎莎','笑着','拍了拍涂涂','别担心','现在我的画变得更好看了','真的吗涂涂问']
S=[(10.20,23.20,3,'涂涂！','Tutu!','Đồ Đồ!',G1,(0,1)),
(10.20,23.20,3,'你毁了我们的画！','You ruined our painting!','Cậu làm hỏng bức tranh của chúng mình rồi!',G1,(2,5)),
(23.48,28.77,4,'涂涂低下了头。','Tutu hangs his head.','Đồ Đồ cúi đầu xuống.',G2,(0,2)),
(23.48,28.77,4,'对不起！','Sorry!','Xin lỗi!',G2,(2,3)),
(50.48,51.83,6,'是啊！','Yes!','Đúng vậy!',['是啊']),
(61.46,66.95,7,'多多皱起了眉头。','Duoduo frowns.','Đa Đa cau mày.',['多多','皱起了','眉头','现在'],(0,3)),
(29.91,49.95,5,'莎莎笑着拍了拍涂涂。','Sasha smiles and pats Tutu.','Sa Sa mỉm cười vỗ nhẹ Đồ Đồ.',G3,(0,3)),
(29.91,49.95,5,'别担心。','Don’t worry.','Đừng lo.',G3,(3,4)),
(29.91,49.95,5,'现在，我的画变得更好看了。','Now my painting looks even better.','Giờ tranh của mình trông đẹp hơn rồi.',G3,(4,5))]
W=[(0,0,1,'Tutu','Đồ Đồ'),(1,4,5,'painting','bức tranh'),(3,2,3,'sorry','xin lỗi'),(7,3,4,'don’t worry','đừng lo'),(5,2,3,'eyebrows','lông mày')]
P=[(5,1,3,'frowned','cau mày'),(1,2,5,'ruined our painting','làm hỏng tranh của chúng mình'),(2,1,2,'hung his head','cúi đầu xuống'),(6,2,3,'pat Tutu','vỗ nhẹ Đồ Đồ'),(6,1,3,'smiled and patted Tutu','mỉm cười vỗ nhẹ Đồ Đồ')]
run(15,'Trận đại chiến sơn',S,W,P)
