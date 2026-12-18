from mk import run
G=['涂涂低下了头','我跳得不好']
S=[(15.24,19.96,3,'涂涂低下了头。','Tutu hangs his head.','Đồ Đồ cúi đầu xuống.',G,(0,1)),
(15.24,19.96,3,'我跳得不好。','I am not good at jumping.','Mình nhảy không giỏi.',G,(1,2)),
(31.70,32.97,5,'乐乐点点头。','Lele nods.','Lạc Lạc gật đầu.',['乐乐','点点头']),
(34.86,35.89,5,'再试一次吧！','Let’s try again!','Thử lại lần nữa đi!',['再','试一次','吧']),
(37.17,38.86,5,'涂涂叹了一口气。','Tutu sighs.','Đồ Đồ thở dài.',['涂涂','叹了','一口气']),
(44.67,49.71,6,'乐乐又开始摇树藤。','Lele starts to shake the vine again.','Lạc Lạc lại bắt đầu quay dây leo.',['乐乐','又开始','摇','树藤']),
(49.93,56.36,6,'这次，涂涂抓住了他的尾巴。','This time, Tutu holds his tail.','Lần này, Đồ Đồ nắm lấy đuôi của mình.',['这次','涂涂','抓住了','他的','尾巴']),
(87.67,89.47,9,'谁来摇树藤呢？','Who will shake the vine?','Ai sẽ quay dây leo đây?',['谁','来','摇','树藤呢']),
(97.58,98.18,9,'我来！','I will!','Để mình!',['我来'])]
W=[(5,3,4,'vine','dây leo'),(6,4,5,'tail','cái đuôi'),(2,1,2,'nod','gật đầu'),(5,2,3,'shake','quay, lắc'),(7,0,1,'who','ai')]
P=[(4,1,3,'sighed','thở dài'),(3,0,2,'try again','thử lại'),(6,2,5,'holds his tail','nắm lấy đuôi của mình'),(5,1,3,'start again to shake','lại bắt đầu quay'),(5,2,4,'shake the vine','quay dây leo')]
run(7,'Cao thủ nhảy dây',S,W,P)
