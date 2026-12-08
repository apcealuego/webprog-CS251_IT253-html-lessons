function showPictures() {
    const pictures = document.getElementById("pictures");

    if (pictures.style.display == "none") {
        pictures.style.display = "grid";
    } else {
        pictures.style.display = "none";
    }
}