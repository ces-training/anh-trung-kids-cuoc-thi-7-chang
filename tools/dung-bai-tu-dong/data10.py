from mk import run
G=['我看到','好多','脚印','我们应该怎么走']
S=[(53.00,55.41,7,'朋友们走向树林深处。','The friends walk deep into the woods.','Các bạn đi sâu vào trong rừng.',['朋友们','走向','树林','深处']),
(70.80,75.81,8,'我看到好多脚印。','I see so many footprints.','Mình thấy nhiều dấu chân quá.',G,(0,3)),
(70.80,75.81,8,'我们应该怎么走？','Which way should we go?','Chúng mình nên đi đường nào?',G,(3,4)),
(77.15,79.59,8,'多多挠了挠头。','Duoduo scratches her head.','Đa Đa gãi đầu.',['多多','挠了挠','头']),
(82.31,88.61,9,'乐乐看到了一些虫子。','Lele sees some bugs.','Lạc Lạc thấy một vài con bọ.',['乐乐','看到了','一些','虫子']),
(92.64,95.42,9,'乐乐跟着那些虫子走。','Lele follows the bugs.','Lạc Lạc đi theo những con bọ.',['乐乐','跟着','那些虫子','走']),
(118.76,121.30,11,'我想起来我拿蛋的地方了！','I remember where I got the egg!','Mình nhớ ra chỗ mình lấy trứng rồi!',['我想起来','我拿','蛋','的地方了']),
(121.69,123.95,11,'太好了！','Great!','Tuyệt quá!',['太好了']),
(134.58,137.16,12,'乐乐和涂涂去哪儿了？','Where did Lele and Tutu go?','Lạc Lạc và Đồ Đồ đi đâu rồi?',['乐乐和涂涂','去哪儿了'])]
W=[(4,3,4,'bug','con bọ'),(0,2,3,'woods','khu rừng'),(1,2,3,'footprints','dấu chân'),(3,2,3,'head','cái đầu'),(6,2,3,'egg','quả trứng')]
P=[(0,1,4,'walk deep into the woods','đi sâu vào rừng'),(3,1,3,'scratched her head','gãi đầu'),(4,2,4,'some bugs','một vài con bọ'),(5,1,3,'follow those bugs','đi theo những con bọ'),(6,1,4,'where I got the egg','chỗ mình lấy trứng')]
run(10,'Những chú bọ đáng yêu',S,W,P)
