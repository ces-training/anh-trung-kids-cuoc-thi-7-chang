from mk import run
S=[(10.88,12.14,3,'乐乐找花。','Lele looks for flowers.','Lạc Lạc đi tìm hoa.',['乐乐','找','花']),
(18.69,20.87,3,'乐乐发现一个山坡。','Lele finds a hill.','Lạc Lạc thấy một quả đồi.',['乐乐','发现','一个','山坡']),
(29.76,32.20,4,'乐乐摘下一束花。','Lele picks a bunch of flowers.','Lạc Lạc hái một bó hoa.',['乐乐','摘下','一束','花']),
(50.29,52.90,5,'多多发现了一个池塘。','Duoduo finds a pond.','Đa Đa thấy một cái ao.',['多多','发现了','一个','池塘']),
(74.29,76.10,7,'她找到一个桶。','She finds a bucket.','Cô ấy tìm thấy một cái xô.',['她','找到','一个','桶']),
(88.29,91.69,8,'它们的叶子又大又宽。','Their leaves are big and wide.','Lá của chúng vừa to vừa rộng.',['它们的','叶子','又大','又宽']),
(116.02,118.92,11,'莎莎看见了乐乐和多多。','Shasha sees Lele and Duoduo.','Sa Sa nhìn thấy Lạc Lạc và Đa Đa.',['莎莎','看见了','乐乐','和','多多']),
(137.26,139.22,13,'朋友们去找涂涂。','The friends go to find Tutu.','Các bạn đi tìm Đồ Đồ.',['朋友们','去找','涂涂']),
(142.31,145.16,13,'莎莎吓了一跳。','Shasha is startled.','Sa Sa giật mình.',['莎莎','吓了一跳'])]
W=[(0,2,3,'flower','hoa'),(3,3,4,'pond','cái ao'),(4,3,4,'bucket','cái xô'),(5,1,2,'leaves','lá cây'),(1,3,4,'hill','quả đồi')]
P=[(1,2,4,'a hill','một quả đồi'),(3,1,4,'found a pond','thấy một cái ao'),(2,2,4,'a bunch of flowers','một bó hoa'),(5,2,4,'big and wide','vừa to vừa rộng'),(8,1,2,'startled','giật mình')]
run(27,'Đồ Đồ ở đâu?',S,W,P)
