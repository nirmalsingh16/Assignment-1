const status = document.getElementsByTagName("span");
const grade = {
  A: "red",
  B: "blue",
  C: "green",
  D: "orange",
};

const grades = document.getElementsByClassName("grade");

for (let index = 0; index < grades.length; index++) {
  const element = grades[index];
  console.log(element.innerHTML);

  const property = element.innerHTML;
  element.style.color = grade[property];
  element.style.fontWeight = "bold";
}

for (let index = 0; index < status.length; index++) {
  const element = status[index];
  if (element.innerHTML == "Pass") {
    element.style.color = "green";
    element.style.fontWeight = "bold";
    element.style.backgroundColor = "lightgreen";
  } else {
    element.style.color = "red";
    element.style.fontWeight = "bold";
    element.style.backgroundColor = "#e7b3b3";
  }
  element.style.borderRadius = "4px";
}
