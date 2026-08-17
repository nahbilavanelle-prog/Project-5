const internName = "Nahbila jennifer Vanelle";
let projectCount =  2;
let isAvailable  = true;

const skills =["HTML", "CSS", "JavaScript"];

const profile = {
    name: internName,
    role:"Intern",
    project: projectCount
};

console.log(internName);
console.log(skills);
console.log(profile);

function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet(interName));

const double = (number) => number * 2;
console.log(double(5));
if (projectCount > 1) {
    console.log("Multiple projects in progress.");
}else {
    console.log("Only one project in progress.");
}
for (let i = 0; i < skills.length; i++) {
    console.log(i + 1 + "." + skills[i] );
}
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameValue = document.querySelector("#name").ariaValueMax.trim();
    const emailValue = document.querySelector("#email").ariaValueMax.trim();
    const messageValue = document.querySelector("#message").ariaValueMax.trim();

    if (nameValue === "" || emailValue === "" || messageValue === "" ){
        statusText.textContent = "Please fill in every field before sending.";
        statusText.style.color = "red";
        return;
    }
    statusText.textContent = "Thankyou, " + nameValue + ". Your message has been received.";
    statusText.style.color = "green";
    form.reset();
});