//Объединение и пересечение типов
type Admin = {
  name: string;
  permissions: string[];
};

type User = {
  name: string;
  email: string;
};

type AdminUser = Admin & User;

const adminUser: AdminUser = {
  name: "Irina",
  permissions: ["read", "write", "delete"],
  email: "fox@example.com",
};

//Вложенные объекты и опциональные поля
type Car = {
  make: string;
  model: string;
  year?: number;
  engine: {
    type: string;
    horsepower: number;
  };
};

const myCar: Car = {
  make: "Mazda",
  model: "CX5",
  year: 2025,
  engine: {
    type: "V6",
    horsepower: 480,
  },
};

function printCarInfo(car: Car): void {
  console.log(`Make: ${car.make}`);
  console.log(`Model: ${car.model}`);
  console.log(`Engine: ${car.engine.type}, ${car.engine.horsepower}`);
  if (car.year) {
    console.log(`Year of manufacture: ${car.year}`);
  }
}

printCarInfo(myCar);

//Интерфейс для функции с объектом
interface Product {
  name: string;
  price: number;
}

interface CalculateDiscount {
  (product: Product, discount: number): number;
}

const calculateDiscount: CalculateDiscount = (product, discount) => {
  return product.price - product.price * (discount / 100);
};

const phone: Product = { name: "iPhone", price: 789 };
console.log(calculateDiscount(phone, 10));

//Массив объектов и функции
interface Employee {
  name: string;
  salary: number;
}

const employees: Employee[] = [
  { name: "Anna", salary: 2780 },
  { name: "Michel", salary: 2258 },
  { name: "Johan", salary: 3127 },
  { name: "Marianna", salary: 3580 },
];

function getSalaries(list: Employee[]): number[] {
  return list.map((employees) => employees.salary);
}
console.log(getSalaries(employees));

//Наследование интерфейсов
interface Person {
  firstname: string;
  lastname: string;
}

interface Student extends Person {
  grade: number;
}

const student: Student = {
  firstname: "Alex",
  lastname: "Petrow",
  grade: 4,
};

function printStudentInfo(s: Student): void {
  console.log(`Student: ${s.firstname}, ${s.lastname}, grade: ${s.grade}`);
}

printStudentInfo(student);

//Интерфейс для функции с несколькими параметрами
interface ConcatStrings {
  (str1: string, str2: string): string;
}

const concatStrings: ConcatStrings = (str1, str2) => str1 + str2;

console.log(concatStrings("Hello, ", "world"));
