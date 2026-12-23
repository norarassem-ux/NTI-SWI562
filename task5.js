// 1. My data
const profile = {
  name: "Gamal Aldin Mostafa Rassem",
  goal: "Become a Full-Stack Developer",
};

const courses = [
  { title: "HTML and CSS", hours: 12 },
  { title: "JavaScript Basics", hours: 20 },
  { title: "Git and GitHub", hours: 6 },
  { title: "TypeScript", hours: 15 },
  { title: "React", hours: 25 },
];

// 2. Elements from task5.html
const title = document.querySelector("#title");
const goal = document.querySelector("#goal");
const focusBtn = document.querySelector("#focus-btn");
const counter = document.querySelector("#counter");
const courseList = document.querySelector("#course-list");

// 3. Show the profile in the tab title, the heading and the goal line
document.title = profile.name;
title.textContent = profile.name;
goal.textContent = "Goal: " + profile.goal;

// 4. Count the done courses and show the result
const updateCounter = () => {
  const done = document.querySelectorAll("#course-list li.done").length;
  counter.textContent = done + " of " + courses.length + " completed";
};

// 5. Build one li per course
for (let i = 0; i < courses.length; i++) {
  const li = document.createElement("li");
  li.textContent = courses[i].title + " - " + courses[i].hours + " hours";

  li.addEventListener("click", () => {
    li.classList.toggle("done");
    updateCounter();
  });

  courseList.append(li);
}

updateCounter();

// 6. Focus mode: isFocus is true (on) or false (off)
const setFocus = (isFocus) => {
  if (isFocus) {
    document.body.classList.add("focus");
    focusBtn.textContent = "Exit focus mode";
  } else {
    document.body.classList.remove("focus");
    focusBtn.textContent = "Focus mode";
  }

  localStorage.setItem("focus", isFocus);
};

focusBtn.addEventListener("click", () => {
  const isFocus = document.body.classList.contains("focus");
  setFocus(!isFocus);
});

// 7. After a reload, bring back the saved choice (localStorage saves text)
setFocus(localStorage.getItem("focus") === "true");
