let a = Number(prompt('Mời bạn nhập vào số a: '));
let b = Number(prompt('Mời bạn nhập vào số b: '));
let c = prompt('Mời bạn nhập các phép tính (+, -, *, /)');

if(c === `+`){
    let d = a + b;
    alert(`Kết quả của phép tính trên: a + b =${d}`  );
}else if(c === `-`){
    let d = a - b;
    alert(`Kết quả của phép tính trên: a - b =${d}`  );
}else if(c === `*`){
    let d = a * b;
    alert(`Kết quả của phép tính trên: a * b =${d}`  );
}else if(c === `/`){
    let d = a / b;
    alert(`Kết quả của phép tính trên: a / b =${d}`  );
}else{
    alert(`Phép toán bạn nhập chưa chính xác !`  );
}

