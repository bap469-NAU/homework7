let hasDownloadedResume= false;
let now = gettime();
function gettime()
{
    let time = new Date();

    let hour = time.getHours();
    return hour;
}

function showgreeting(time)
{
    let name = "Bryce";
    let greeting = "";
    if (time > 5 && time < 12)
    {
        greeting = "Morning";
    }
    else if (time < 17)
    {
        greeting = "Afternoon";
    }
    else
    {
        greeting = "Evening";
    }
    alert("good "+ greeting + ", My name is " + name + "! Welcome to my portfolio!");
}

window.onload = function()
{
    showgreeting(now);
}
function resumealert()
{
    if (!hasDownloadedResume)
    {
        hasDownloadedResume = true;
        alert("Resume has successfully been downloaded!");
    }
}
function daysUntilDeadline(endDate)
{
    let currentDate = new Date();
    let end = new Date(endDate);
    let timeDiff = end - currentDate;
    let daysUntilDeadline = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysUntilDeadline;
}
let endDate = "2025-12-12";
let deadlinedays  = daysUntilDeadline(endDate);
const deadline = document.querySelector("#deadlinedays");
deadline.textContent = `Deadline is on: December 12th, 2025 or in ${deadlinedays} days`;

function resumeclick()
{
    setTimeout(resumealert(), 2000);
}