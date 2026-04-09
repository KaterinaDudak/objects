// Мінімум

//Задача 1
// Створи об'єкт, що описує автомобіль (виробник, модель, рік випуску, середня швидкість, обсяг паливного баку,
// середня витрата палива на 100 км., водії), і наступні методи для роботи з цим об'єктом:
// Метод, який виводить на екран інформацію про автомобіль.
// Додавання ім’я водія у список
// Перевірка водія на наявність його ім’я у списку
// Підрахунок необхідного часу та кількості палива для подолання переданої відстані з середньою швидкістю.
// Враховуй, що через кожні 4 години дороги водієві необхідно робити перерву на 1 годину.

const car = {
  producer: "BMW",
  model: "X5",
  releaseYear: 2015,
  averageSpeed: 90,
  fuelTankCapacity: 60,
  averageFuelConsumption: 7.5,
  drivers: ["Kateryna", "Ivan", "Alex", "Olena"],

  displayInfo() {
    const container = document.getElementById("car-info");
      
    container.innerHTML = `
      <h3>Інформація про автомобіль:</h3>
      <p>Виробник: ${this.producer}</p>
      <p>Модель: ${this.model}</p>
      <p>Рік випуску: ${this.releaseYear}</p>
      <p>Середня швидкість: ${this.averageSpeed} км/год</p>
      <p>Обсяг баку: ${this.fuelTankCapacity} л</p>
      <p>Витрата палива: ${this.averageFuelConsumption} л/100 км</p>
      <p>Водії: ${this.drivers.join(", ")}</p>
    `;
    },
  
    addDriver() {
        let driverNameInput = document.getElementById("driver-name");
        let driverName = driverNameInput.value;

        if (driverName !== "") {
            this.drivers.push(driverName); 
            driverNameInput.value = "";   
            this.displayInfo();            
        } else {
            alert("Введіть ім'я водія!");
        }
    },
    
    isDriver() {
        let driverNameInput = document.getElementById("is-driver-name");
        let driverName = driverNameInput.value;

        if (driverName !== "") {
           if (this.drivers.includes(driverName)) {
             alert(`Водій на ім'я ${driverName} вже є у списку!`);
           } else {
               alert(`Водія на ім'я ${driverName} немає у списку! Ви можете його додати`);
           }
        }
    },

    calculateTrip() {
        
        let distanceInput = document.getElementById("distance");
        let distance = distanceInput.value; 

        const travelTime = distance / this.averageSpeed;
        let breaks = Math.floor(travelTime / 4);

        let totalTime = (travelTime + breaks).toFixed(1);

        
        const fuel = (distance / 100) * this.averageFuelConsumption;
        
        const container = document.getElementById("trip-info");

        container.innerHTML = `
            <h3>Інформація про подорож:</h3>
            <p>Для подолання ${distance} кілометрів</p>
            <p>Потрібно часу (з перервами кожні 4 години): ${totalTime} годин</p>
            <p>Потрібно палива: ${fuel} л.</p>
        `;
   }
};

car.displayInfo();

let addDriverBtn = document.getElementById("add-driver-btn");
addDriverBtn.addEventListener("click", () => car.addDriver());

let isDriverBtn = document.getElementById("is-driver-btn");
isDriverBtn.addEventListener("click", () => car.isDriver());

let calculateTripBtn = document.getElementById("calculate-trip-btn");
calculateTripBtn.addEventListener("click", () => car.calculateTrip());



// Норма

// Створити об'єкт, що описує час (години, хвилини, секунди), і такі функції для роботи з цим об'єктом:
// Для виведення часу на екран.
// Зміни часу на передану кількість секунд.
// Зміни часу на передану кількість хвилин.
// Зміни часу на передану кількість годин.
// Враховуйте, що в останніх 3-х функціях, при зміні однієї частини часу, може змінитися і інша. 
// Наприклад: якщо до часу «20:59:45» додати 30 секунд, то повинно вийти «21:00:15», а не «20:59:75». 
// Також потрібно передбачити можливість того що користувач може передати 150 секунд, або 75 хвилин.

