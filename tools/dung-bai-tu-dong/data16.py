from mk import run
G=['大家都向','涂涂','扔','油漆','涂涂又是躲又是逃']
S=[(42.33,43.51,6,'你打中我了！','You hit me!','Cậu trúng mình rồi!',['你','打中','我了']),
(44.32,45.54,6,'涂涂大笑。','Tutu laughs.','Đồ Đồ cười lớn.',['涂涂','大笑']),
(47.49,49.12,6,'试着打我啊！','Try to hit me!','Thử ném trúng mình đi!',['试着','打我','啊']),
(96.28,98.96,10,'涂涂笑着说道。','Tutu says with a smile.','Đồ Đồ mỉm cười nói.',['嘿','涂涂','笑着','说道'],(1,4)),
(111.92,114.20,11,'怎样才能变干净呢？','How can we get clean?','Làm sao để sạch sẽ đây?',['怎样','才能','变','干净呢']),
(115.91,119.42,12,'乐乐听到山洞外的雨滴声。','Lele hears raindrops outside the cave.','Lạc Lạc nghe thấy tiếng mưa rơi ngoài hang.',['乐乐','听到','山洞','外的','雨滴声']),
(119.55,121.03,12,'他笑了。','He smiles.','Cậu mỉm cười.',['他','笑了']),
(123.25,125.05,13,'我们出去玩儿吧！','Let’s go out and play!','Chúng mình ra ngoài chơi đi!',['我们','出去','玩儿吧']),
(51.44,60.12,7,'大家都向涂涂扔油漆。','Everyone throws paint at Tutu.','Mọi người ném sơn vào Đồ Đồ.',['大家都向','涂涂','扔','油漆','涂涂又是躲又是逃'],(0,4))]
W=[(8,3,4,'paint','sơn'),(5,2,3,'cave','cái hang'),(5,4,5,'sound of raindrops','tiếng mưa rơi'),(1,1,2,'laugh','cười lớn'),(8,2,3,'throw','ném')]
P=[(0,1,3,'hit me','trúng mình'),(2,0,2,'try to hit me','thử ném trúng mình'),(4,2,4,'get clean','trở nên sạch sẽ'),(7,1,3,'go out and play','ra ngoài chơi'),(3,2,4,'said with a smile','mỉm cười nói')]
run(16,'Một bức tranh',S,W,P)
