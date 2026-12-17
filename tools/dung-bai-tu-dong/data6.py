from mk import run
S=[(32.92,36.98,4,'乐乐四处看了看。','Lele looks all around.','Lạc Lạc nhìn quanh.',['乐乐','四处','看了看']),
(42.47,43.82,4,'我看到多多了。','I see Duoduo.','Mình thấy Đa Đa rồi.',['我看到','多多了']),
(65.09,67.59,5,'乐乐拿起一根树藤。','Lele picks up a vine.','Lạc Lạc nhặt một sợi dây leo.',['乐乐','拿起','一根','树藤']),
(68.09,71.80,6,'那根树藤连在一棵树上。','The vine is attached to a tree.','Sợi dây leo nối vào một cái cây.',['那根树藤','连在','一棵树上']),
(81.93,83.40,7,'乐乐笑了。','Lele smiles.','Lạc Lạc mỉm cười.',['乐乐','笑了']),
(85.36,88.38,7,'我们都可以用这个跳绳了！','Now we can all use this to jump rope!','Giờ cả bọn có thể dùng nó để nhảy dây rồi!',['我们','都可以','用这个','跳绳','了']),
(114.68,116.65,10,'这次，莎莎先跳。','This time, Sasha jumps first.','Lần này, Sa Sa nhảy trước.',['这次','莎莎','先跳']),
(150.19,156.50,13,'树藤缠住了我的尖刺！','The vine is wrapped around my spikes!','Dây leo quấn vào gai của mình rồi!',['树藤','缠住了','我的','尖刺']),
(135.63,138.04,12,'我要跳啦！','I am going to jump!','Mình nhảy đây!',['我要','跳啦'])]
W=[(2,3,4,'vine','dây leo'),(5,3,4,'jump rope','nhảy dây'),(7,3,4,'spike','cái gai'),(0,1,2,'around','xung quanh'),(4,1,2,'smiled','mỉm cười')]
P=[(2,1,4,'picked up a vine','nhặt một sợi dây leo'),(3,1,3,'attached to a tree','nối vào một cái cây'),(0,2,3,'looked','nhìn'),(7,1,2,'wrapped around','quấn vào'),(6,1,3,'Sasha jumps first','Sa Sa nhảy trước')]
run(6,'Dây leo',S,W,P)
