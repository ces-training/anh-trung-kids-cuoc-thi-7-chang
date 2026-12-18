from mk import run
S=[(35.65,38.81,4,'我要重新种一棵树！','I will plant a new tree!','Mình sẽ trồng lại một cái cây!',['我要','重新种','一棵树']),
(26.18,32.39,4,'多多把手伸进包里。','Duoduo puts her hand into her bag.','Đa Đa thò tay vào túi.',['多多','把手','伸进','包里']),
(32.60,34.53,4,'她拿出几颗种子。','She takes out some seeds.','Cô ấy lấy ra vài hạt giống.',['她','拿出','几颗','种子']),
(44.41,45.78,5,'乐乐大笑。','Lele laughs.','Lạc Lạc cười lớn.',['乐乐','大笑']),
(48.76,51.75,5,'多多，这并不能解决问题。','Duoduo, this will not solve the problem.','Đa Đa, cách này không giải quyết được vấn đề.',['多多','这','并不能','解决','问题']),
(54.69,57.59,6,'涂涂看上去很伤心。','Tutu looks very sad.','Đồ Đồ trông rất buồn.',['涂涂','看上去','很','伤心']),
(61.74,65.38,6,'莎莎拿起树藤。','Sasha picks up the vine.','Sa Sa nhặt dây leo lên.',['莎莎','拿起','树藤']),
(67.15,68.74,6,'我们一起摇吧！','Let’s shake it together!','Chúng mình cùng quay nhé!',['我们','一起','摇吧']),
(72.23,76.33,7,'莎莎和涂涂摇着树藤。','Sasha and Tutu shake the vine.','Sa Sa và Đồ Đồ quay dây leo.',['莎莎和涂涂','摇着','树藤'])]
W=[(2,3,4,'seed','hạt giống'),(6,2,3,'vine','dây leo'),(5,3,4,'sad','buồn'),(3,1,2,'laugh','cười lớn'),(4,4,5,'problem','vấn đề')]
P=[(0,1,2,'plant again','trồng lại'),(1,2,4,'reach into her bag','thò vào túi'),(2,1,4,'take out some seeds','lấy ra vài hạt giống'),(4,3,5,'solve the problem','giải quyết vấn đề'),(7,1,3,'shake together','cùng quay')]
run(8,'Chơi thật vui',S,W,P)
