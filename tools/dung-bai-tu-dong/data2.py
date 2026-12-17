from mk import run
S=[(24.21,26.01,4,'我叫涂涂。','My name is Tutu.','Mình tên là Đồ Đồ.',['我叫','涂涂']),
(27.21,28.90,4,'乐乐笑了。','Lele smiles.','Lạc Lạc mỉm cười.',['乐乐','笑了']),
(42.76,44.49,6,'你的尾巴真酷！','Your tail is so cool!','Cái đuôi của cậu thật ngầu!',['你的','尾巴','真酷']),
(47.16,48.90,6,'是怎么卡住的？','How did it get stuck?','Nó bị kẹt như thế nào vậy?',['是怎么','卡住的']),
(50.07,52.38,7,'我在左右晃尾巴。','I wiggle my tail left and right.','Mình đang vẫy đuôi qua trái qua phải.',['我在','左右晃','尾巴']),
(63.22,66.40,8,'我的尾巴可以打翻东西！','My tail can knock things over!','Cái đuôi của mình có thể làm đổ đồ đạc!',['我的','尾巴','可以','打翻东西']),
(75.32,76.87,9,'我喜欢吼叫。','I like to roar.','Mình thích gầm lên.',['我','喜欢','吼叫']),
(78.20,79.37,9,'想听一听吗？','Do you want to listen?','Cậu muốn nghe thử không?',['想','听一听','吗']),
(104.36,106.23,11,'他抓着涂涂的尾巴。','He holds Tutu’s tail.','Cậu nắm lấy đuôi của Đồ Đồ.',['他抓着','涂涂的','尾巴'])]
W=[(2,1,2,'tail','cái đuôi'),(6,2,3,'roar','gầm'),(6,1,2,'like','thích'),(0,1,2,'Tutu','Đồ Đồ'),(2,2,3,'cool','ngầu')]
P=[(4,1,2,'wiggle left and right','vẫy qua trái qua phải'),(5,3,4,'knock things over','làm đổ đồ đạc'),(7,1,2,'listen','nghe thử'),(8,1,3,'Tutu’s tail','đuôi của Đồ Đồ'),(3,0,2,'how it got stuck','bị kẹt như thế nào')]
run(2,'Bị kẹt rồi!',S,W,P)
