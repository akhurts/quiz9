const burger = document.getElementById("burger-bar");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
    nav.classList.toggle("open");
});

const car = {
  brand: "Toyota",
  model: "random",
  year: 2020,
  color: "red",
};
const { brand, model, ...others } = car;
console.log(brand); 
console.log(model); 
console.log(others);


const defaultSettings = {
  theme: "light",
  showSideBar:true,
  location: "US"
};

const userSettings = {
  theme: "dark",
  showSideBar:false,
  location: "UK"
};
const mergedSettings = { ...defaultSettings, ...userSettings };
console.log(mergedSettings);


function calculateTotal(...numbers) {
  let sum = 0;
  for (let num of numbers) {
    sum += num;
  }
  return sum;
}
console.log(calculateTotal(1,2,3,4))

const students = [
  { name: "Ana", marks: [90, 85, 88] },
  { name: "Luka", marks: [75, 80, 70] },
  { name: "Nino", marks: [95, 92, 89] }
];
students.forEach(({ name, marks }) => {
  const [firstMark] = marks; 
  console.log(`სტუდენტ ${name}-ს პირველი ნიშანი არის ${firstMark}`);
});