let isModalOpen = false;
let contrastToggle = false;


function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += ' dark-theme'
  } else {
    document.body.classList.remove('dark-theme');
  }
}

function contact(event) {
  event.preventDefault();
  const loading = document.querySelector('.modal__overlay--loading');
  const success = document.querySelector('.modal__overlay--success');
  loading.classList += ' modal__overlay--visible';
  
  emailjs
    .sendForm(
      'echoBravo5340',
      'template_tqr9smq',
      event.target,
      'ohYCbuTOq13Z2h9M6'
    ).then(() => {
      loading.classList.remove('modal__overlay--visible');
      success.classList += ' modal__overlay--visible';
    }).catch(() => {
      loading.classList.remove('modal__overlay--visible');
      alert('Email service temporarily unavailable. Please contact me at edwinb24_7@hotmail.com');
    })
}

function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove('modal--open');
  }
  isModalOpen = true;
  document.body.classList += ' modal--open';
}