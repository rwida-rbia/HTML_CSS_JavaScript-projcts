let quoteOutput = document.querySelector(".quoteOutput span");
let authorOutput = document.querySelector(".authorOutput small");
let btn = document.querySelector(".btn");

const arrayOfQuotes = [
  {
    author: "Albert Einstein",
    quote: "We cannot solve problems with the kind of thinking we employed when we came up with them",
  },
  {
    author: "Mark Twain",
    quote: "Stay away from those people who try to disparage your ambitions.",
  },
  {
    author: "Eleanor",
    quote: "When you give joy to other people, you get more joy in return.",
  },
  {
    author: "Norman Vincent Peale",
    quote: "When you change your thoughts, remember to also change your world.",
  },
  {
    author: "Walter",
    quote: "It is only when we take chances, when our lives improve.",
  },
  {
    author: "Diane McLaren",
    quote: "Nature has given us all the pieces required to achieve exceptional wellness.",
  },
  {
    author: "Dale Carnegie",
    quote: "Develop success from failures.",
  },
];

btn.addEventListener("click", function () {

  let randomIndex = Math.floor(Math.random() * arrayOfQuotes.length);

  quoteOutput.textContent = arrayOfQuotes[randomIndex].quote;
  authorOutput.textContent = arrayOfQuotes[randomIndex].author;

});