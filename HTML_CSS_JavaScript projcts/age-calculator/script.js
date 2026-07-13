function CountAge() {
    const date = document.getElementById("date").value;

    if (!date) {
        alert("Write your date");
        return;
    }

    const birthDate = new Date(date);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;

        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("birthday").textContent =
        `Your age is ${years} years, ${months} months and ${days} days.`;
}