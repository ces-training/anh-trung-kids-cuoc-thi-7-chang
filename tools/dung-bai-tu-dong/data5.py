from mk import run
S=[(22.50,23.95,4,'玩儿什么游戏呢？','What game shall we play?','Mình chơi trò gì đây?',['玩儿','什么','游戏','呢']),
(25.98,28.74,4,'我想玩儿有意思的游戏。','I want to play an interesting game.','Mình muốn chơi một trò thú vị.',['我想','玩儿','有意思的','游戏']),
(30.94,31.97,5,'你真笨！','You are so silly!','Cậu ngốc thật!',['你','真','笨']),
(34.75,36.83,5,'游戏都很好玩儿！','All games are fun!','Trò nào cũng vui!',['游戏','都','很','好玩儿']),
(55.68,57.10,7,'你跑得真快！','You run so fast!','Cậu chạy nhanh thật!',['你跑得','真快']),
(64.86,68.48,8,'我觉得赛跑没意思。','I think racing is boring.','Mình thấy chạy đua chán lắm.',['我觉得','赛跑','没意思']),
(85.30,89.59,10,'我们能玩儿什么呢？','What can we play?','Chúng mình chơi gì được nhỉ?',['我们能','玩儿','什么呢']),
(91.94,95.64,11,'突然，乐乐想起来了。','Suddenly, Lele remembers.','Bỗng nhiên, Lạc Lạc nhớ ra.',['突然','乐乐','想起来了']),
(104.68,106.50,11,'我们也试试吧。','Let’s try it too.','Mình cũng thử đi.',['我们','也','试试吧'])]
W=[(0,2,3,'game','trò chơi'),(3,3,4,'fun','vui'),(2,2,3,'silly','ngốc'),(5,2,3,'boring','chán'),(7,0,1,'suddenly','bỗng nhiên')]
P=[(1,2,4,'an interesting game','một trò thú vị'),(0,0,2,'play what','chơi gì'),(4,1,2,'so fast','nhanh thật'),(7,2,3,'remembered','nhớ ra'),(8,2,3,'let’s try','thử đi')]
run(5,'Cùng chơi nào!',S,W,P)
