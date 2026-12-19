from mk import run
S=[(32.48,34.74,4,'大家抬头看。','Everyone looks up.','Mọi người ngẩng đầu lên nhìn.',['大家','抬头','看']),
(44.00,46.57,5,'对不起，我吓到你们了！','Sorry, I scared you!','Xin lỗi, tôi đã làm các bạn sợ!',['对不起','我吓到','你们了']),
(48.74,51.64,5,'我只是想要回我的蛋。','I just want my egg back.','Tôi chỉ muốn lấy lại quả trứng của mình.',['我只是','想要回','我的','蛋']),
(53.57,57.43,6,'多多叹了一口气。','Duoduo sighs.','Đa Đa thở dài.',['多多','叹了','一口气']),
(58.04,61.29,6,'对不起，我不该拿走你的蛋。','Sorry, I should not have taken your egg.','Xin lỗi, mình không nên lấy trứng của bạn.',['对不起','我不该','拿走','你的蛋']),
(67.29,70.21,7,'谢谢你能把它还回来。','Thank you for bringing it back.','Cảm ơn con đã mang nó trả lại.',['谢谢','你','能把它','还回来']),
(81.64,83.32,9,'很快就会了。','Very soon.','Sắp thôi.',['很快','就会了']),
(86.90,89.80,9,'到时候，你们可以再来。','Then you can come again.','Khi đó, các con có thể quay lại.',['到时候','你们','可以','再来']),
(128.94,130.94,12,'我们还想听一次。','We want to hear it once more.','Chúng mình còn muốn nghe thêm một lần nữa.',['我们','还想','听一次'])]
W=[(2,3,4,'egg','quả trứng'),(1,0,1,'sorry','xin lỗi'),(5,0,1,'thank you','cảm ơn'),(6,0,1,'soon','sắp, nhanh thôi'),(0,1,2,'look up','ngẩng đầu')]
P=[(3,1,3,'sighed','thở dài'),(4,2,4,'take your egg','lấy trứng của bạn'),(5,3,4,'bring back','mang trả lại'),(7,3,4,'come again','quay lại'),(8,1,3,'want to hear once more','muốn nghe thêm lần nữa')]
run(12,'Cái tổ',S,W,P)
