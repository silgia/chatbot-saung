const buttonfetchEl= document.getElementById('buttonFetch');
const resultel = document.getElementById('result');

buttonfetchEl.addEventListener('click', async (event) => {

  // DEMO ONLY Next lesson will be discussed clearly.
  const result = 'Bubur diaduk supaya <b>enak dan menyeluruh</b>';
  resultel.innerHTML = result;
})

