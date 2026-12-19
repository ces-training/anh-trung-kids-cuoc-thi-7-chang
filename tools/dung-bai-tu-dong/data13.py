from mk import run
G=['多多','四处看了看','她看到','一个','山洞']
S=[(11.47,13.66,3,'我喜欢雨！','I like the rain!','Mình thích mưa!',['我','喜欢','雨']),
(88.32,91.94,9,'乐乐和莎莎大笑。','Lele and Sasha laugh.','Lạc Lạc và Sa Sa cười lớn.',['乐乐和莎莎','大笑']),
(96.01,99.57,9,'多多过来了。','Duoduo comes over.','Đa Đa đi tới.',['多多','过来了']),
(116.00,118.39,10,'多多抱住她的包。','Duoduo hugs her bag.','Đa Đa ôm chặt chiếc túi của mình.',['多多','抱住','她的','包']),
(118.53,120.02,10,'我不要！','I don’t want to!','Mình không muốn đâu!',['我不要']),
(139.82,144.71,12,'多多四处看了看。','Duoduo looks around.','Đa Đa nhìn quanh.',G,(0,2)),
(139.82,144.71,12,'她看到一个山洞。','She sees a cave.','Cô ấy thấy một cái hang.',G,(2,5)),
(147.32,148.90,12,'我们进洞里吧！','Let’s go into the cave!','Chúng mình vào trong hang đi!',['我们','进洞里','吧']),
(145.34,145.70,12,'快！','Hurry!','Nhanh lên!',['快'])]
W=[(0,2,3,'rain','mưa'),(6,4,5,'cave','cái hang'),(3,3,4,'bag','cái túi'),(1,1,2,'laugh','cười lớn'),(2,1,2,'come over','đi tới')]
P=[(3,1,4,'hug her bag','ôm chặt chiếc túi'),(5,1,2,'look around','nhìn quanh'),(6,3,5,'a cave','một cái hang'),(7,1,2,'go into the cave','vào trong hang'),(0,1,3,'like the rain','thích mưa')]
run(13,'Chơi dưới mưa',S,W,P)
