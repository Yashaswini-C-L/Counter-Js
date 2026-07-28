let count = 0;
document.querySelector(".counter").innerHTML = count;
//incease button
document.querySelector(".increase").addEventListener("click", function () {
  count++;
  document.querySelector(".counter").innerHTML = count;
});

//decrease button
document.querySelector(".decrease").addEventListener("click", function () {
  if (count > 0) count--;
  else alert("Counter cannot be negative");
  document.querySelector(".counter").innerHTML = count;
});

//reset button
document.querySelector(".reset").addEventListener("click", function () {
  count = 0;
  document.querySelector(".counter").innerHTML = count;
});
