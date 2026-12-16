/* BẢN THỬ (chưa vào lộ trình thật): thêm "buổi 101" = Little Fox · Where Am I 5 vào lịch trong bộ nhớ trình duyệt, không sửa lich.js.
   Học liệu nằm cùng thư mục với tệp này (res/ngay101, video/ngay101.mp4). */
(function(){
  var base=new URL('./',document.currentScript.src).href;
  window.LICH=window.LICH||[];
  if(!window.LICH[100]) window.LICH[100]={"n":101,"kind":"bai","stage":1,"bai":0,"title":"Nhà hàng","mt":"Nhà hàng","tag":"Nhà hàng","topic":"Little Fox · Where Am I 5","lvl":"A","bk":"#E8963A","ready":true,"demo":true};
  var old=window.LT_MEDIA;
  window.LT_MEDIA=function(n){return n===101?base:(old?old(n):null);};
  window.LT_DEMO=true;
})();
