const cards=document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
    console.log("Card flipped!");
  });
});

const buttons=document.querySelectorAll(".timeline-button");

buttons.forEach(button=>{
  button.addEventListener("click",()=>{
    
  })
})