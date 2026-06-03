document
.getElementById("jobForm")
.addEventListener("submit", async (e) => {

e.preventDefault();

const data = {

fullName:
document.getElementById("fullName").value,

email:
document.getElementById("email").value,

phoneNumber:
document.getElementById("phoneNumber").value,

qualification:
document.getElementById("qualification").value,

experience:
document.getElementById("experience").value,

skills:
document.getElementById("skills").value,

coverLetter:
document.getElementById("coverLetter").value
};

const response = await fetch(
"https://agxbertfo9.execute-api.us-east-1.amazonaws.com/prod/apply",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
}
);

const result =
await response.json();

document.getElementById("result").innerHTML =
result.message;
});