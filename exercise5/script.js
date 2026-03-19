let weight = Number(prompt('Nhập vào cân nặng: '));
let height = Number(prompt('Nhập vào chiều cao theo cm: '));
let mHeight = height / 100;
let BMI = weight / (mHeight * mHeight);

if (BMI < 18.5) {
  alert(`Cân nặng thấp (Gầy)`);
} else if(BMI > 18.5 && BMI < 24.9) {
    alert(`Bình thường`);
} else if(BMI <= 25 ){
    alert(`Thừa cân`);
} else if(BMI > 25 && BMI < 29.9) {
    alert(`Tiền béo phì`);
} else if(BMI > 30 && BMI < 34.9) {
    alert(`Béo phì độ I`);
} else if(BMI > 35 && BMI < 39.9) {
    alert(`Béo phì độ II`);
} else {
    alert(`Béo phì độ III`);
}