const time = {
  hours: 20,
  minutes: 59,
  seconds: 45,

  displayTime() {
    let setTime = document.getElementById("time");

    setTime.innerHTML = `<h4>Початковий час</h4>: ${this.hours}:${this.minutes}:${this.seconds}`;
  },

  displayChangeTime() {
    let newTime = document.getElementById("new-time");

    if (this.hours < 10) {
      this.hours = `0${this.hours}`;
    }
    if (this.minutes < 10) {
      this.minutes = `0${this.minutes}`;
    }
    if (this.seconds < 10) {
      this.seconds = `0${this.seconds}`;
    }

    newTime.innerHTML = `<h4>Змінений час</h4>: ${this.hours}:${this.minutes}:${this.seconds}`;
    this.hours = Number(this.hours);
    this.minutes = Number(this.minutes);
    this.seconds = Number(this.seconds);
  },

  normalize() {
    if (this.seconds >= 60) {
      this.minutes += Math.floor(this.seconds / 60);
      this.seconds %= 60;
    } else if (this.seconds < 0) {
      this.minutes += Math.floor(this.seconds / 60);
      this.seconds = ((this.seconds % 60) + 60) % 60;
    }

    if (this.minutes >= 60) {
      this.hours += Math.floor(this.minutes / 60);
      this.minutes %= 60;
    } else if (this.minutes < 0) {
      this.hours += Math.floor(this.minutes / 60);
      this.minutes = ((this.minutes % 60) + 60) % 60;
    }

    this.hours %= 24;
    if (this.hours < 0) this.hours += 24;
  },

  changeSeconds() {
    let s = Number(document.getElementById("seconds").value);
    this.seconds += s;
    this.normalize();
    this.displayChangeTime();
  },

  changeMinutes() {
    let m = Number(document.getElementById("minutes").value);
    this.minutes += m;
    this.normalize();
    this.displayChangeTime();
  },
  changeHours() {
    let h = Number(document.getElementById("hours").value);
    this.hours += h;
    this.normalize();
    this.displayChangeTime();
  }
};

time.displayTime();

let addSeconds = document.getElementById("add-seconds");
addSeconds.addEventListener("click", () => time.changeSeconds());

let addMinutes = document.getElementById("add-minutes");
addMinutes.addEventListener("click", () => time.changeMinutes());

let addHours = document.getElementById("add-hours");
addHours.addEventListener("click", () => time.changeHours());

// Максимум

// Створи об'єкт, що описує звичайний дріб. Створи об'єкт, який має методи роботи з дробом:
// Складання 2-х об'єктів-дробів.
// Віднімання 2-х об'єктів-дробів.
// Множення 2-х об'єктів-дробів.
// Ділення 2-х об'єктів-дробів.
// Скорочення об'єкта-дробу.

function Fraction(numerator, denominator) {
  this.num = numerator;
  this.den = denominator; 
}
const calculator = {
  add(f1, f2) {
    const resNum = f1.num * f2.den + f2.num * f1.den;
    const resDen = f1.den * f2.den;
    return new Fraction(resNum, resDen);
  },

  subtract(f1, f2) {
    const resNum = f1.num * f2.den - f2.num * f1.den;
    const resDen = f1.den * f2.den;
    return new Fraction(resNum, resDen);
  },

  multiply(f1, f2) {
    const resNum = f1.num * f2.num;
    const resDen = f1.den * f2.den;
    return new Fraction(resNum, resDen);
  },

  divide(f1, f2) {
    const resNum = f1.num * f2.den;
    const resDen = f1.den * f2.num;
    return new Fraction(resNum, resDen);
    }
  
//   symplify() {
//       Скорочення не доробила
//   }
};

const fraction_1 = new Fraction(1, 2);  // 3/6
const fraction_2 = new Fraction(1, 3);  // 2/6
const sum = calculator.add(fraction_1, fraction_2);
const subtract = calculator.subtract(fraction_1, fraction_2);
const multiply = calculator.multiply(fraction_1, fraction_2);
const divide = calculator.divide(fraction_1, fraction_2);
console.log(sum);
console.log(subtract);
console.log(multiply);
console.log(divide);
