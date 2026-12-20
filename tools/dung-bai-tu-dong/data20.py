from mk import run
S=[(12.23,18.05,3,'溪水快速地流动！','The stream flows fast!','Dòng suối chảy xiết!',['溪水','快速地','流动']),
(18.51,24.19,3,'乐乐扑腾着胳膊。','Lele flaps his arms.','Lạc Lạc quẫy tay loạn xạ.',['乐乐','扑腾着','胳膊']),
(25.91,31.07,3,'他朝着木头游过去。','He swims toward the log.','Cậu bơi về phía khúc gỗ.',['他','朝着','木头','游过去']),
(46.83,49.17,6,'乐乐把莎莎拉向木头。','Lele pulls Sasha to the log.','Lạc Lạc kéo Sa Sa về phía khúc gỗ.',['乐乐','把莎莎','拉向','木头']),
(50.66,52.64,6,'涂涂游到木头旁。','Tutu swims to the log.','Đồ Đồ bơi đến bên khúc gỗ.',['涂涂','游到','木头旁']),
(58.48,60.41,7,'现在，我们能浮起来了。','Now we can float.','Giờ chúng mình nổi lên được rồi.',['现在','我们','能','浮起来','了']),
(61.26,63.13,8,'乐乐咽了一口口水。','Lele gulps.','Lạc Lạc nuốt nước bọt.',['乐乐','咽了','一口口水']),
(63.96,67.27,8,'但是，我们马上要掉下去了。','But we are about to fall!','Nhưng chúng mình sắp rơi xuống rồi!',['但是','我们','马上','要掉下去了']),
(102.17,104.39,11,'我们安全了。','We are safe.','Chúng mình an toàn rồi.',['我们','安全','了'])]
W=[(0,0,1,'stream water','nước suối'),(1,2,3,'arm','cánh tay'),(2,2,3,'log','khúc gỗ'),(8,1,2,'safe','an toàn'),(5,3,4,'float','nổi')]
P=[(0,1,3,'flow fast','chảy xiết'),(1,1,3,'flap his arms','quẫy tay'),(2,1,4,'swim toward the log','bơi về phía khúc gỗ'),(3,2,4,'pull toward the log','kéo về phía khúc gỗ'),(6,1,3,'gulped','nuốt nước bọt')]
run(20,'Lại đi dã ngoại',S,W,P)
