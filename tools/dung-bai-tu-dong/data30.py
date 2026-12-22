from mk import run
S=[(12.48,14.15,3,'莎莎看着乐乐。','Shasha looks at Lele.','Sa Sa nhìn Lạc Lạc.',['莎莎','看着','乐乐']),
(24.87,26.55,3,'乐乐叹了一口气。','Lele sighs.','Lạc Lạc thở dài.',['乐乐','叹了','一口气']),
(41.69,43.65,5,'莎莎走过了树林。','Shasha walks through the woods.','Sa Sa đi qua khu rừng.',['莎莎','走过了','树林']),
(44.81,47.57,5,'她摇着豆荚。','She shakes the pods.','Cô ấy lắc những quả đậu.',['她','摇着','豆荚']),
(70.59,72.85,7,'我有一个好主意。','I have a good idea.','Mình có một ý hay.',['我','有','一个','好','主意']),
(101.54,104.12,10,'涂涂走了过来。','Tutu comes over.','Đồ Đồ đi tới.',['涂涂','走了','过来']),
(104.97,108.05,10,'他跟着节奏摇尾巴。','He wags his tail to the rhythm.','Cậu ấy vẫy đuôi theo nhịp.',['他','跟着','节奏','摇','尾巴']),
(119.75,121.87,12,'那听起来很棒。','That sounds great.','Nghe tuyệt quá.',['那','听起来','很棒']),
(125.41,127.79,12,'我们可以组成一个乐队。','We can form a band.','Chúng mình có thể lập một ban nhạc.',['我们','可以','组成','一个','乐队'])]
W=[(2,2,3,'woods','khu rừng'),(3,2,3,'pod','quả đậu'),(4,4,5,'idea','ý tưởng'),(6,4,5,'tail','cái đuôi'),(8,4,5,'band','ban nhạc')]
P=[(1,1,3,'sighed','thở dài'),(2,1,3,'walked through the woods','đi qua khu rừng'),(4,3,5,'good idea','ý hay'),(6,1,3,'follow the rhythm','theo nhịp'),(7,1,3,'sounds great','nghe thật tuyệt')]
run(30,'Âm nhạc',S,W,P)
