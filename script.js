
  const scriptURL = 'https://script.google.com/macros/s/AKfycbzC3oiyiQeOihRf9K1ir1aSeuH70YrVQTjw1cdOfiAJ8K4jzIh9nWM8d954oAs2Mytgcw/exec'
  const form = document.forms['submit-to-google-sheet']
  let success=document.querySelector(".success")
  let emailInput=document.querySelector(".email-input")

  form.addEventListener('submit', e => {
    e.preventDefault()
     success.innerHTML=`<div class="size-5 border-4 border-black border-t-white rounded-full animate-spin"></div>`
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then(response =>{
       
        if(response.ok){
          success.innerHTML="Thank you for subscribing"
          setTimeout(()=>{
            success.innerHTML=""
          },5000)
        }
        form.reset()
      })
      .catch(error => console.error('Error!', error.message))
  })
