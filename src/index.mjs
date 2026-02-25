import "./styles.css";

document.getElementById("app").innerHTML = `
<h1>Hello JavaScript!</h1>
`;
window.ui = {
  openMenu: function (type) {
    console.log("Mở menu: " + type);
    document.getElementById("overlay").classList.remove("hidden");
    // ... giữ nguyên phần code logic cũ bên dưới ...
  },
  closeMenu: function () {
    document.getElementById("overlay").classList.add("hidden");
  },
};
