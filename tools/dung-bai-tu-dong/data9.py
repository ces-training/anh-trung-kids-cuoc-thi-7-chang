from mk import run
G=['莎莎','摇了摇头','我们必须把蛋还回去']
S=[(47.92,49.67,6,'多多耸了耸肩。','Duoduo shrugs.','Đa Đa nhún vai.',['多多','耸了耸肩']),
(50.47,52.21,6,'我看到了一些蛋。','I saw some eggs.','Mình thấy một vài quả trứng.',['我看到了','一些','蛋']),
(53.39,55.98,6,'我猜这些蛋没有人要。','I guess nobody wants these eggs.','Mình đoán những quả trứng này không ai cần.',['我猜','这些蛋','没有人要']),
(64.42,66.27,7,'你是在哪儿找到它的？','Where did you find it?','Cậu tìm thấy nó ở đâu?',['你是在','哪儿','找到它的']),
(75.22,77.01,8,'我忘了。','I forgot.','Mình quên rồi.',['我','忘了']),
(78.24,80.24,9,'你今天都去哪儿了？','Where did you go today?','Hôm nay cậu đã đi đâu vậy?',['你','今天','都去','哪儿了']),
(19.19,25.10,3,'他们正在公园里玩儿。','They are playing in the park.','Họ đang chơi trong công viên.',['他们','正在','公园','里','玩儿']),
(57.04,62.69,7,'莎莎摇了摇头。','Sasha shakes her head.','Sa Sa lắc đầu.',G,(0,2)),
(57.04,62.69,7,'我们必须把蛋还回去。','We must take the eggs back.','Chúng mình phải mang trứng trả lại.',G,(2,3))]
W=[(1,2,3,'egg','quả trứng'),(6,2,3,'park','công viên'),(4,1,2,'forgot','quên'),(5,1,2,'today','hôm nay'),(1,1,2,'some','một vài')]
P=[(0,1,2,'shrugged','nhún vai'),(7,1,2,'shook her head','lắc đầu'),(2,2,3,'nobody wants','không ai cần'),(6,2,5,'playing in the park','chơi trong công viên'),(3,2,3,'found it','tìm thấy nó')]
run(9,'Một quả trứng',S,W,P)
