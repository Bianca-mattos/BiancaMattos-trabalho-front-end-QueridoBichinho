const inputFoto = document.getElementById("foto");
const preview = document.getElementById("preview");
const placeholder = document.getElementById("placeholder");

inputFoto.addEventListener("change", function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
      preview.style.display = "block";
      placeholder.style.display = "none";
    }
    reader.readAsDataURL(file);
  }
});
