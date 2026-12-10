"use strict";
const btn = document.querySelector("#btn");
if (btn) {
    btn.addEventListener("click", () => {
        btn.textContent = "Thanks!";
    });
}
