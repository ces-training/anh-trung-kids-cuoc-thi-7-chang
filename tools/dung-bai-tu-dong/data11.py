from mk import run
S=[(65.85,68.71,5,'乐乐四处看了看。','Lele looks all around.','Lạc Lạc nhìn quanh.',['乐乐','四处','看了看']),
(69.04,73.06,5,'莎莎和多多去哪儿了？','Where did Sasha and Duoduo go?','Sa Sa và Đa Đa đi đâu rồi?',['莎莎和多多','去哪儿了']),
(127.73,129.49,9,'终于找到你们了！','We finally found you!','Cuối cùng cũng tìm thấy các cậu rồi!',['终于','找到','你们了']),
(131.93,133.96,10,'有个东西在追我们！','Something is chasing us!','Có thứ gì đó đang đuổi theo chúng mình!',['有个','东西','在追','我们']),
(138.97,140.04,11,'莎莎笑了。','Sasha laughs.','Sa Sa bật cười.',['莎莎','笑了']),
(142.37,143.84,11,'你把它吓走了！','You scared it away!','Cậu đã dọa nó chạy mất rồi!',['你','把它','吓走了']),
(155.89,157.49,12,'大家都低头看。','Everyone looks down.','Mọi người cùng cúi xuống nhìn.',['大家','都','低头看']),
(160.53,161.32,13,'是蛋！','It is an egg!','Là trứng!',['是','蛋']),
(168.77,174.44,13,'这就是我拿蛋的地方。','This is where I got the egg.','Đây chính là chỗ mình lấy trứng.',['这就是','我拿蛋的','地方'])]
W=[(8,2,3,'place','nơi chốn'),(3,1,2,'thing','thứ, đồ vật'),(7,1,2,'egg','quả trứng'),(4,1,2,'laughed','cười'),(2,1,2,'find','tìm thấy')]
P=[(0,1,3,'look around','nhìn quanh'),(1,1,2,'where did … go','đi đâu rồi'),(3,2,4,'chasing us','đang đuổi theo chúng mình'),(5,2,3,'scared away','dọa chạy mất'),(8,1,3,'the place where I got the egg','chỗ mình lấy trứng')]
run(11,'Nỗi sợ khổng lồ',S,W,P)
