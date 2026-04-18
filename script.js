function showPage(page){
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.getElementById(page).classList.add('active');
}

function buy(product){
  alert('Payment Successful!');
  document.getElementById('libraryText').innerText = 'You own: ' + product;
  showPage('library');
}

function upload(e){
  document.getElementById('uploadMsg').innerText = 'Uploaded: ' + e.target.files[0].name;
}
