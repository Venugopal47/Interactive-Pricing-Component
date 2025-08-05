const slider = document.querySelector(".slider");
const costElements = document.querySelectorAll(".cost");
const typeElements=document.querySelectorAll(".type");
const toggle = document.querySelector(".toggle");

slider.addEventListener("input", updateValue);
toggle.addEventListener("click", changePrice);

const details={type:"month"};

function updateValue() {
    details.amount=slider.value;
    if(details.type==="month"){
        costElements.forEach(cost => {
            cost.innerText = Number(details.amount).toFixed(2);
        });
    }
    else{
        costElements.forEach(cost => {
            cost.innerText = (Number(details.amount) * 9).toFixed(2);
        });
    }
    const percent = (slider.value - slider.min) * 100 / (slider.max - slider.min);
    slider.style.background = `linear-gradient(to right,var(--color-softCyan) 0%,var(--color-softCyan) ${percent}%,var(--color-lightGrayishBlueToggle) ${percent}%,var(--color-lightGrayishBlueToggle) 100%)`;
}

function changePrice(e) {
    const element = e.target;
    if (element.classList.contains("inputBox")) {
        const toggle = element.closest(".toggle");
        if (element.checked) {
            details.type="year"
            toggle.querySelector(".toggleButton").classList.add("translate-x-8");
            costElements.forEach(cost => {
                cost.innerText = (Number(details.amount) * 9).toFixed(2);
            });
            typeElements.forEach(type => {
                type.innerText=`/${details.type}`;
            });
        }
        else {
            details.type="month"
            toggle.querySelector(".toggleButton").classList.remove("translate-x-8");
            costElements.forEach(cost => {
                cost.innerText = Number(details.amount).toFixed(2);
            });
            typeElements.forEach(type => {
                type.innerText=`/${details.type}`;
            });
        }
    }
}

updateValue();