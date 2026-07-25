const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    alert("Please enter your name");
    return;
  }

  if (email === "") {
    alert("Please enter your email");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email");
    return;
  }

  if (subject === "") {
    alert("Please enter subject");
    return;
  }

  if (message === "") {
    alert("Please enter your message");
    return;
  }

  document.getElementById("successMsg").innerHTML = "Message Sent Successfully!";
  document.getElementById("successMsg").style.color = "#00ff99";
  document.getElementById("successMsg").style.fontSize = "20px";
  document.getElementById("successMsg").style.marginTop = "20px";

  form.reset();
});

/* Scroll Button */
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (document.documentElement.scrollTop > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

/* Fade Animation */
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

sections.forEach((section) => {
  section.classList.add("fade");
  observer.observe(section);
});
