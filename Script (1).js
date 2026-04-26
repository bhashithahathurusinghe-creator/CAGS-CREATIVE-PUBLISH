function viewCourses(){
  window.open("https://cags.lk", "_blank");
}

function enrollNow(){
  let btn = document.querySelector(".enroll-btn");

  btn.classList.add("flash");

  setTimeout(()=>{
    btn.classList.remove("flash");

    if(confirm("Call Hotline 0777 57 29 70?")){
      window.location.href = "tel:+94777572970";
    }
  },1500);
}

function submitForm(e){
  e.preventDefault();
  alert("Thank you! We will contact you soon.");
}