# 🎯 Custom Select Menu UI

A modern and interactive **Custom Select Dropdown Menu** built using **HTML, CSS, and JavaScript**.
It mimics a select input with a stylish UI and allows users to choose social media platforms.

---

## 📸 Preview

![Select Menu Preview](assets/images/preview.png)

---

## 🚀 Features

* 🎯 Custom dropdown (no default `<select>` used)
* 🖱 Click-to-toggle menu
* 🔄 Rotating arrow animation
* 📌 Option selection updates input field
* 🎨 Clean and modern UI
* 📱 Responsive layout
* ⚡ Lightweight and fast

---

## 📁 Project Structure

```text
select-menu/
│── index.html
│── style.css
│── script.js
│── assets/
│   └── images/
│       ├── arrow.png
│       ├── facebook.png
│       ├── youtube.png
│       ├── instagram.png
│       ├── twitter.png
│       ├── pinterest.png
│       └── whatsapp.png
```

---

## 🛠 Technologies Used

* **HTML5**
* **CSS3**
* **JavaScript (ES6)**

---

## ⚙️ How It Works

### 1. Select Elements

```js
const arrowImage = document.getElementById("arrowImage");
const options = document.querySelector(".options");
const input = document.querySelector("input");
const ul = document.querySelector("ul");
```

* Targets dropdown UI elements

---

### 2. Toggle Dropdown

```js
let show = false;

arrowImage.addEventListener("click", () => {
  arrowImage.classList.toggle("rotateIcon");
  show = !show;

  if (show) {
    options.style.display = "block";
  } else {
    options.style.display = "none";
  }
});
```

* Toggles dropdown visibility
* Rotates arrow icon for better UX

---

### 3. Select Option

```js
ul.addEventListener("click", (e) => {
  input.value = e.target.innerText;
});
```

* Updates input field when an option is clicked

---

## 🎨 UI Highlights

### Custom Input Field

* Styled input box (readonly)
* Acts as a dropdown trigger
* Smooth rounded design

---

### Dropdown Menu

* Hidden by default
* Appears on click
* Matches input styling

---

### Hover Effects

* Highlight options on hover
* Improves interactivity

---

### Icon Integration

* Each option includes an icon
* Enhances visual clarity

---

### Arrow Animation

* Rotates when dropdown opens
* Provides visual feedback

---

## ▶️ How to Run

1. Download or clone the project

2. Make sure images are inside:

```
assets/images/
```

3. Open `index.html` in your browser

4. Click the arrow icon to open the dropdown

---

## 📌 Notes

* Uses a readonly input field (not a real `<select>`)
* No external libraries required
* Works in all modern browsers

---

## 🔮 Future Improvements

* Close dropdown when clicking outside
* Add keyboard navigation support
* Add search/filter functionality
* Add animations (fade/slide)
* Convert into reusable component

---

## 📄 License

Free to use for learning and personal projects.

---

## 🙌 Author

Github: [https://www.github.com/codezzoom](https://www.github.com/codezzoom)