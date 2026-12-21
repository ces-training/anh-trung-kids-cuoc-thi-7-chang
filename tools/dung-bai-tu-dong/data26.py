from mk import run
S=[(14.45,16.21,3,'涂涂呻吟着。','Tutu groans.','Đồ Đồ rên rỉ.',['涂涂','呻吟着']),
(20.73,24.58,3,'我觉得不舒服。','I feel unwell.','Mình thấy không khỏe.',['我觉得','不舒服']),
(29.83,32.71,4,'你身上都是紫色的斑点。','You are covered in purple spots.','Người cậu toàn đốm tím.',['你','身上','都是','紫色的','斑点']),
(44.00,45.35,5,'你吃了什么吗？','Did you eat something?','Cậu có ăn gì không?',['你','吃了','什么吗']),
(60.75,63.02,6,'我们该怎么帮涂涂呢？','How can we help Tutu?','Chúng mình giúp Đồ Đồ thế nào đây?',['我们','该怎么','帮','涂涂呢']),
(65.41,68.11,7,'我得吃花。','I have to eat flowers.','Mình phải ăn hoa.',['我','得吃','花']),
(100.38,104.14,10,'涂涂在发抖。','Tutu is shivering.','Đồ Đồ đang run rẩy.',['涂涂','在发抖']),
(106.40,107.83,10,'我好冷。','I am so cold.','Mình lạnh quá.',['我','好冷']),
(115.47,117.27,11,'我能帮你。','I can help you.','Mình có thể giúp cậu.',['我','能','帮你'])]
W=[(2,4,5,'spots','đốm'),(5,2,3,'flower','hoa'),(7,1,2,'cold','lạnh'),(4,2,3,'help','giúp'),(0,1,2,'groan','rên rỉ')]
P=[(2,3,5,'purple spots','đốm tím'),(3,1,3,'ate something','đã ăn gì đó'),(5,1,3,'have to eat','phải ăn'),(6,1,2,'shivering','run rẩy'),(1,1,2,'feel unwell','thấy không khỏe')]
run(26,'Đồ Đồ bị ốm',S,W,P)
